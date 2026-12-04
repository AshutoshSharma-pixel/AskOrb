import { computeChart, type Chart, type Placement } from "./chart";
import { bySign } from "./zodiac";
import { buildNatal } from "./relationship";
import { structuredChart } from "./chartFacts";
import { relationshipWindows } from "./timing";

const ASPECTS = [
  { name: "conjunction", angle: 0, orb: 6 },
  { name: "sextile", angle: 60, orb: 4 },
  { name: "square", angle: 90, orb: 5 },
  { name: "trine", angle: 120, orb: 5 },
  { name: "opposition", angle: 180, orb: 6 },
];

const fmt = (p: Placement) => `${p.body} ${p.deg}°${String(p.min).padStart(2, "0")}' ${p.sign}${p.house ? ` (house ${p.house})` : ""}`;

function aspects(a: Placement[], b: Placement[], labelA: string, labelB: string, skipSame: boolean) {
  const out: { text: string; orb: number }[] = [];
  for (const x of a) for (const y of b) {
    if (skipSame && x.body === y.body) continue;
    const sep = Math.abs(((x.lon - y.lon + 540) % 360) - 180); // angular separation 0..180
    for (const asp of ASPECTS) {
      const o = Math.abs(sep - asp.angle);
      if (o <= asp.orb) out.push({ text: `${labelA} ${x.body} ${asp.name} ${labelB} ${y.body} (orb ${o.toFixed(1)}°)`, orb: o });
    }
  }
  return out.sort((p, q) => p.orb - q.orb);
}

export function chartContext(utc: Date, lat: number, lon: number, hasTime: boolean, question = ""): string {
  const natal: Chart = computeChart(utc, lat, lon, hasTime);
  const now = computeChart(new Date(), lat, lon, false);
  const lines: string[] = [];
  const N = buildNatal({ name: "the user", birth: { utc: utc.toISOString(), lat, lon, hasTime, place: "" } });
  lines.push("NATAL CHART (tropical zodiac, Swiss Ephemeris, Placidus houses where birth time is known). Every placement, house, aspect and pattern is listed; read all of it before answering.");
  lines.push(...structuredChart(N));

  lines.push("", `TODAY'S SKY (${new Date().toISOString().slice(0, 10)})`);
  for (const p of now.placements) lines.push(`${p.body} ${p.deg}°${String(p.min).padStart(2, "0")}' ${p.sign}`);
  const tr = aspects(now.placements, natal.placements, "transiting", "natal", false).slice(0, 10);
  if (tr.length) { lines.push("", "ACTIVE TRANSITS TO THE NATAL CHART"); tr.forEach((a) => lines.push(a.text)); }

  // Timing questions about love, marriage or meeting someone: add calculated windows for the next years.
  if (/\b(when|how soon|how long|which year|what year|what age|timing|will i)\b/i.test(question) && /(spouse|husband|wife|marry|marriage|partner|boyfriend|girlfriend|soulmate|relationship|love|meet|engag|wedding|settle)/i.test(question)) {
    try {
      const w = relationshipWindows(utc, lat, lon, hasTime);
      lines.push("", "RELATIONSHIP TIMING WINDOWS, next 7 years (calculated from real planetary positions: slow planets activating partnership points)");
      lines.push(...(w.length ? w : ["- No exact slow-planet contacts to the partnership points in this span."]));
    } catch {}
  }

  const sun = natal.placements.find((p) => p.body === "Sun")!;
  const moon = natal.placements.find((p) => p.body === "Moon")!;
  lines.push("", `Sun in ${sun.sign}: ${bySign(sun.sign).sun}`, `Moon in ${moon.sign}: ${bySign(moon.sign).moon}`);
  return lines.join("\n");
}
