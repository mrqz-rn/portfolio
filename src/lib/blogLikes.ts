import { isSupabaseConfigured, supabase, type BlogPost } from "./supabase";

export interface LikeState {
  count: number;
  liked: boolean;
  pendingSync?: boolean;
}

// Keep the heart usable for this page even when browser storage is blocked.
const sessionValues = new Map<string, string>();
function stored(key: string) {
  if (sessionValues.has(key)) return sessionValues.get(key);
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function store(key: string, value: string) {
  try {
    if (value) localStorage.setItem(key, value);
    else localStorage.removeItem(key);
    sessionValues.delete(key);
  } catch {
    sessionValues.set(key, value);
  }
}

// Each post gets its own random token. Only create one when a guest likes it.
function guestToken(postId: string, create: boolean) {
  const key = `blog:like-token:${postId}`;
  let token = stored(key);
  if (!token && create) {
    token = crypto.randomUUID();
    store(key, token);
  }
  return token ?? null;
}

function localLike(key: string, count: number, liked?: boolean): LikeState {
  if (liked !== undefined) store(key, liked ? "1" : "");
  const saved = stored(key) === "1";
  return { count: count + Number(saved), liked: saved };
}

// Opening an article while its card saves a like should show that same result.
const requests = new Map<string, Promise<LikeState>>();
export function postLikes(post: BlogPost, userId?: string, liked?: boolean): Promise<LikeState> {
  const key = `${userId ?? "guest"}:${post.id}`;
  const active = requests.get(key);
  if (active && liked === undefined) return active;
  const request = loadOrSetLikes(post, userId, liked).finally(() => {
    if (requests.get(key) === request) requests.delete(key);
  });
  requests.set(key, request);
  return request;
}

async function loadOrSetLikes(post: BlogPost, userId?: string, liked?: boolean): Promise<LikeState> {
  if (!isSupabaseConfigured) {
    return localLike(`blog:demo-like:${post.id}`, post.likes_count ?? 0, liked);
  }

  if (userId && liked !== undefined) {
    const row = { post_id: post.id, user_id: userId };
    const { error } = liked
      ? await supabase.from("likes").insert({ ...row, created_at: new Date().toISOString() })
      : await supabase.from("likes").delete().match(row);
    if (error && !(liked && error.code === "23505")) throw error;
  }

  const pendingKey = `blog:pending-like:${post.id}`;
  const token = userId ? null : guestToken(post.id, liked === true);
  // A guest may have liked the post before the database migration went live.
  const pending = token && stored(pendingKey) === "1";
  const { data, error } = await supabase.rpc("blog_post_likes", {
    p_post_id: post.id,
    p_guest_token: token,
    p_liked: userId ? null : liked ?? (pending ? true : null)
  }).single<{ likes_count: number; user_has_liked: boolean }>();

  if (!error) {
    if (pending) store(pendingKey, "");
    return { count: data.likes_count, liked: data.user_has_liked };
  }

  // Support the old database during rollout. Never mask a failed write or
  // network error as a successful shared like.
  if (error.code !== "PGRST202") throw error;
  const result = await supabase.from("likes").select("*", { count: "exact", head: true }).eq("post_id", post.id);
  if (result.error) throw result.error;
  const count = result.count ?? 0;
  if (userId) {
    const mine = await supabase.from("likes").select("id").eq("post_id", post.id).eq("user_id", userId).maybeSingle();
    if (mine.error) throw mine.error;
    return { count, liked: Boolean(mine.data) };
  }
  const local = localLike(pendingKey, count, liked);
  return { ...local, pendingSync: local.liked };
}
