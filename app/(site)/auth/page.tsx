"use client";

import { FormEvent, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { Container } from "@/components/ui/container";

export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "signup">(() => {
    if (typeof window !== "undefined" && new URLSearchParams(window.location.search).get("mode") === "signup") {
      return "signup";
    }
    return "login";
  });
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const signInWithGoogle = async () => {
    setIsLoading(true);
    setMessage("");
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
    if (error) {
      setMessage(error.message);
      setIsLoading(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setMessage("");
    const supabase = createSupabaseBrowserClient();
    const result = mode === "login"
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/auth/callback` } });

    if (result.error) {
      setMessage(result.error.message);
      setIsLoading(false);
      return;
    }

    if (mode === "signup" && !result.data.session) {
      setMessage("Check your email to confirm your account, then sign in.");
      setIsLoading(false);
      return;
    }

    window.location.href = "/";
  };

  return <main className="py-16 sm:py-24"><Container><div className="mx-auto max-w-md rounded-2xl border border-border bg-surface p-6 shadow-2xl sm:p-8"><p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Your account</p><h1 className="mt-3 font-heading text-3xl font-extrabold text-text-primary">{mode === "login" ? "Welcome back" : "Create your account"}</h1><p className="mt-3 text-sm leading-6 text-text-muted">Save your details and stay connected with Trofa Talent opportunities.</p>
      <button type="button" onClick={() => void signInWithGoogle()} disabled={isLoading} className="mt-7 flex w-full items-center justify-center gap-3 rounded-lg border border-border bg-background px-4 py-3 text-sm font-bold text-text-primary transition hover:border-primary hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-50"><span className="grid size-6 place-items-center rounded-full bg-white text-xs font-extrabold text-slate-700" aria-hidden="true">G</span>Continue with Google</button>
      <div className="my-6 flex items-center gap-3 text-xs text-text-muted"><span className="h-px flex-1 bg-border" /><span>or continue with email</span><span className="h-px flex-1 bg-border" /></div>
      <form onSubmit={handleSubmit} className="space-y-4"><div><label htmlFor="auth-email" className="mb-1.5 block text-sm font-semibold text-text-primary">Email address</label><input id="auth-email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} className="w-full rounded-lg border border-border bg-background px-3 py-3 text-sm text-text-primary outline-none transition focus:border-primary" /></div><div><label htmlFor="auth-password" className="mb-1.5 block text-sm font-semibold text-text-primary">Password</label><input id="auth-password" type="password" required minLength={6} value={password} onChange={(event) => setPassword(event.target.value)} className="w-full rounded-lg border border-border bg-background px-3 py-3 text-sm text-text-primary outline-none transition focus:border-primary" /></div><button type="submit" disabled={isLoading} className="w-full rounded-lg bg-primary px-4 py-3 text-sm font-bold text-white transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50">{isLoading ? "Please wait..." : mode === "login" ? "Sign in" : "Create account"}</button></form>
      {message && <p role="status" className="mt-4 rounded-lg border border-primary/30 bg-primary/10 p-3 text-sm leading-5 text-text-primary">{message}</p>}
      <p className="mt-6 text-center text-sm text-text-muted">{mode === "login" ? "New to Trofa Talent?" : "Already have an account?"} <button type="button" onClick={() => { setMode(mode === "login" ? "signup" : "login"); setMessage(""); }} className="font-bold text-primary hover:underline">{mode === "login" ? "Create account" : "Sign in"}</button></p>
    </div></Container></main>;
}
