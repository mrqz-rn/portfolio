import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, Loader2 } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { isSupabaseConfigured, supabase } from "../../lib/supabase";

export function AdminSignIn() {
  const { isAdmin, loading, authError } = useAuth();
  const [pending, setPending] = useState<"email" | "google" | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const title = document.title;
    const robots = document.querySelector('meta[name="robots"]');
    const original = robots?.getAttribute("content") || "";
    document.title = "Admin sign in | Ron Marquez";
    robots?.setAttribute("content", "noindex, nofollow");
    return () => {
      document.title = title;
      robots?.setAttribute("content", original);
    };
  }, []);

  async function signIn(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    setError("");
    setPending(event ? "email" : "google");
    try {
      if (event) {
        const fields = new FormData(event.currentTarget);
        const { error } = await supabase.auth.signInWithPassword({
          email: String(fields.get("email")).trim(),
          password: String(fields.get("password"))
        });
        if (error) setError(error.message);
      } else {
        const { error } = await supabase.auth.signInWithOAuth({
          provider: "google",
          options: { redirectTo: new URL("/signin", window.location.origin).href }
        });
        if (error) setError(error.message);
      }
    } catch {
      setError("Could not sign in. Check your connection and try again.");
    } finally {
      setPending(null);
    }
  }

  const disabled = loading || isAdmin || !!pending || !isSupabaseConfigured;
  const message = isSupabaseConfigured ? error || authError : "Configure Supabase to enable admin sign-in.";

  return (
    <main className="grid-pattern min-h-dvh grid place-items-center p-5">
      <div className="w-full max-w-sm">
        <a href="/blog" className="inline-flex items-center gap-2 mb-5 text-xs font-mono text-zinc-600 dark:text-zinc-400 hover:underline">
          <ArrowLeft size={14} /> Back to blog
        </a>
        <section className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111624] p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-7">
            <img src="/icons/user.webp" alt="" width="44" height="44" className="rounded-full object-cover size-11" />
            <div>
              <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400">Ron Marquez</p>
              <h1 className="text-2xl font-semibold tracking-tight">Admin sign in</h1>
            </div>
          </div>

          {message && <p role="alert" className="mb-4 text-sm text-red-700 dark:text-red-300">{message}</p>}

          <form onSubmit={signIn} className="space-y-4">
            <label className="block">
              <span className="form-label">Email address</span>
              <input className="form-input mt-1.5 w-full" type="email" name="email" autoComplete="username" required />
            </label>
            <label className="block">
              <span className="form-label">Password</span>
              <input className="form-input mt-1.5 w-full" type="password" name="password" autoComplete="current-password" required />
            </label>
            <button type="submit" disabled={disabled} className="send-btn w-full mt-2 py-3 rounded-xl flex items-center justify-center gap-2 font-mono text-sm font-semibold cursor-pointer disabled:opacity-60">
              {(pending === "email" || loading) && <Loader2 size={16} className="animate-spin" />}
              Sign in
            </button>
          </form>

          <div className="flex items-center gap-3 my-4 text-xs text-zinc-500 dark:text-zinc-400">
            <hr className="flex-1 border-zinc-200 dark:border-zinc-700" /> or
            <hr className="flex-1 border-zinc-200 dark:border-zinc-700" />
          </div>
          <button
            type="button"
            onClick={() => signIn()}
            disabled={disabled}
            className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 font-mono text-sm font-medium cursor-pointer disabled:opacity-60"
          >
            {pending === "google" ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.35 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 10.04 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.35 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                />
              </svg>
            )}
            Continue with Google
          </button>
        </section>
      </div>
    </main>
  );
}
