import { useState } from "react";
import { KeyRound, LoaderCircle, LogOut, ShieldAlert } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { MenuAdmin } from "./MenuAdmin";

function AccessShell({ children }) {
  return <main className="admin-shell flex min-h-screen items-center justify-center p-5" dir="rtl"><section className="w-full max-w-md rounded-xl border border-white/10 bg-[#151412] p-7 shadow-2xl">{children}</section></main>;
}

export function AdminAccess({ previewMode = false }) {
  const { isAdmin, isLoadingAuth, session, signIn, signOut, isSupabaseConfigured } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (previewMode && window.location.hostname === "localhost") {
    return <MenuAdmin />;
  }

  if (!isSupabaseConfigured) {
    return <AccessShell><ShieldAlert className="text-amber-300" size={26} /><h1 className="mt-5 font-display text-3xl">يلزم إعداد قاعدة البيانات</h1><p className="mt-3 leading-7 text-white/60">أضف بيانات Supabase إلى ملف <code className="text-ember-warm">.env.local</code> ثم أعد تشغيل الموقع. التعليمات موجودة في README.</p></AccessShell>;
  }

  if (isLoadingAuth) {
    return <AccessShell><div className="flex items-center gap-3 text-white/60"><LoaderCircle className="animate-spin text-ember-warm" size={22} /> جارٍ التحقق من صلاحيات الإدارة…</div></AccessShell>;
  }

  if (isAdmin) return <MenuAdmin onSignOut={signOut} adminEmail={session?.user.email} />;

  if (session) {
    return <AccessShell><ShieldAlert className="text-amber-300" size={26} /><h1 className="mt-5 font-display text-3xl">هذا الحساب ليس مديراً</h1><p className="mt-3 leading-7 text-white/60">سجّل الدخول بالحساب المضاف إلى قائمة مديري المنيو في Supabase.</p><button onClick={() => void signOut()} className="mt-6 inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-3 font-semibold text-offwhite/80 transition hover:border-ember/60 hover:text-ember-warm"><LogOut size={17} /> تسجيل الخروج</button></AccessShell>;
  }

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      await signIn(email.trim(), password);
    } catch (signInError) {
      setError(signInError instanceof Error ? signInError.message : "تعذر تسجيل الدخول.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return <AccessShell><KeyRound className="text-ember-warm" size={26} /><p className="admin-kicker mt-5">BBS / ADMIN ACCESS</p><h1 className="mt-2 font-display text-3xl">تسجيل دخول الإدارة</h1><p className="mt-3 leading-7 text-white/60">استخدم حساب المدير فقط. لا يمكن للزوار تعديل المنيو.</p><form onSubmit={submit} className="mt-7 space-y-4"><label className="block space-y-2"><span className="text-sm font-semibold text-white/80">البريد الإلكتروني</span><input className="admin-input" value={email} onChange={(event) => setEmail(event.target.value)} type="email" autoComplete="email" required /></label><label className="block space-y-2"><span className="text-sm font-semibold text-white/80">كلمة المرور</span><input className="admin-input" value={password} onChange={(event) => setPassword(event.target.value)} type="password" autoComplete="current-password" required /></label>{error && <p className="rounded-lg border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</p>}<button disabled={isSubmitting} className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-ember px-5 py-3 font-semibold text-white transition hover:bg-ember-warm disabled:opacity-70">{isSubmitting && <LoaderCircle className="animate-spin" size={18} />}دخول آمن</button></form></AccessShell>;
}
