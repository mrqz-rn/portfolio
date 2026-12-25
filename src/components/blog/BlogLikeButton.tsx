import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { postLikes, type LikeState } from "../../lib/blogLikes";
import type { BlogPost } from "../../lib/supabase";

interface BlogLikeButtonProps {
  post: BlogPost;
  compact?: boolean;
}

export function BlogLikeButton({ post, compact = false }: BlogLikeButtonProps) {
  const { user } = useAuth();
  const [likes, setLikes] = useState<LikeState | null>(null);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!post.published) return;
    let active = true;
    setBusy(true);
    postLikes(post, user?.id)
      .then(state => { if (active) setLikes(state); })
      .catch(() => { if (active) setError("Could not load likes. Tap to retry."); })
      .finally(() => { if (active) setBusy(false); });
    return () => { active = false; };
  }, [post.id, post.published, user?.id]);

  if (!post.published) return null;

  const toggle = async () => {
    if (busy) return;
    setBusy(true);
    setError("");
    const previous = likes;
    if (previous) {
      setLikes({ liked: !previous.liked, count: Math.max(0, previous.count + (previous.liked ? -1 : 1)) });
    }
    try {
      setLikes(await postLikes(post, user?.id, previous ? !previous.liked : undefined));
    } catch {
      setLikes(previous);
      setError(previous ? "Could not save your like. Try again." : "Could not load likes. Tap to retry.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        type="button"
        onClick={event => {
          event.stopPropagation();
          void toggle();
        }}
        disabled={busy}
        aria-pressed={likes?.liked ?? false}
        aria-busy={busy}
        aria-label={`${!likes && error ? "Retry loading likes for" : "Like"} ${post.title}${likes ? `, ${likes.count} ${likes.count === 1 ? "like" : "likes"}` : ""}`}
        title={likes?.liked ? "Unlike" : "Like"}
        className={`flex items-center rounded-xl font-mono cursor-pointer hover:text-rose-500 focus-visible:outline-2 focus-visible:outline-rose-500 disabled:cursor-wait ${compact
          ? "gap-1 px-2 py-2 -mx-2 -my-2 text-zinc-600 dark:text-zinc-300"
          : "gap-2 border border-zinc-200 dark:border-zinc-700 px-3 py-2 text-xs font-semibold"}`}
      >
        <Heart size={compact ? 14 : 16} className={`text-rose-500 ${likes?.liked ? "fill-current" : ""}`} />
        {likes?.count ?? "…"}
        {!compact && (likes?.count === 1 ? " Like" : " Likes")}
      </button>
      {error && <span role="alert" className="max-w-36 text-right text-xs text-red-700 dark:text-red-300">{error}</span>}
      {likes?.pendingSync && <span role="status" className="text-xs text-zinc-500">Saved locally</span>}
    </div>
  );
}
