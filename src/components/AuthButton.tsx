"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useUser, openSignIn, closeSignIn, signOut, promptOneTap, renderGoogleButton, devSignIn, signInWithGooglePopup, showError, emailAuth, sendReset, acceptTerms, cancelTerms, CLIENT_ID } from "@/lib/useUser";

function Avatar({ name, picture }: { name: string; picture?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  if (picture) return <img src={picture} alt="" referrerPolicy="no-referrer" className="h-8 w-8 rounded-full object-cover" />;
  return <span className="grid h-8 w-8 place-items-center rounded-full bg-[linear-gradient(135deg,#6d4df0,#e9cf98)] text-sm font-medium text-[#120d24]">{(name || "?").slice(0, 1).toUpperCase()}</span>;
}

function GoogleLogo() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
    </svg>
  );
}

const field = "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[15px] text-white outline-none transition placeholder:text-white/35 focus:border-[#e9cf98]/60 focus:bg-white/[0.07]";

export function SignInCard({ note, title = true }: { note?: string; title?: boolean }) {
  const { googleReady, dev, error } = useUser();
  const ref = useRef<HTMLDivElement>(null);
  const [gis, setGis] = useState(false);
  const [mode, setMode] = useState<"signin" | "signup" | "reset">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    let live = true;
    if (googleReady && CLIENT_ID && ref.current) renderGoogleButton(ref.current).then((ok) => live && setGis(ok));
    return () => { live = false; };
  }, [googleReady]);

  const notReady = () => showError(dev ? "Add your Firebase keys to .env.local to turn on sign-in." : "Sign-in is being set up. Please check back soon.");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!googleReady) return notReady();
    setBusy(true);
    if (mode === "reset") { const ok = await sendReset(email.trim()); setSent(ok); }
    else await emailAuth(mode, email.trim(), pw, name);
    setBusy(false);
  }

  const switchTo = (m: "signin" | "signup" | "reset") => { setMode(m); setSent(false); showError(""); };

  return (
    <div>
      {title && (
        <div className="text-center">
          <span className="mx-auto block h-10 w-10 rounded-full bg-[radial-gradient(circle_at_30%_30%,#e9cf98,#6d4df0_65%)] shadow-[0_0_34px_rgba(139,108,246,0.75)]" />
          <h2 className="font-display mt-4 text-[26px] leading-tight">{mode === "signup" ? "Create your account" : mode === "reset" ? "Reset your password" : "Welcome back"}</h2>
          <p className="mx-auto mt-2 max-w-[17rem] text-sm leading-relaxed text-[var(--muted)]">{note || "Keep your dreams, readings and daily oracle in a private journal."}</p>
        </div>
      )}
      {!title && note && <p className="mx-auto max-w-xs text-center text-sm leading-relaxed text-[var(--muted)]">{note}</p>}

      {mode !== "reset" && (
        <>
          <div className="mt-6 flex justify-center">
            <div ref={ref} className={gis ? "" : "hidden"} />
            {!gis && (
              <button type="button" onClick={() => (googleReady ? signInWithGooglePopup() : notReady())} className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-white px-6 py-3 text-[15px] font-medium text-[#1f1f1f] transition hover:bg-[#f2f2f2]">
                <GoogleLogo /> Continue with Google
              </button>
            )}
          </div>
          <div className="my-5 flex items-center gap-3 text-xs uppercase tracking-widest text-white/30"><span className="h-px flex-1 bg-white/10" />or<span className="h-px flex-1 bg-white/10" /></div>
        </>
      )}

      <form onSubmit={submit} className="space-y-3">
        {mode === "signup" && <input value={name} onChange={(e) => setName(e.target.value)} maxLength={60} autoComplete="name" placeholder="Your name" className={field} />}
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required autoComplete="email" placeholder="Email address" className={field} />
        {mode !== "reset" && (
          <div className="relative">
            <input value={pw} onChange={(e) => setPw(e.target.value)} type={show ? "text" : "password"} required minLength={6} autoComplete={mode === "signup" ? "new-password" : "current-password"} placeholder="Password" className={`${field} pr-16`} />
            <button type="button" onClick={() => setShow((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-white/50 hover:text-white">{show ? "Hide" : "Show"}</button>
          </div>
        )}
        {mode === "signin" && (
          <div className="text-right"><button type="button" onClick={() => switchTo("reset")} className="text-sm text-[#e9cf98] hover:underline">Forgot password?</button></div>
        )}
        {error && <p className="rounded-lg bg-[rgba(255,120,140,0.1)] px-3 py-2 text-sm text-[#ff9aa8]">{error}</p>}
        {sent && <p className="rounded-lg bg-[rgba(120,255,190,0.08)] px-3 py-2 text-sm text-[#9ae6c1]">If an account exists for that email, a reset link is on its way. Check your inbox and spam folder.</p>}
        <button type="submit" disabled={busy} className="btn btn-primary w-full !py-3.5">
          {busy ? "One moment..." : mode === "signup" ? "Create account" : mode === "reset" ? "Send reset link" : "Sign in"}
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-[var(--muted)]">
        {mode === "signin" && <>New to AskOrb? <button onClick={() => switchTo("signup")} className="text-white underline">Create an account</button></>}
        {mode === "signup" && <>Already have an account? <button onClick={() => switchTo("signin")} className="text-white underline">Sign in</button></>}
        {mode === "reset" && <button onClick={() => switchTo("signin")} className="text-white underline">Back to sign in</button>}
      </p>
      {dev && <p className="mt-3 text-center"><button onClick={devSignIn} className="text-xs text-white/40 underline hover:text-white">Demo sign-in (local only)</button></p>}
      <p className="mx-auto mt-4 max-w-[17rem] text-center text-xs leading-relaxed text-[#6b6680]">New accounts accept our <Link href="/terms" className="underline">Terms</Link> and <Link href="/privacy" className="underline">Privacy Policy</Link> before continuing.</p>
    </div>
  );
}

function Overlay({ children, onClose }: { children: React.ReactNode; onClose?: () => void }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, []);
  if (!mounted) return null;
  // Rendered on document.body so the page, orb and nav can never show through or sit above it.
  return createPortal(
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[1000] grid place-items-center overflow-y-auto bg-[rgba(5,3,12,0.82)] px-6 py-10 backdrop-blur-md" onClick={onClose}>
      <motion.div initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 16, opacity: 0 }} className="w-full max-w-[26rem] rounded-3xl border border-white/10 bg-[linear-gradient(180deg,#171132,#0d0a1c)] p-8 sm:p-9 shadow-[0_30px_90px_-20px_rgba(109,77,240,0.55)]" onClick={(e) => e.stopPropagation()}>
        {children}
      </motion.div>
    </motion.div>,
    document.body
  );
}

function TermsStep() {
  const [ok, setOk] = useState(false);
  const [busy, setBusy] = useState(false);
  const { error } = useUser();
  return (
    <>
      <h2 className="font-display text-center text-2xl">One last step</h2>
      <p className="mt-3 text-center text-sm leading-relaxed text-[var(--muted)]">Please review and accept our policies to create your AskOrb account.</p>
      <label className="mt-6 flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-[#d8d3e6]">
        <input type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} className="mt-1 h-4 w-4 accent-[#e9cf98]" />
        <span>
          I am 18 or older and I agree to the <Link href="/terms" target="_blank" className="underline">Terms of Service</Link>, <Link href="/privacy" target="_blank" className="underline">Privacy Policy</Link> and <Link href="/refund" target="_blank" className="underline">Refund Policy</Link>. I understand readings are for reflection and entertainment.
        </span>
      </label>
      {error && <p className="mt-3 text-sm text-[#ff9aa8]">{error}</p>}
      <button disabled={!ok || busy} onClick={() => { setBusy(true); acceptTerms(); }} className="btn btn-primary mt-6 w-full">{busy && !error ? "Creating your account..." : "Agree and continue"}</button>
      <button onClick={cancelTerms} className="mx-auto mt-4 block text-sm text-[var(--muted)] hover:text-white">Cancel</button>
    </>
  );
}

export default function AuthButton() {
  const { user, ready, modal, pending } = useUser();
  const [menu, setMenu] = useState(false);

  // One Tap appears on its own for signed-out visitors.
  useEffect(() => {
    if (ready && !user) {
      const t = setTimeout(() => promptOneTap(), 1200);
      return () => clearTimeout(t);
    }
  }, [ready, user]);

  return (
    <>
      {user ? (
        <div className="relative">
          <button onClick={() => setMenu((m) => !m)} aria-label="Account" className="rounded-full ring-1 ring-[var(--line)] hover:ring-white/30"><Avatar name={user.name} picture={user.picture} /></button>
          {menu && (
            <div className="absolute right-0 top-11 w-52 rounded-2xl border border-[var(--line)] bg-[#0f0b1f] p-2 text-sm shadow-xl" onMouseLeave={() => setMenu(false)}>
              <div className="px-3 py-2 text-[var(--muted)]"><div className="truncate text-white">{user.name || "Seeker"}</div><div className="truncate text-xs">{user.email}</div></div>
              <Link href="/journal" onClick={() => setMenu(false)} className="block rounded-lg px-3 py-2 hover:bg-white/10">My journal</Link>
              <Link href="/oracle" onClick={() => setMenu(false)} className="block rounded-lg px-3 py-2 hover:bg-white/10">Daily oracle</Link>
              <Link href="/support" onClick={() => setMenu(false)} className="block rounded-lg px-3 py-2 hover:bg-white/10">Support</Link>
              <button onClick={() => { setMenu(false); signOut(); }} className="block w-full rounded-lg px-3 py-2 text-left hover:bg-white/10">Sign out</button>
            </div>
          )}
        </div>
      ) : (
        ready && <button onClick={openSignIn} className="btn btn-primary !py-2.5 !px-5 text-sm">Sign in</button>
      )}
      <AnimatePresence>
        {modal && !user && !pending && (
          <Overlay key="signin" onClose={closeSignIn}>
            <SignInCard />
            <button onClick={closeSignIn} className="mx-auto mt-5 block text-sm text-[var(--muted)] hover:text-white">Not now</button>
          </Overlay>
        )}
        {pending && !user && (
          <Overlay key="terms"><TermsStep /></Overlay>
        )}
      </AnimatePresence>
    </>
  );
}
