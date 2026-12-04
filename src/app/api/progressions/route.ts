import { NextRequest, NextResponse } from "next/server";
import { parseBirth } from "@/lib/birthInput";
import { limited } from "@/lib/rateLimit";
import { localToUTC } from "@/lib/chart";
import { computeBirthChart } from "@/lib/birthChart";
import { progressedPoints, progressedAspects, progressedSignChanges, moonPhase } from "@/lib/astroTools2";
import type { ProgResult } from "@/lib/toolTypes";

const H = { "Cache-Control": "no-store" };
const bad = (error: string, status = 400) => NextResponse.json({ error }, { status, headers: H });
const NATAL_KEYS = new Set(["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto", "North Node", "Chiron", "Ascendant", "Midheaven"]);

export async function POST(req: NextRequest) {
  if (limited(req, "prog", 20)) return bad("Too many requests. Please wait a minute and try again.", 429);
  const body = await req.json().catch(() => ({}));
  const pb = await parseBirth(body.birth);
  if ("error" in pb) return bad(pb.error, pb.status);
  const b = pb.input;
  let target = new Date(); target = new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth(), target.getUTCDate(), 12));
  if (typeof body.target === "string" && /^\d{4}-\d{2}-\d{2}$/.test(body.target)) {
    target = new Date(`${body.target}T12:00:00Z`);
    if (!Number.isFinite(target.getTime())) return bad("That date does not exist.");
  }
  const [y, m, d] = b.date.split("-").map(Number), [hh, mm] = b.hasTime && b.time ? b.time.split(":").map(Number) : [12, 0];
  const birthUtc = localToUTC(y, m, d, hh, mm, b.timezone);
  if (target.getTime() <= birthUtc.getTime()) return bad("Please choose a date after the birth date.");
  const ageYears = (target.getTime() - birthUtc.getTime()) / (365.2422 * 86400000);
  if (ageYears > 120 || target.getUTCFullYear() > 2100) return bad("Please choose a date within 120 years of the birth and before 2100.");
  try {
    const chart = computeBirthChart(b);
    const cusps = b.hasTime ? chart.cusps?.placidus ?? chart.cusps?.whole : undefined;
    const prog = progressedPoints(birthUtc, target, b.lat, b.lon, b.hasTime, cusps);
    const natalPts = chart.points.filter((p) => NATAL_KEYS.has(p.key));
    const aspects = progressedAspects(prog.points, natalPts.map((p) => ({ key: p.key, lon: p.lon })));
    const changes = progressedSignChanges(birthUtc, target, 30, b.lat, b.lon, b.hasTime).slice(0, 24);
    const sun = prog.points.find((p) => p.key === "Sun")!, moon = prog.points.find((p) => p.key === "Moon")!;
    const out: ProgResult = {
      target: target.toISOString().slice(0, 10), age: Math.round(ageYears * 10) / 10, progressedDate: prog.instant.toISOString(), hasTime: b.hasTime, place: b.place,
      points: prog.points.map((p) => ({ key: p.key, sign: p.sign, deg: p.deg, min: p.min, retro: p.retro, natalHouse: p.natalHouse })),
      natal: natalPts.map((p) => ({ key: p.key, sign: p.sign, deg: p.deg, min: p.min })),
      aspects, changes: changes.map((c) => ({ ...c })),
      phase: (({ name, illumination }) => ({ name, illumination }))(moonPhase(sun.lon, moon.lon)),
      natalPhase: { name: chart.insights.moonPhase.name, illumination: chart.insights.moonPhase.illumination },
    };
    return NextResponse.json(out, { headers: H });
  } catch (e) { console.error("progressions error", e); return bad("Something went wrong while calculating. Please try again.", 500); }
}
