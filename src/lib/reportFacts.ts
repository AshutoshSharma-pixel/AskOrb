import {
  buildNatal, cross, scoreSynastry, composite, overlays, within, soulMarkers, aspText, describePt, fmtPt, get, occupants, ruledBy,
  transitLines, bigThree, RULER, type Natal, type Person, type Asp, type Pt,
} from "./relationship";
import { structuredChart } from "./chartFacts";
import { relationshipTiming, relationshipWindows } from "./timing";
import { currentLayers } from "./layers";
import type { ReportKind, ReportData, Highlight, AspectRow, PersonView } from "./reports";
import type { SignName } from "./chart";

const ord = (n: number) => (n === 1 ? "1st" : n === 2 ? "2nd" : n === 3 ? "3rd" : `${n}th`);
const where = (p?: Pt) => (p ? `${fmtPt(p)}${p.house ? `, ${ord(p.house)} house` : ""}${p.retro ? ", retrograde" : ""}` : "unknown");
const sepOf = (a: number, b: number) => { const d = Math.abs((((a - b) % 360) + 360) % 360); return d > 180 ? 360 - d : d; };
const row = (a: Asp, A?: string, B?: string): AspectRow => ({ text: aspText(a, A, B), tone: a.tone, exact: a.exact, orb: a.orb });
const view = (N: Natal): PersonView => ({
  name: N.name, place: N.place, hasTime: N.hasTime, big3: bigThree(N),
  rows: N.pts.filter((p) => p.key !== "South Node" || true).map((p) => ({ key: p.key, text: describePt(p).replace(`${p.key} `, ""), retro: p.retro })),
  wheel: {
    asc: N.hasTime ? N.pts.find((p) => p.key === "Ascendant")?.lon : undefined,
    pts: N.pts.filter((p) => ["Sun","Moon","Mercury","Venus","Mars","Jupiter","Saturn","Uranus","Neptune","Pluto","North Node"].includes(p.key)).map((p) => ({ key: p.key, lon: p.lon })),
  },
});

function highlightsFor(kind: ReportKind, N: Natal): Highlight[] {
  const h: Highlight[] = [];
  const desc = get(N, "Descendant");
  const sevenRuler = desc ? ruledBy(N, desc.sign) : undefined;
  const rulerText = (sign: SignName) => {
    const r = ruledBy(N, sign);
    const modern = r.modern ? `; modern co-ruler ${r.modern.key} in ${where(r.modern)}` : "";
    return `${RULER[sign].trad} in ${where(r.trad)}${modern}`;
  };
  if (kind === "marriage" || kind === "soulmate") {
    if (desc) {
      h.push({ label: "Descendant (7th house cusp)", value: fmtPt(desc) });
      h.push({ label: "Ruler of your 7th house", value: rulerText(desc.sign) });
      const occ = occupants(N, 7);
      h.push({ label: "Planets in your 7th house", value: occ.length ? occ.join(", ") : "None, so the sign and its ruler carry the story" });
    } else h.push({ label: "7th house", value: "Needs your birth time" });
    h.push({ label: "Venus", value: where(get(N, "Venus")) });
    h.push({ label: "Mars", value: where(get(N, "Mars")) });
    h.push({ label: "Moon", value: where(get(N, "Moon")) + (get(N, "Moon")?.approx ? " (approximate)" : "") });
    if (kind === "marriage") { h.push({ label: "Saturn", value: where(get(N, "Saturn")) }); h.push({ label: "Jupiter", value: where(get(N, "Jupiter")) }); }
    else {
      h.push({ label: "North Node", value: where(get(N, "North Node")) });
      if (N.hasTime) { const o5 = occupants(N, 5); h.push({ label: "Planets in your 5th house", value: o5.length ? o5.join(", ") : "None" }); }
    }
    void sevenRuler;
  } else if (kind === "pastlife") {
    const sn = get(N, "South Node")!, nn = get(N, "North Node")!;
    h.push({ label: "South Node (where you come from)", value: where(sn) });
    h.push({ label: "North Node (where you are going)", value: where(nn) });
    h.push({ label: "Ruler of your South Node", value: rulerText(sn.sign) });
    const onNodes = N.pts.filter((p) => !["North Node", "South Node", "Ascendant", "Descendant", "Midheaven", "Lilith"].includes(p.key))
      .map((p) => ({ p, d: Math.min(sepOf(p.lon, nn.lon), sepOf(p.lon, sn.lon)), side: sepOf(p.lon, sn.lon) < sepOf(p.lon, nn.lon) ? "South" : "North" }))
      .filter((x) => x.d <= 8).sort((a, b) => a.d - b.d);
    h.push({ label: "Planets on your nodes", value: onNodes.length ? onNodes.map((x) => `${x.p.key} (${x.side} Node, ${x.d.toFixed(1)}°)`).join(", ") : "None within 8°" });
    h.push({ label: "Saturn", value: where(get(N, "Saturn")) });
    h.push({ label: "Pluto", value: where(get(N, "Pluto")) });
    const retro = N.pts.filter((p) => p.retro).map((p) => p.key);
    h.push({ label: "Retrograde planets", value: retro.length ? retro.join(", ") : "None" });
    if (N.hasTime) { const o12 = occupants(N, 12); h.push({ label: "Planets in your 12th house", value: o12.length ? o12.join(", ") : "None" }); }
  }
  return h;
}

export type Built = {
  data: ReportData;
  A: Natal; B?: Natal;
  factText: string; // everything the AI is allowed to use
  asps?: Asp[];
};

export function buildReport(kind: ReportKind, p1: Person, p2: Person | undefined, now = new Date()): Built {
  const A = buildNatal(p1);
  const B = p2 ? buildNatal(p2) : undefined;
  const eng = A.engine;
  const notes = [
    eng === "swiss"
      ? "Positions: Swiss Ephemeris with JPL-derived ephemeris files (0.001 arcsecond class), tropical zodiac. Houses: Placidus where possible, otherwise whole sign. North Node is the true node; Lilith is the mean lunar apogee. Chiron and Juno are included."
      : eng === "moshier"
        ? "Positions: Swiss Ephemeris built-in Moshier ephemeris (about one arcsecond), tropical zodiac. Houses: Placidus where possible. Chiron and Juno need the ephemeris files and are not included."
        : "Positions: astronomy-engine (about one arcminute), tropical zodiac, whole-sign houses. Lunar nodes and Lilith are mean positions, which can differ from the true node by up to about 1.5 degrees.",
    "Aspect orbs: conjunction and opposition 8, square and trine 7, sextile 5; tighter for angles, nodes, Chiron and Juno. Generational outer-planet pairs are left out. Composite houses are whole sign from the midpoint ascendant.",
    "Scores are indicators of ease and intensity from a fixed set of aspect rules. They are not predictions.",
  ];
  const noTime = [A, B].filter((n): n is Natal => !!n && !n.hasTime);
  if (noTime.length) notes.push(`${noTime.map((n) => n.name).join(" and ")}: birth time unknown, so rising sign, houses and angles are left out and the Moon is approximate (it moves about 13 degrees a day).`);

  const lines: string[] = [];
  lines.push(`PERSON 1: ${A.name}, born in ${A.place}`, ...structuredChart(A));
  const data: ReportData = { kind, people: [view(A)], highlights: highlightsFor(kind, A), notes };
  let asps: Asp[] | undefined;

  if (B) {
    data.people.push(view(B));
    lines.push("", `PERSON 2: ${B.name}, born in ${B.place}`, ...structuredChart(B));
    asps = cross(A, B);
    const sc = scoreSynastry(A, B, asps);
    const comp = composite(A, B);
    const compAsp = within(comp).slice(0, 10);
    const ov = [...overlays(A, B), ...overlays(B, A)].map((o) => ({ text: `${o.who}'s ${o.key} falls in ${o.inChartOf}'s ${ord(o.house)} house` }));
    const markers = soulMarkers(A, B, asps);
    data.pair = {
      overall: sc.overall, cats: sc.cats,
      aspects: asps.slice(0, 16).map((a) => row(a, A.name, B.name)),
      aspectCount: asps.length, exactCount: asps.filter((a) => a.exact).length,
      composite: comp.pts.filter((p) => !["South Node"].includes(p.key)).map((p) => ({ key: p.key, text: describePt(p).replace(`${p.key} `, "") })),
      compositeAspects: compAsp.map((a) => row(a)),
      overlays: ov, markers,
    };
    lines.push("", `SYNASTRY between ${A.name} and ${B.name} (${asps.length} aspects found, ${data.pair.exactCount} within 1 degree). Strongest first:`);
    asps.slice(0, 22).forEach((a) => lines.push("- " + aspText(a, A.name, B.name)));
    lines.push("", "COMPOSITE CHART (midpoints of both charts" + (comp.hasTime ? ", houses from the midpoint ascendant" : ", no houses because a birth time is missing") + "):");
    comp.pts.filter((p) => p.key !== "South Node").forEach((p) => lines.push(describePt(p)));
    if (compAsp.length) { lines.push("Composite aspects:"); compAsp.forEach((a) => lines.push("- " + aspText(a))); }
    if (ov.length) { lines.push("", "HOUSE OVERLAYS (A's planets in B's houses and the reverse):"); ov.forEach((o) => lines.push("- " + o.text)); }
    lines.push("", "COMPUTED SCORES (0 to 100, fixed rules, not predictions):", `Overall ${sc.overall}`);
    sc.cats.forEach((c) => lines.push(`${c.label} ${c.score}`));
    if (markers.length) { lines.push("", "SOUL-LEVEL MARKERS FOUND:"); markers.forEach((m) => lines.push("- " + m)); }
    else lines.push("", "SOUL-LEVEL MARKERS FOUND: none within the tight orbs. Say so honestly.");
  }
  lines.push("", `SKY TODAY relative to ${A.name}'s chart (themes only, no dates):`, ...transitLines(A, now));
  // Timing layers for person 1: profection, firdaria, progressions, solar arc, slow transits, and ranked windows.
  try {
    const b = p1.birth, utc = new Date(b.utc);
    lines.push("", `CURRENT TIMING LAYERS for ${A.name}:`, ...currentLayers(utc, b.lat, b.lon, b.hasTime));
    lines.push("", `PARTNERSHIP AND LIFE-CHAPTER TIMING for ${A.name}, next 7 years (periods of emphasis, never promised events):`, ...relationshipWindows(utc, b.lat, b.lon, b.hasTime));
    const T = relationshipTiming(utc, b.lat, b.lon, b.hasTime);
    data.timeline = { months: T.months, score: T.score, windows: T.windows, firdaria: T.firdaria.slice(0, 6), profections: T.profections, hasTime: b.hasTime };
  } catch (e) { console.error("timing for report failed", e); }
  return { data, A, B, factText: lines.join("\n"), asps };
}
