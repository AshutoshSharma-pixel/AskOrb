import { longitudeOf } from "./chart";
import { buildNatal, houseIn } from "./relationship";

const norm = (d: number) => ((d % 360) + 360) % 360;
const sep = (a: number, b: number) => { const d = Math.abs(norm(a - b)); return d > 180 ? 360 - d : d; };
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const fmt = (d: Date) => `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;

type Hit = { label: string; t: number };

/**
 * Real, calculated periods over the next ~7 years when the slow planets (Jupiter, Saturn) and the progressed Moon, Sun and Venus activate
 * the partnership points of a natal chart. These are windows of emphasis, not predictions of events.
 */
export function relationshipWindows(utc: Date, lat: number, lon: number, hasTime: boolean, years = 7): string[] {
  const N = buildNatal({ name: "x", birth: { utc: utc.toISOString(), lat, lon, hasTime, place: "" } });
  const pt = (k: string) => N.pts.find((p) => p.key === k);
  const targets: { name: string; lon: number }[] = [];
  const venus = pt("Venus"), moon = pt("Moon"), desc = pt("Descendant");
  if (desc) targets.push({ name: "Descendant", lon: desc.lon });
  if (venus) targets.push({ name: "Venus", lon: venus.lon });
  if (moon) targets.push({ name: "Moon", lon: moon.lon });

  const start = Date.now();
  const step = 7 * 86400000;
  const hits: Hit[] = [];
  for (let t = start; t <= start + years * 365.25 * 86400000; t += step) {
    const d = new Date(t);
    for (const planet of ["Jupiter", "Saturn"] as const) {
      const l = longitudeOf(planet, d);
      for (const tg of targets) {
        const s = sep(l, tg.lon);
        if (s <= 3) hits.push({ label: `${planet} conjunct your natal ${tg.name}`, t });
        else if (hasTime && tg.name === "Descendant" && Math.abs(s - 180) <= 3) hits.push({ label: `${planet} crossing your Ascendant (opposite your natal Descendant)`, t });
      }
      if (hasTime) {
        const h = houseIn(N, l);
        if (h === 7) hits.push({ label: `${planet} moving through your 7th house of partnership`, t });
      }
    }
  }

  // Group hits with the same label into windows, merging retrograde re-passes that are under ~10 months apart.
  const byLabel = new Map<string, number[]>();
  for (const h of hits) byLabel.set(h.label, [...(byLabel.get(h.label) || []), h.t]);
  const lines: { start: number; text: string }[] = [];
  for (const [label, ts] of byLabel) {
    let s = ts[0], e = ts[0];
    const push = () => lines.push({ start: s, text: `${label}: ${fmt(new Date(s))}${fmt(new Date(e)) === fmt(new Date(s)) ? "" : " to " + fmt(new Date(e))}` });
    for (let i = 1; i < ts.length; i++) {
      if (ts[i] - e <= 44 * 7 * 86400000) e = ts[i]; else { push(); s = ts[i]; e = ts[i]; }
    }
    push();
  }
  // Secondary progressions (a day-for-a-year): the progressed Moon, Sun and Venus reaching partnership points.
  const pg = new Map<string, number[]>();
  const monthStep = 30.44 * 86400000;
  for (let t = start; t <= start + years * 365.25 * 86400000; t += monthStep) {
    const prog = new Date(utc.getTime() + ((t - utc.getTime()) / 365.2422));
    for (const body of ["Moon", "Sun", "Venus"] as const) {
      const l = longitudeOf(body, prog);
      const orb = body === "Moon" ? 3 : 1.5;
      for (const tg of targets) {
        if (body === "Moon" && tg.name === "Moon") continue;
        if (body === "Venus" && tg.name === "Venus") continue;
        if (sep(l, tg.lon) <= orb) {
          const k = `Progressed ${body} conjunct your natal ${tg.name}`;
          pg.set(k, [...(pg.get(k) || []), t]);
        }
      }
      if (hasTime && body === "Moon" && houseIn(N, l) === 7) {
        const k = "Progressed Moon moving through your 7th house of partnership";
        pg.set(k, [...(pg.get(k) || []), t]);
      }
    }
  }
  for (const [label, ts] of pg) {
    let s0 = ts[0], e0 = ts[0];
    const push = () => lines.push({ start: s0, text: `${label}: ${fmt(new Date(s0))}${fmt(new Date(e0)) === fmt(new Date(s0)) ? "" : " to " + fmt(new Date(e0))}` });
    for (let i = 1; i < ts.length; i++) {
      if (ts[i] - e0 <= 4 * monthStep) e0 = ts[i]; else { push(); s0 = ts[i]; e0 = ts[i]; }
    }
    push();
  }
  lines.sort((a, b) => a.start - b.start);
  const out = lines.map((l) => `- ${l.text}`);

  // Annual profections (needs a birth time): the house the year's focus falls on.
  if (hasTime && N.ascSign !== undefined) {
    const ageNow = Math.floor((start - utc.getTime()) / (365.2425 * 86400000));
    const prof: string[] = [];
    for (let a = ageNow; a <= ageNow + years; a++) {
      const house = (a % 12) + 1;
      if (house === 7 || house === 5) prof.push(`age ${a} (${house === 7 ? "7th house year, partnership" : "5th house year, romance"})`);
    }
    if (prof.length) out.push(`- Annual profection years in this span: ${prof.join(", ")}`);
  }
  return out;
}
