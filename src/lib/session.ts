import { createHmac, timingSafeEqual } from "crypto";

export type SessionUser = { sub: string; name: string; email: string; picture?: string };
export const SESSION_COOKIE = "orb_s";
const SECRET = process.env.ORB_SECRET || "dev-only-secret-change-me";
const MAX_AGE = 60 * 60 * 24 * 60; // 60 days

const mac = (v: string) => createHmac("sha256", SECRET).update(v).digest("base64url");

export function sessionCookie(u: SessionUser): string {
  const body = Buffer.from(JSON.stringify({ ...u, exp: Math.floor(Date.now() / 1000) + MAX_AGE })).toString("base64url");
  const value = `${body}.${mac(body)}`;
  return `${SESSION_COOKIE}=${value}; Path=/; Max-Age=${MAX_AGE}; HttpOnly; SameSite=Lax${process.env.NODE_ENV === "production" ? "; Secure" : ""}`;
}

export function clearSessionCookie(): string {
  return `${SESSION_COOKIE}=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax`;
}

export function readSession(cookieHeader: string | null): SessionUser | null {
  const raw = (cookieHeader || "").split(";").map((s) => s.trim()).find((s) => s.startsWith(SESSION_COOKIE + "="));
  if (!raw) return null;
  const [body, sig] = raw.slice(SESSION_COOKIE.length + 1).split(".");
  if (!body || !sig) return null;
  const expected = mac(body);
  try {
    if (sig.length !== expected.length || !timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
    const p = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
    if (!p || typeof p.sub !== "string" || typeof p.exp !== "number" || p.exp < Date.now() / 1000) return null;
    return { sub: p.sub, name: String(p.name || "").slice(0, 80), email: String(p.email || "").slice(0, 120), picture: typeof p.picture === "string" ? p.picture : undefined };
  } catch {
    return null;
  }
}
