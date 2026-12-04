import type { NextRequest } from "next/server";
// Light in-memory limiter per client address. Cloudflare sits in front for real abuse protection.
const hits = new Map<string, { n: number; t: number }>();
export function limited(req: NextRequest, bucket: string, max = 40): boolean {
  const ip = req.headers.get("cf-connecting-ip") || req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const k = `${bucket}:${ip}`, now = Date.now(), h = hits.get(k);
  if (!h || now - h.t > 60000) { hits.set(k, { n: 1, t: now }); if (hits.size > 5000) hits.clear(); return false; }
  h.n++;
  return h.n > max;
}
