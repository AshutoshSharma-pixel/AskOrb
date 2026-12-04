import { NextRequest, NextResponse } from "next/server";
import { parseBirth } from "@/lib/birthInput";
import { limited } from "@/lib/rateLimit";
import { localToUTC } from "@/lib/chart";
import { buildNatal, cross, houseIn } from "@/lib/relationship";
import type { TransitResult } from "@/lib/toolTypes";

const H = { "Cache-Control": "no-store" };
const bad = (error: string, status = 400) => NextResponse.json({ error }, { status, headers: H });
const TR = ["Sun", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto", "North Node"];
const NAT = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto", "North Node", "Chiron", "Ascendant", "Midheaven"];

export async function POST(req: NextRequest) {
  if (limited(req, "trn", 30)) return bad("Too many requests. Please wait a minute and try again.", 429);
  const body = await req.json().catch(() => ({}));
  const pb = await parseBirth(body.birth);
  if ("error" in pb) return bad(pb.error, pb.status);
  let when = new Date();
  if (body.on) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(body.on));
    if (!m) return bad("Please enter a valid transit date.");
    const y = Number(m[1]);
    if (y < 1900 || y > 2100) return bad("Please use a transit date between 1900 and 2100.");
    when = new Date(Date.UTC(y, Number(m[2]) - 1, Number(m[3]), 12));
  }
  try {
    const b = pb.input;
    const [y, mo, d] = b.date.split("-").map(Number), [hh, mm] = b.hasTime && b.time ? b.time.split(":").map(Number) : [12, 0];
    const N = buildNatal({ name: "You", birth: { utc: localToUTC(y, mo, d, hh, mm, b.timezone).toISOString(), lat: b.lat, lon: b.lon, hasTime: b.hasTime, place: b.place } });
    const T = buildNatal({ name: "Sky", birth: { utc: when.toISOString(), lat: 0, lon: 0, hasTime: true, place: "" } });
    const hits = cross(N, T)
      .filter((a) => NAT.includes(a.a) && TR.includes(a.b) && a.orb <= 3 && !a.approx)
      .sort((p, q) => p.orb - q.orb)
      .map((a) => ({ transit: a.b, natal: a.a, aspect: a.aspect, orb: Math.round(a.orb * 100) / 100, tone: a.tone }));
    const houses = b.hasTime ? T.pts.filter((p) => ["Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"].includes(p.key)).map((p) => ({ planet: p.key, sign: p.sign, deg: p.deg, house: houseIn(N, p.lon) ?? 0, retro: p.retro })).filter((h) => h.house) : [];
    const sky = T.pts.filter((p) => TR.includes(p.key) || p.key === "Moon").map((p) => ({ key: p.key, sign: p.sign, deg: p.deg, retro: p.retro }));
    const out: TransitResult = { date: when.toISOString().slice(0, 10), natalPlace: b.place, hasTime: b.hasTime, houses, hits, sky };
    return NextResponse.json(out, { headers: H });
  } catch (e) { console.error("transit error", e); return bad("Something went wrong while calculating. Please try again.", 500); }
}
