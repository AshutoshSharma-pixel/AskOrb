import {
  buildNatal, cross, scoreSynastry, composite, overlays, within, soulMarkers, aspText, describePt, fmtPt, get, occupants, ruledBy,
  transitLines, bigThree, RULER, type Natal, type Person, type Asp, type Pt,
} from "./relationship";
import { structuredChart } from "./chartFacts";
import { relationshipTiming, relationshipWindows } from "./timing";
import { currentLayers } from "./layers";
import type { ReportKind, ReportData, Highlight, AspectRow, PersonView, LoveViz } from "./reports";
import { ZODIAC } from "./zodiac";
import { SIGNS as SIGN_LIST } from "./chart";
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

const QUALITIES: Record<string, string[]> = {
  Aries: ["direct", "energetic", "independent"], Taurus: ["steady", "sensual", "loyal"], Gemini: ["curious", "talkative", "quick-witted"],
  Cancer: ["caring", "protective", "home-loving"], Leo: ["warm", "generous", "proud"], Virgo: ["thoughtful", "practical", "devoted"],
  Libra: ["gracious", "fair-minded", "romantic"], Scorpio: ["intense", "private", "loyal"], Sagittarius: ["adventurous", "honest", "optimistic"],
  Capricorn: ["responsible", "ambitious", "reserved"], Aquarius: ["independent", "original", "friendly"], Pisces: ["gentle", "intuitive", "dreamy"],
};
const EL_FLOW: Record<string, [string[], string[]]> = {
  Fire: [["Fire", "Air"], ["Water", "Earth"]], Air: [["Air", "Fire"], ["Earth", "Water"]],
  Earth: [["Earth", "Water"], ["Fire", "Air"]], Water: [["Water", "Earth"], ["Air", "Fire"]],
};
const elOf = (sign: string) => ZODIAC.find((z) => z.name === sign)?.element ?? "";
const MONS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const mfmt = (ms: number) => { const d = new Date(ms); return `${MONS[d.getUTCMonth()]} ${d.getUTCFullYear()}`; };

/** Sign on a house cusp: Placidus when available, otherwise whole sign from the rising sign. */
function cuspSign(N: Natal, h: number): SignName | undefined {
  if (N.cusps) return SIGN_LIST[Math.floor((((N.cusps[h - 1] % 360) + 360) % 360) / 30)];
  return N.ascSign !== undefined ? SIGN_LIST[(N.ascSign + h - 1) % 12] : undefined;
}

function loveViz(N: Natal, kind: ReportKind = "marriage"): LoveViz {
  const desc = get(N, "Descendant");
  const ven = get(N, "Venus"), mar = get(N, "Mars"), moo = get(N, "Moon"), sat = get(N, "Saturn"), jup = get(N, "Jupiter");
  const ruler = desc ? ruledBy(N, desc.sign).trad : undefined;
  const mk = (p?: Pt) => (p ? { key: p.key, sign: p.sign, deg: `${p.deg}°${String(p.min).padStart(2, "0")}'`, house: p.house, element: elOf(p.sign), lon: p.lon } : undefined);
  const sun = get(N, "Sun"), nn = get(N, "North Node"), sn = get(N, "South Node");
  const soul = kind === "soulmate", karma = kind === "pastlife";
  const plu = get(N, "Pluto"), nep = get(N, "Neptune"), chi = get(N, "Chiron");
  const nodes = (karma ? [mk(moo), mk(sat), mk(plu), mk(nep), mk(chi), mk(nn)] : soul ? [mk(sun), mk(moo), mk(ven), mk(mar), mk(nn), mk(ruler)] : [mk(ven), mk(mar), mk(moo), mk(sat), mk(jup), mk(ruler)]).filter((x): x is NonNullable<typeof x> => !!x);
  const planets = nodes.filter((n, i) => nodes.findIndex((m) => m.key === n.key) === i);
  const keys = new Set(planets.map((p) => p.key));
  const links = within(N).filter((a) => keys.has(a.a) && keys.has(a.b)).slice(0, 9).map((a) => ({ a: a.a, b: a.b, aspect: a.aspect, tone: a.tone, orb: Math.round(a.orb * 10) / 10 }));
  const core = [get(N, "Sun"), moo, ven, mar, N.hasTime ? get(N, "Ascendant") : undefined].filter((p): p is Pt => !!p);
  const elements = ["Fire", "Earth", "Air", "Water"].map((name) => ({ name, count: core.filter((p) => elOf(p.sign) === name).length }));
  const seventh = desc && ruler ? {
    sign: desc.sign, ruler: ruler.key, rulerAt: `${ruler.sign}${ruler.house ? `, ${ord(ruler.house)} house` : ""}`,
    occupants: occupants(N, 7), qualities: QUALITIES[desc.sign] ?? [],
  } : undefined;
  const flow = [ven && { who: "Venus", p: ven }, moo && { who: "Moon", p: moo }].filter((x): x is { who: string; p: Pt } => !!x)
    .map(({ who, p }) => { const e = elOf(p.sign); const f = EL_FLOW[e]; return { who, sign: p.sign, element: e, flows: f?.[0] ?? [], tests: f?.[1] ?? [] }; });
  const cards: LoveViz["cards"] = [
    desc ? { label: "7th house", value: desc.sign, sub: ruler ? `ruled by ${ruler.key} in ${ruler.sign}` : "", tone: "violet" } : { label: "7th house", value: "Needs birth time", sub: "Venus and Mars still read", tone: "violet" },
    ven ? { label: "Venus", value: ven.sign, sub: ven.house ? `${ord(ven.house)} house` : "how you love", tone: "rose" } : null,
    mar ? { label: "Mars", value: mar.sign, sub: mar.house ? `${ord(mar.house)} house` : "how you pursue", tone: "gold" } : null,
    moo ? { label: "Moon", value: moo.sign, sub: moo.house ? `${ord(moo.house)} house` : "what you need", tone: "blue" } : null,
    soul
      ? (nn ? { label: "North Node", value: nn.sign, sub: nn.house ? `${ord(nn.house)} house, soul direction` : "soul direction", tone: "green" } : null)
      : (sat ? { label: "Saturn", value: sat.sign, sub: sat.house ? `${ord(sat.house)} house, commitment` : "commitment", tone: "green" } : null),
  ].filter((c): c is LoveViz["cards"][number] => !!c);
  type Card = LoveViz["cards"][number];
  const kcards = ([
    sn ? { label: "South Node", value: sn.sign, sub: sn.house ? `${ord(sn.house)} house, where you come from` : "where you come from", tone: "violet" } : null,
    nn ? { label: "North Node", value: nn.sign, sub: nn.house ? `${ord(nn.house)} house, what you came to learn` : "what you came to learn", tone: "green" } : null,
    sat ? { label: "Saturn", value: sat.sign, sub: sat.house ? `${ord(sat.house)} house, old lessons` : "old lessons", tone: "gold" } : null,
    plu ? { label: "Pluto", value: plu.sign, sub: plu.house ? `${ord(plu.house)} house, deep change` : "deep change", tone: "rose" } : null,
    chi ? { label: "Chiron", value: chi.sign, sub: chi.house ? `${ord(chi.house)} house, wound to gift` : "wound to gift", tone: "blue" } : null,
  ] as (Card | null)[]).filter((c): c is Card => !!c);
  const out: LoveViz = karma ? { kind, cards: kcards, planets, links, elements, flow: [] } : { kind, cards, planets, links, elements, seventh, flow };
  if (karma) {
    out.retro = N.pts.filter((p) => p.retro && !["North Node", "South Node"].includes(p.key)).map((p) => p.key);
    if (cuspSign(N, 12)) {
      const s12 = cuspSign(N, 12)!, r12 = ruledBy(N, s12).trad;
      out.twelfth = { sign: s12, ruler: r12.key, rulerAt: `${r12.sign}${r12.house ? `, ${ord(r12.house)} house` : ""}`, occupants: occupants(N, 12) };
    }
  }
  if ((soul || karma) && nn && sn) {
    const near = N.pts.filter((p) => !["North Node", "South Node", "Ascendant", "Descendant", "Midheaven", "Part of Fortune", "Lilith"].includes(p.key))
      .map((p) => ({ p, dn: sepOf(p.lon, nn.lon), ds: sepOf(p.lon, sn.lon) })).filter((x) => Math.min(x.dn, x.ds) <= 8)
      .map((x) => `${x.p.key} on the ${x.dn < x.ds ? "North" : "South"} Node (${Math.min(x.dn, x.ds).toFixed(1)}°)`);
    out.nodes = { north: { sign: nn.sign, house: nn.house }, south: { sign: sn.sign, house: sn.house }, near };
  }
  if (soul && cuspSign(N, 5)) {
    const sign5 = cuspSign(N, 5)!;
    const r5 = ruledBy(N, sign5).trad;
    out.fifth = { sign: sign5, ruler: r5.key, rulerAt: `${r5.sign}${r5.house ? `, ${ord(r5.house)} house` : ""}`, occupants: occupants(N, 5), qualities: QUALITIES[sign5] ?? [] };
  }
  return out;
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
  if (kind !== "compat") data.love = loveViz(A, kind);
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
    const DUO = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn"];
    const duoPeople = [A, B].map((N) => {
      const rows = [...DUO, ...(N.hasTime ? ["Ascendant"] : [])].map((k) => get(N, k)).filter((p): p is Pt => !!p).map((p) => ({ key: p.key, sign: p.sign, element: elOf(p.sign) }));
      const core = rows.filter((r) => ["Sun", "Moon", "Venus", "Mars", "Ascendant"].includes(r.key));
      return { name: N.name, rows, elements: ["Fire", "Earth", "Air", "Water"].map((name) => ({ name, count: core.filter((r) => r.element === name).length })) };
    });
    data.duo = { people: duoPeople, links: asps.filter((a) => DUO.includes(a.a) && DUO.includes(a.b)).slice(0, 12).map((a) => ({ a: a.a, b: a.b, aspect: a.aspect, tone: a.tone, orb: Math.round(a.orb * 10) / 10 })) };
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
    if (data.love && T.windows.length) {
      const top = [...T.windows].sort((x, y) => y.score - x.score)[0];
      data.love.keyWindow = mfmt(top.start) === mfmt(top.end) ? mfmt(top.start) : `${mfmt(top.start)} to ${mfmt(top.end)}`;
    }
  } catch (e) { console.error("timing for report failed", e); }
  return { data, A, B, factText: lines.join("\n"), asps };
}
