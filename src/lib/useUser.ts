"use client";
import { useEffect, useState } from "react";

export type AppUser = { sub: string; name: string; email: string; picture?: string };
type State = { user: AppUser | null; ready: boolean; googleReady: boolean; dev: boolean; modal: boolean; pending: string | null; error: string };

let state: State = { user: null, ready: false, googleReady: false, dev: false, modal: false, pending: null, error: "" };
let started = false;
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());
const set = (p: Partial<State>) => { state = { ...state, ...p }; emit(); };

export const CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";

async function load() {
  try {
    const j = await (await fetch("/api/auth/me", { cache: "no-store" })).json();
    set({ user: j.user || null, googleReady: !!j.googleReady, dev: !!j.dev, ready: true });
  } catch {
    set({ ready: true });
  }
}

export function useUser() {
  const [, tick] = useState(0);
  useEffect(() => {
    const f = () => tick((n) => n + 1);
    subs.add(f);
    if (!started) { started = true; load(); }
    return () => { subs.delete(f); };
  }, []);
  return state;
}

export const openSignIn = () => set({ modal: true, error: "" });
export const closeSignIn = () => set({ modal: false, pending: null, error: "" });
export const showError = (error: string) => set({ error });
export const cancelTerms = () => set({ pending: null });
export const setUser = (user: AppUser | null) => set({ user, modal: false, pending: null, error: "" });

// ---- Firebase Authentication ----
async function firebase() {
  const [{ initializeApp, getApps, getApp }, auth] = await Promise.all([import("firebase/app"), import("firebase/auth")]);
  const app = getApps().length
    ? getApp()
    : initializeApp({
        apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
        authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
        projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
        appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
      });
  return { ...auth, auth: auth.getAuth(app) };
}

// Trades a Firebase ID token for our own session. First-time people must accept the Terms.
export async function completeSignIn(idToken: string, acceptedTerms = false) {
  try {
    const r = await fetch("/api/auth/firebase", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idToken, acceptedTerms }),
    });
    const j = await r.json().catch(() => ({}));
    if (r.status === 428) { set({ pending: idToken, modal: false }); return; }
    if (j.user) { setUser(j.user); return; }
    set({ error: j.error || "Sign-in did not complete. Please try again.", pending: null });
  } catch {
    set({ error: "Could not reach the server. Please try again.", pending: null });
  }
}

export const acceptTerms = () => { if (state.pending) completeSignIn(state.pending, true); };

export async function signInWithGooglePopup() {
  try {
    const f = await firebase();
    const res = await f.signInWithPopup(f.auth, new f.GoogleAuthProvider());
    await completeSignIn(await res.user.getIdToken());
  } catch (e: any) {
    if (e?.code !== "auth/popup-closed-by-user" && e?.code !== "auth/cancelled-popup-request") set({ error: "Google sign-in did not complete. Please try again." });
  }
}

export async function signOut() {
  try { await fetch("/api/auth/logout", { method: "POST" }); } catch {}
  try { const f = await firebase(); await f.signOut(f.auth); } catch {}
  try { (window as any).google?.accounts?.id?.disableAutoSelect?.(); } catch {}
  setUser(null);
}

export async function devSignIn() {
  const r = await fetch("/api/auth/dev", { method: "POST" });
  const j = await r.json().catch(() => ({}));
  if (j.user) setUser(j.user);
}

// ---- One Tap (optional): needs the Google OAuth client ID that Firebase's Google provider uses ----
let gsiPromise: Promise<void> | null = null;
let gsiInit = false;

function loadGsi(): Promise<void> {
  if (gsiPromise) return gsiPromise;
  gsiPromise = new Promise((resolve, reject) => {
    if ((window as any).google?.accounts?.id) return resolve();
    const s = document.createElement("script");
    s.src = "https://accounts.google.com/gsi/client";
    s.async = true; s.defer = true;
    s.onload = () => resolve();
    s.onerror = () => { gsiPromise = null; reject(new Error("gsi")); };
    document.head.appendChild(s);
  });
  return gsiPromise;
}

async function onCredential(resp: { credential?: string }) {
  if (!resp?.credential) return;
  try {
    const f = await firebase();
    const res = await f.signInWithCredential(f.auth, f.GoogleAuthProvider.credential(resp.credential));
    await completeSignIn(await res.user.getIdToken());
  } catch {
    set({ error: "Google sign-in did not complete. Please try again." });
  }
}

async function initOneTap(): Promise<boolean> {
  if (!CLIENT_ID) return false;
  try {
    await loadGsi();
    const id = (window as any).google.accounts.id;
    if (!gsiInit) {
      id.initialize({ client_id: CLIENT_ID, callback: onCredential, auto_select: true, cancel_on_tap_outside: true, use_fedcm_for_prompt: true });
      gsiInit = true;
    }
    return true;
  } catch { return false; }
}

export async function promptOneTap() {
  if (await initOneTap()) { try { (window as any).google.accounts.id.prompt(); } catch {} }
}

export async function renderGoogleButton(el: HTMLElement) {
  if (!(await initOneTap())) return false;
  try {
    (window as any).google.accounts.id.renderButton(el, { type: "standard", theme: "filled_black", size: "large", shape: "pill", text: "continue_with", width: 280 });
    return true;
  } catch { return false; }
}

// ---- Email and password ----
function authMessage(code?: string): string {
  switch (code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found": return "That email and password do not match. Try again or reset your password.";
    case "auth/email-already-in-use": return "An account with this email already exists. Sign in instead.";
    case "auth/weak-password": return "Please choose a stronger password (at least 6 characters).";
    case "auth/invalid-email": return "Please enter a valid email address.";
    case "auth/too-many-requests": return "Too many attempts. Please wait a few minutes and try again.";
    case "auth/operation-not-allowed": return "Email sign-in is not switched on yet. Enable Email/Password in Firebase.";
    case "auth/network-request-failed": return "Network problem. Check your connection and try again.";
    default: return "Something went wrong. Please try again.";
  }
}

export async function emailAuth(mode: "signin" | "signup", email: string, password: string, name = "") {
  set({ error: "" });
  try {
    const f = await firebase();
    let cred;
    if (mode === "signup") {
      cred = await f.createUserWithEmailAndPassword(f.auth, email, password);
      if (name.trim()) await f.updateProfile(cred.user, { displayName: name.trim().slice(0, 60) });
      try { await f.sendEmailVerification(cred.user); } catch {}
    } else {
      cred = await f.signInWithEmailAndPassword(f.auth, email, password);
    }
    await completeSignIn(await cred.user.getIdToken(true));
  } catch (e: any) {
    set({ error: authMessage(e?.code) });
  }
}

export async function sendReset(email: string): Promise<boolean> {
  set({ error: "" });
  try {
    const f = await firebase();
    await f.sendPasswordResetEmail(f.auth, email);
    return true;
  } catch (e: any) {
    if (e?.code === "auth/user-not-found") return true; // do not reveal which emails exist
    set({ error: authMessage(e?.code) });
    return false;
  }
}
