import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { 
  ArrowLeft, 
  Heart, 
  MessageSquare, 
  Calendar, 
  Clock, 
  Edit3, 
  Trash2, 
  Send, 
  User as UserIcon, 
  Share2, 
  Check, 
  Loader2
} from "lucide-react";
import { BlogPost, PostComment, getDemoComments, isSupabaseConfigured, supabase } from "../../lib/supabase";
import { useAuth } from "../../contexts/AuthContext";
import { MarkdownRenderer } from "../ui/MarkdownRenderer";

interface BlogPostViewProps {
  post: BlogPost;
  onBack: () => void;
  onEditPost?: (post: BlogPost) => void;
  onDeletePost?: (postId: string) => void;
  onCommentCountChange: (postId: string, count: number) => void;
}

export function BlogPostView({
  post,
  onBack,
  onEditPost,
  onDeletePost,
  onCommentCountChange
}: BlogPostViewProps) {
  const { user, profile, isAdmin, loading: authLoading } = useAuth();

  const [likesCount, setLikesCount] = useState(post.likes_count || 0);
  const [hasLiked, setHasLiked] = useState(post.user_has_liked || false);
  const [likeLoading, setLikeLoading] = useState(false);

  const [comments, setComments] = useState<PostComment[]>([]);
  const [commentsLoading, setCommentsLoading] = useState(true);
  const [guestName, setGuestName] = useState("");
  const [commentError, setCommentError] = useState("");
  const [loadError, setLoadError] = useState(false);
  const [commentInput, setCommentInput] = useState("");
  const [submittingComment, setSubmittingComment] = useState(false);
  const [copied, setCopied] = useState(false);

  // Synchronize document title and description with the post for dynamic navigation
  useEffect(() => {
    const originalTitle = document.title;
    document.title = `${post.title} | Ron Marquez`;

    const descMeta = document.querySelector('meta[name="description"]');
    const ogTitleMeta = document.querySelector('meta[property="og:title"]');
    const ogDescMeta = document.querySelector('meta[property="og:description"]');
    const ogUrlMeta = document.querySelector('meta[property="og:url"]');

    const originalDesc = descMeta?.getAttribute("content") || "";
    const originalOgTitle = ogTitleMeta?.getAttribute("content") || "";
    const originalOgDesc = ogDescMeta?.getAttribute("content") || "";
    const originalOgUrl = ogUrlMeta?.getAttribute("content") || "";

    const postUrl = typeof window !== "undefined"
      ? `${window.location.origin}/${post.slug}`
      : `https://ronmarquez.tech/${post.slug}`;

    if (descMeta && post.excerpt) descMeta.setAttribute("content", post.excerpt);
    if (ogTitleMeta) ogTitleMeta.setAttribute("content", `${post.title} | Ron Marquez`);
    if (ogDescMeta && post.excerpt) ogDescMeta.setAttribute("content", post.excerpt);
    if (ogUrlMeta) ogUrlMeta.setAttribute("content", postUrl);

    return () => {
      document.title = originalTitle;
      if (descMeta) descMeta.setAttribute("content", originalDesc);
      if (ogTitleMeta) ogTitleMeta.setAttribute("content", originalOgTitle);
      if (ogDescMeta) ogDescMeta.setAttribute("content", originalOgDesc);
      if (ogUrlMeta) ogUrlMeta.setAttribute("content", originalOgUrl);
    };
  }, [post.title, post.excerpt, post.slug]);

  // Calculate estimated reading time
  const wordCount = post.content ? post.content.split(/\s+/).length : 0;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  const commentFields = "*, user:profiles(full_name, avatar_url)";

  useEffect(() => {
    let isMounted = true;

    async function loadPostData() {
      try {
        if (!isSupabaseConfigured) {
          setComments(getDemoComments(post.id));
          return;
        }

        const { data: commentsData, error } = await supabase
          .from("comments")
          .select(commentFields)
          .eq("post_id", post.id)
          .order("created_at", { ascending: true });

        if (!isMounted) return;
        if (error) throw error;
        setComments(commentsData as PostComment[]);
        setCommentsLoading(false);

        // Fetch like count
        const { count: likeCount } = await supabase
          .from("likes")
          .select("*", { count: "exact", head: true })
          .eq("post_id", post.id);

        if (isMounted && typeof likeCount === "number") {
          setLikesCount(likeCount);
        }

        // Check if current user liked
        if (user) {
          const { data: userLike } = await supabase
            .from("likes")
            .select("id")
            .eq("post_id", post.id)
            .eq("user_id", user.id)
            .maybeSingle();

          if (isMounted) {
            setHasLiked(Boolean(userLike));
          }
        }
      } catch (err) {
        if (isMounted) setLoadError(true);
        console.warn("Post data fetch warning:", err);
      } finally {
        if (isMounted) setCommentsLoading(false);
      }
    }

    loadPostData();
    return () => {
      isMounted = false;
    };
  }, [post.id, user?.id]);

  const handleToggleLike = async () => {
    if (!user || likeLoading) return;
    setLikeLoading(true);

    const prevLiked = hasLiked;
    const prevCount = likesCount;

    // Optimistic UI update
    setHasLiked(!prevLiked);
    setLikesCount(prevLiked ? Math.max(0, prevCount - 1) : prevCount + 1);

    if (isSupabaseConfigured) {
      try {
        if (prevLiked) {
          const { error } = await supabase
            .from("likes")
            .delete()
            .eq("post_id", post.id)
            .eq("user_id", user.id);
          if (error) throw error;
        } else {
          const { error } = await supabase
            .from("likes")
            .insert({
              post_id: post.id,
              user_id: user.id,
              created_at: new Date().toISOString()
            });
          if (error) throw error;
        }
      } catch (err) {
        // Revert on error
        setHasLiked(prevLiked);
        setLikesCount(prevCount);
      }
    }

    setLikeLoading(false);
  };

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    const content = commentInput.trim();
    if (!content || submittingComment || commentsLoading || authLoading) return;

    setSubmittingComment(true);
    setCommentError("");
    const payload = {
      post_id: post.id,
      content,
      user_id: user?.id,
      guest_name: user ? undefined : guestName.trim() || null
    };

    try {
      let comment: PostComment;
      if (isSupabaseConfigured) {
        const { data, error } = await supabase
          .from("comments")
          .insert(payload)
          .select(commentFields)
          .single();
        if (error) throw error;
        comment = data as PostComment;
      } else {
        comment = {
          ...payload,
          id: crypto.randomUUID(),
          user_id: null,
          created_at: new Date().toISOString()
        };
        localStorage.setItem(`blog:comments:${post.id}`, JSON.stringify([...comments, comment]));
      }
      setComments(prev => [...prev, comment]);
      onCommentCountChange(post.id, comments.length + 1);
      setCommentInput("");
    } catch {
      setCommentError("Could not post your comment. Please try again.");
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    if (!isAdmin || !window.confirm("Delete this comment?")) return;
    const { error } = await supabase.from("comments").delete().eq("id", commentId).select("id").single();
    if (error) {
      setCommentError("Could not delete the comment. Please try again.");
      return;
    }
    setComments(prev => prev.filter(c => c.id !== commentId));
    onCommentCountChange(post.id, comments.length - 1);
  };

  const postUrl = typeof window !== "undefined"
    ? `${window.location.origin}/${post.slug}`
    : `https://ronmarquez.tech/${post.slug}`;

  const handleShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share && /mobile|android|iphone|ipad/i.test(navigator.userAgent)) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt || post.title,
          url: postUrl
        });
        return;
      } catch (err) {
        // Fallback to clipboard
      }
    }

    if (navigator.clipboard) {
      await navigator.clipboard.writeText(postUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="w-full max-w-4xl space-y-10"
    >
      {/* Top Bar Navigation & Actions */}
      <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 font-mono text-xs font-semibold text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span>BACK TO ALL POSTS</span>
        </button>

        <div className="flex items-center gap-2">

          {isAdmin && onEditPost && (
            <button
              onClick={() => onEditPost(post)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 font-mono text-xs font-semibold transition-colors cursor-pointer"
            >
              <Edit3 size={13} />
              <span>Edit Post</span>
            </button>
          )}

          {isAdmin && onDeletePost && (
            <button
              onClick={() => onDeletePost(post.id)}
              className="p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-xl transition-colors cursor-pointer"
              title="Delete Post"
            >
              <Trash2 size={16} />
            </button>
          )}

          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-mono text-xs font-semibold transition-colors cursor-pointer"
            title="Share article link"
          >
            {copied ? <Check size={13} className="text-emerald-500" /> : <Share2 size={13} />}
            <span>{copied ? "Copied" : "Share"}</span>
          </button>
        </div>
      </div>

      {/* Article Header */}
      <header className="space-y-5">
        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {post.tags.map(tag => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200/60 dark:border-blue-800 font-mono text-[11px] font-semibold uppercase tracking-wider"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Title */}
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white font-mono leading-tight">
          {post.title}
        </h1>

        {/* Meta Info */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-500 dark:text-zinc-400 pt-1">
          <div className="flex items-center gap-2 font-medium text-zinc-900 dark:text-zinc-200">
            <div className="w-7 h-7 rounded-full bg-zinc-900 dark:bg-zinc-800 text-white flex items-center justify-center font-bold text-[10px] overflow-hidden">
              <img src="/icons/user.webp" alt="Ron Marquez" className="w-full h-full object-cover" />
            </div>
            <span>Ron Marquez</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-1.5">
            <Calendar size={14} />
            <span>{new Date(post.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-1.5">
            <Clock size={14} />
            <span>{readingTime} min read</span>
          </div>
        </div>

        {/* Cover Image */}
        {post.cover_image && (
          <div className="w-full aspect-[21/9] rounded-3xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-md">
            <img
              src={post.cover_image}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}
      </header>

      {/* Article Content (Rendered Markdown with Mermaid Diagrams) */}
      <MarkdownRenderer
        content={post.content}
        className="space-y-4 text-zinc-800 dark:text-zinc-200 leading-relaxed text-base prose dark:prose-invert max-w-none pt-4 border-t border-zinc-100 dark:border-zinc-800"
      />

      <section className="space-y-6 pt-4" aria-labelledby="comments-heading">
        <div className="flex items-center justify-between gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3">
          <h2 id="comments-heading" className="flex items-center gap-2 text-lg font-bold font-mono">
            <MessageSquare size={18} />
            Comments
            <span className="text-sm font-normal text-zinc-500 dark:text-zinc-400">
              ({commentsLoading || loadError ? post.comments_count || 0 : comments.length})
            </span>
          </h2>

          {user ? (
            <button
              onClick={handleToggleLike}
              disabled={likeLoading}
              aria-pressed={hasLiked}
              className="flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-700 px-3 py-2 font-mono text-xs font-semibold cursor-pointer hover:text-rose-500"
            >
              <Heart size={16} className={hasLiked ? "fill-rose-500 text-rose-500" : ""} />
              {likesCount} {likesCount === 1 ? "Like" : "Likes"}
            </button>
          ) : (
            <span className="flex items-center gap-1.5 font-mono text-xs text-zinc-600 dark:text-zinc-400">
              <Heart size={15} className="text-rose-500" />
              {likesCount} {likesCount === 1 ? "Like" : "Likes"}
            </span>
          )}
        </div>

        {post.published ? (
          <form onSubmit={handleAddComment} className="space-y-4 p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#121826] border border-zinc-200/80 dark:border-zinc-800 shadow-xs">
            {user ? (
              <p className="font-mono text-xs">Commenting as <strong>{profile?.full_name || "Ron Marquez"}</strong></p>
            ) : (
              <label className="block sm:max-w-xs">
                <span className="form-label">Username (optional)</span>
                <input
                  type="text"
                  name="username"
                  autoComplete="nickname"
                  maxLength={40}
                  value={guestName}
                  disabled={submittingComment}
                  onChange={e => setGuestName(e.target.value)}
                  placeholder="Anonymous"
                  className="form-input mt-1.5 w-full"
                />
              </label>
            )}

            <label className="block">
              <span className="form-label">Comment</span>
              <textarea
                name="comment"
                rows={3}
                required
                maxLength={4000}
                value={commentInput}
                disabled={submittingComment}
                onChange={e => setCommentInput(e.target.value)}
                placeholder="Share your thoughts or ask a question…"
                className="form-input mt-1.5 w-full block min-h-24 resize-y leading-relaxed"
              />
            </label>
            {commentError && <p role="alert" className="text-sm text-red-700 dark:text-red-300">{commentError}</p>}
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={authLoading || commentsLoading || submittingComment || !commentInput.trim()}
                className="send-btn flex items-center gap-2 px-5 py-3 rounded-xl font-mono text-xs font-bold cursor-pointer disabled:opacity-40 disabled:cursor-default"
              >
                {submittingComment ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
                Post Comment
              </button>
            </div>
          </form>
        ) : (
          <p className="text-sm text-zinc-500 dark:text-zinc-400">Comments open when this article is published.</p>
        )}

        {/* Comment Feed */}
        <div className="space-y-4">
          {commentsLoading ? (
            <div className="text-center py-8 text-zinc-400 font-mono text-xs flex items-center justify-center gap-2">
              <Loader2 size={16} className="animate-spin" />
              <span>Loading comments...</span>
            </div>
          ) : loadError && comments.length === 0 ? (
            <p role="alert" className="text-sm text-zinc-500">Could not load the comments. Please refresh to try again.</p>
          ) : comments.length === 0 ? (
            <div className="p-8 text-center rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 text-zinc-500 font-mono text-xs">
              {post.published ? "No comments yet. Be the first to leave a comment!" : "No comments yet."}
            </div>
          ) : (
            comments.map((comment) => {
              const isAuthor = !!comment.user_id && comment.user_id === post.author_id;

              return (
                <div
                  key={comment.id}
                  className="p-5 rounded-2xl bg-white dark:bg-[#121826] border border-zinc-200/80 dark:border-zinc-800 shadow-2xs space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 flex items-center justify-center font-bold text-xs overflow-hidden border border-zinc-200 dark:border-zinc-700">
                        {comment.user?.avatar_url ? (
                          <img src={comment.user.avatar_url} alt="Avatar" className="w-full h-full object-cover" />
                        ) : (
                          <UserIcon size={14} />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-zinc-900 dark:text-white [overflow-wrap:anywhere]">
                            {comment.user?.full_name || comment.guest_name || "Anonymous"}
                          </span>
                          {isAuthor && (
                            <span className="px-1.5 py-0.2 bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-300 font-mono text-[9px] font-bold rounded border border-blue-200 dark:border-blue-800">
                              AUTHOR
                            </span>
                          )}
                        </div>
                        <div className="font-mono text-[10px] text-zinc-400">
                          {new Date(comment.created_at).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit"
                          })}
                        </div>
                      </div>
                    </div>

                    {isAdmin && (
                      <button
                        onClick={() => handleDeleteComment(comment.id)}
                        className="p-1.5 text-zinc-400 hover:text-red-600 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                        title="Delete comment"
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>

                  <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed pl-11 whitespace-pre-wrap [overflow-wrap:anywhere]">
                    {comment.content}
                  </p>
                </div>
              );
            })
          )}
        </div>
      </section>
    </motion.article>
  );
}
