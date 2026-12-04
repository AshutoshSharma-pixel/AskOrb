import { NextRequest, NextResponse } from "next/server";
import { parseBirth } from "@/lib/birthInput";
import { limited } from "@/lib/rateLimit";
import { localToUTC } from "@/lib/chart";
import { buildNatal, cross, scoreSynastry, soulMarkers, composite, get, bigThree } from "@/lib/relationship";
import { synastryReading } from "@/lib/chartReading";
import type { SynastryResult } from "@/lib/toolTypes";

const H = { "Cache-Control": "no-store" };
const bad = (error: string, status = 400) => NextResponse.json({ error }, { status, headers: H });
const SHOW = new Set(["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto", "North Node", "Chiron", "Ascendant", "Midheaven"]);

export async function POST(req: NextRequest) {
  if (limited(req, "syn", 30)) return bad("Too many requests. Please wait a minute and try again.", 429);
  const body = await req.json().catch(() => ({}));
  const [pa, pb] = await Promise.all([parseBirth(body.a), parseBirth(body.b)]);
  if ("error" in pa) return bad(`Person 1: ${pa.error}`, pa.status);
  if ("error" in pb) return bad(`Person 2: ${pb.error}`, pb.status);
  try {
    const mk = (i: typeof pa.input, name: string) => {
      const [y, m, d] = i.date.split("-").map(Number), [hh, mm] = i.hasTime && i.time ? i.time.split(":").map(Number) : [12, 0];
      return buildNatal({ name, birth: { utc: localToUTC(y, m, d, hh, mm, i.timezone).toISOString(), lat: i.lat, lon: i.lon, hasTime: i.hasTime, place: i.place } });
    };
    const A = mk(pa.input, "Person 1"), B = mk(pb.input, "Person 2");
    const asps = cross(A, B);
    const score = scoreSynastry(A, B, asps);
    const comp = composite(A, B);
    const aspects = asps.filter((a) => SHOW.has(a.a) && SHOW.has(a.b)).sort((p, q) => q.strength * (q.imp ?? 1) - p.strength * (p.imp ?? 1)).slice(0, 18)
      .map((a) => ({ a: a.a, b: a.b, aspect: a.aspect, orb: Math.round(a.orb * 100) / 100, tone: a.tone, approx: a.approx, text: synastryReading(a.a, a.b, a.aspect, a.orb) }));
    const sum = (N: typeof A, i: typeof pa.input, label: string) => { const t = bigThree(N); return { label, place: i.place, date: i.date, time: i.hasTime ? i.time : undefined, sun: t.sun, moon: t.moon, rising: t.rising, moonApprox: t.moonApprox }; };
    const out: SynastryResult = {
      people: [sum(A, pa.input, "Person 1"), sum(B, pb.input, "Person 2")], overall: score.overall, cats: score.cats, aspects,
      markers: soulMarkers(A, B, asps).map((s) => s.replace(/Person 1/g, "Person 1").trim()),
      composite: { sun: get(comp, "Sun")!.sign, moon: get(comp, "Moon")!.sign, rising: get(comp, "Ascendant")?.sign },
      timeNote: !(pa.input.hasTime && pb.input.hasTime),
    };
    return NextResponse.json(out, { headers: H });
  } catch (e) { console.error("synastry error", e); return bad("Something went wrong while calculating. Please try again.", 500); }
}
