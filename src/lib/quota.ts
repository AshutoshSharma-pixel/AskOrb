import { createHmac, timingSafeEqual } from "crypto";

export const DAILY_LIMIT = 4; // chart questions
export const DREAM_LIMIT = 3; // dream questions
export const TAROT_LIMIT = 3;
export const TAROT_COOKIE = "orb_t";
export const limitFor = (mode: string) => (mode === "astro" ? DAILY_LIMIT : DREAM_LIMIT);
const COOKIE = "orb_q";
const SECRET = process.env.ORB_SECRET || "dev-only-secret-change-me";

const today = () => new Date().toISOString().slice(0, 10);
const sign = (v: string) => createHmac("sha256", SECRET).update(v).digest("base64url").slice(0, 22);

export function readUsed(cookieHeader: string | null, name: string = COOKIE): number {
  const raw = (cookieHeader || "").split(";").map((s) => s.trim()).find((s) => s.startsWith(name + "="));
  if (!raw) return 0;
  const [date, n, sig] = decodeURIComponent(raw.slice(name.length + 1)).split(".");
  if (!date || !n || !sig || date !== today()) return 0;
  const expected = sign(`${date}.${n}`);
  try {
    if (sig.length !== expected.length || !timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return 0;
  } catch {
    return 0;
  }
  const used = parseInt(n, 10);
  return Number.isFinite(used) ? Math.min(Math.max(used, 0), 1000) : 0;
}

export function cookieFor(used: number, name: string = COOKIE): string {
  const v = `${today()}.${used}`;
  const value = encodeURIComponent(`${v}.${sign(v)}`);
  return `${name}=${value}; Path=/; Max-Age=172800; HttpOnly; SameSite=Lax${process.env.NODE_ENV === "production" ? "; Secure" : ""}`;
}

export function minutesUntilReset(): number {
  const now = new Date();
  const next = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1);
  return Math.max(1, Math.ceil((next - now.getTime()) / 60000));
}
