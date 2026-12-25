import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase, isSupabaseConfigured, type Profile } from "../lib/supabase";

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  isAdmin: boolean;
  loading: boolean;
  authError: string;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
const adminEmail = (import.meta.env?.VITE_ADMIN_EMAIL || "marquez.ronrons@gmail.com").trim().toLowerCase();

export function AuthProvider({ children }: { children: ReactNode }) {
  const [sessionId, setSessionId] = useState<string | null | undefined>(
    isSupabaseConfigured ? undefined : null
  );
  const [admin, setAdmin] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    if (!isSupabaseConfigured) return;

    // INITIAL_SESSION also covers reloads and the return from Google.
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSessionId(session?.user.id ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    setAdmin(null);
    setProfile(null);
    if (!sessionId) return;

    let cancelled = false;

    // Validate the session with Auth before showing the editor. Database policies
    // enforce access independently of the UI and of editable profile fields.
    async function verifyAdmin() {
      setAuthError("");
      const { data: { user }, error } = await supabase.auth.getUser();
      if (cancelled) return;

      if (error || !user || user.id !== sessionId || !user.email_confirmed_at ||
          user.email?.toLowerCase() !== adminEmail) {
        setAuthError(error ? "Could not verify your session. Please sign in again." : "This account does not have admin access.");
        await supabase.auth.signOut({ scope: "local" });
        return;
      }

      const { data, error: profileError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .maybeSingle();
      if (cancelled) return;

      // A profile is required by the author_id and user_id foreign keys.
      let author = data;
      if (!author && !profileError) {
        const { data: created } = await supabase.from("profiles").insert({
          id: user.id,
          email: user.email,
          full_name: user.user_metadata?.full_name || "Ron Marquez",
          avatar_url: user.user_metadata?.avatar_url || "/icons/user.webp"
        }).select().single();
        author = created;
      }
      if (cancelled) return;
      setProfile(author);
      setAdmin(user);
    }

    verifyAdmin().catch(() => {
      if (!cancelled) setAuthError("Could not verify your session. Please try again.");
    });
    return () => { cancelled = true; };
  }, [sessionId]);

  const signOut = async () => {
    const { error } = await supabase.auth.signOut({ scope: "local" });
    if (error) window.alert("Could not sign out. Please try again.");
  };

  const user = admin && admin.id === sessionId ? admin : null;
  const loading = sessionId === undefined || Boolean(sessionId && !user && !authError);

  return (
    <AuthContext.Provider value={{
      user, profile: user ? profile : null, isAdmin: Boolean(user), loading, authError, signOut
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
