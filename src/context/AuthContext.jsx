import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { isSupabaseConfigured, supabase } from "../lib/supabase";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoadingAuth, setIsLoadingAuth] = useState(isSupabaseConfigured);

  const loadAdminRole = useCallback(async (userId) => {
    if (!supabase || !userId) {
      setIsAdmin(false);
      return;
    }
    const { data } = await supabase.from("menu_admins").select("user_id").eq("user_id", userId).maybeSingle();
    setIsAdmin(Boolean(data));
  }, []);

  useEffect(() => {
    if (!supabase) {
      setIsLoadingAuth(false);
      return undefined;
    }
    let active = true;
    supabase.auth.getSession().then(async ({ data }) => {
      if (!active) return;
      setSession(data.session);
      await loadAdminRole(data.session?.user.id);
      if (active) setIsLoadingAuth(false);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setIsLoadingAuth(true);
      setSession(nextSession);
      void loadAdminRole(nextSession?.user.id).finally(() => setIsLoadingAuth(false));
    });
    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, [loadAdminRole]);

  const signIn = useCallback(async (email, password) => {
    if (!supabase) throw new Error("لم يتم إعداد الاتصال بقاعدة البيانات بعد.");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw new Error("تعذر تسجيل الدخول. تحقق من البريد الإلكتروني وكلمة المرور.");
  }, []);

  const signOut = useCallback(async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
  }, []);

  const value = useMemo(() => ({ session, isAdmin, isLoadingAuth, signIn, signOut, isSupabaseConfigured }), [isAdmin, isLoadingAuth, session, signIn, signOut]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}
