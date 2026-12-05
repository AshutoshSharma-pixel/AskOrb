import { createHmac, timingSafeEqual } from "crypto";
import type { NextRequest } from "next/server";

// A paid purchase becomes a signed, HTTP-only cookie that unlocks one report of
// that product. It is removed when the report is delivered successfully.
export const PAID_COOKIE = "orb_p";
const SECRET = process.env.ORB_SECRET || "dev-only-secret-change-me";
const TTL = 60 * 60 * 24 * 3; // 3 days to use what you paid for

type Grant = { p: string; o: string; e: number };
const mac = (v: string) => createHmac("sha256", SECRET).update(v).digest("base64url");
const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";

function read(cookieHeader: string | null): Grant[] {
  const raw = (cookieHeader || "").split(";").map((s) => s.trim()).find((s) => s.startsWith(PAID_COOKIE + "="));
  if (!raw) return [];
  const [body, sig] = raw.slice(PAID_COOKIE.length + 1).split(".");
  if (!body || !sig) return [];
  try {
    const expected = mac(body);
    if (sig.length !== expected.length || !timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return [];
    const list = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
    const now = Date.now() / 1000;
    return Array.isArray(list) ? list.filter((g) => g && typeof g.p === "string" && typeof g.o === "string" && g.e > now).slice(0, 24) : [];
  } catch {
    return [];
  }
}

function write(list: Grant[]): string {
  if (!list.length) return `${PAID_COOKIE}=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax${secure}`;
  const body = Buffer.from(JSON.stringify(list)).toString("base64url");
  const life = Math.max(60, Math.max(...list.map((g) => g.e)) - Math.floor(Date.now() / 1000));
  return `${PAID_COOKIE}=${body}.${mac(body)}; Path=/; Max-Age=${life}; HttpOnly; SameSite=Lax${secure}`;
}

// The bundle gives one unlock per report, with longer to use them than a single purchase has.
export const BUNDLE_TTL = 60 * 60 * 24 * 60;
export function grantMany(cookieHeader: string | null, items: { product: string; orderId: string }[], ttl: number = BUNDLE_TTL): string {
  const e = Math.floor(Date.now() / 1000) + ttl;
  return write([...read(cookieHeader), ...items.map((i) => ({ p: i.product, o: i.orderId, e }))]);
}

export const grantCookie = (cookieHeader: string | null, product: string, orderId: string) =>
  write([...read(cookieHeader), { p: product, o: orderId, e: Math.floor(Date.now() / 1000) + TTL }]);

export const hasGrant = (cookieHeader: string | null, product: string) => read(cookieHeader).some((g) => g.p === product);

export function consumeCookie(cookieHeader: string | null, product: string): string {
  const list = read(cookieHeader);
  const i = list.findIndex((g) => g.p === product);
  if (i >= 0) list.splice(i, 1);
  return write(list);
}

/** True when payment providers are not configured yet and we are not in production. */
export function freePass(): boolean {
  if (process.env.UNLOCK_REPORTS === "true") return true;
  const configured = !!((process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) || (paypalId() && process.env.PAYPAL_CLIENT_SECRET));
  return process.env.NODE_ENV !== "production" && !configured;
}

export const paypalId = () => process.env.PAYPAL_CLIENT_ID || process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || "";

/** Gate for report routes. ok=false means respond 402. `done` gives the Set-Cookie to send on success. */
export function gate(req: NextRequest, product: string): { ok: boolean; done: () => string | null } {
  if (freePass()) return { ok: true, done: () => null };
  const c = req.headers.get("cookie");
  return { ok: hasGrant(c, product), done: () => consumeCookie(c, product) };
}

/** Attach the "consumed" cookie to a successful report response. */
export function consume<T extends Response>(res: T, g: { done: () => string | null }): T {
  const c = g.done();
  if (c) res.headers.append("Set-Cookie", c);
  return res;
}

/** Order ids of every unexpired grant for a product, oldest first. */
export const grantOrders = (cookieHeader: string | null, product: string): string[] => read(cookieHeader).filter((g) => g.p === product).map((g) => g.o);
