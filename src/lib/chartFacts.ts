// Full, explicit chart data for the AI: every planet, house, aspect, cluster and pattern,
// written out so nothing has to be inferred. Western tropical astrology only.
import { SIGNS, signOf, type SignName } from "./chart";
import { within, get, aspText, fmtPt, RULER, midpoint, type Natal, type Pt } from "./relationship";

const ELEM = ["fire", "earth", "air", "water"], MODE = ["cardinal", "fixed", "mutable"];
const elemOf = (s: SignName) => ELEM[SIGNS.indexOf(s) % 4];
const modeOf = (s: SignName) => MODE[SIGNS.indexOf(s) % 3];
const ord = (n: number) => (n === 1 ? "1st" : n === 2 ? "2nd" : n === 3 ? "3rd" : `${n}th`);
const PLANETS = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"];
const ANG = new Set(["Ascendant", "Descendant", "Midheaven"]);

const DOMICILE: Record<string, SignName[]> = {
  Sun: ["Leo"], Moon: ["Cancer"], Mercury: ["Gemini", "Virgo"], Venus: ["Taurus", "Libra"], Mars: ["Aries", "Scorpio"],
  Jupiter: ["Sagittarius", "Pisces"], Saturn: ["Capricorn", "Aquarius"], Uranus: ["Aquarius"], Neptune: ["Pisces"], Pluto: ["Scorpio"],
};
const EXALT: Record<string, SignName> = { Sun: "Aries", Moon: "Taurus", Mercury: "Virgo", Venus: "Pisces", Mars: "Capricorn", Jupiter: "Cancer", Saturn: "Libra" };
const opp = (s: SignName) => SIGNS[(SIGNS.indexOf(s) + 6) % 12];

function dignity(key: string, sign: SignName): string {
  const out: string[] = [];
  if (DOMICILE[key]?.includes(sign)) out.push(key === "Uranus" || key === "Neptune" || key === "Pluto" ? "domicile (modern rulership)" : "domicile (own sign)");
  if (EXALT[key] === sign) out.push("exalted");
  if (DOMICILE[key]?.some((d) => opp(d) === sign)) out.push("detriment");
  if (EXALT[key] && opp(EXALT[key]) === sign) out.push("fall");
  return out.length ? out.join(" and ") : "none"; // e.g. Mercury in Virgo is domicile and exalted, Mercury in Pisces is detriment and fall
}
const decanOf = (p: Pt) => (p.deg < 10 ? 1 : p.deg < 20 ? 2 : 3);

function moonPhase(N: Natal): string {
  const s = get(N, "Sun")!, m = get(N, "Moon")!;
  const a = (((m.lon - s.lon) % 360) + 360) % 360;
  // Rudhyar's eight lunation phases, each starting at the aspect: New 0, Crescent 45, First Quarter 90 ... Balsamic 315.
  const names = ["New", "Crescent", "First Quarter", "Gibbous", "Full", "Disseminating", "Last Quarter", "Balsamic"];
  return `${names[Math.floor(a / 45) % 8]} phase (Moon ${a.toFixed(0)}° ahead of the Sun)${m.approx ? ", approximate" : ""}`;
}

export function structuredChart(N: Natal): string[] {
  const L: string[] = [];
  const asc = get(N, "Ascendant");
  const planets = PLANETS.map((k) => get(N, k)!);
  const all = within(N);

  // ---- overview ----
  L.push("CHART OVERVIEW");
  if (asc) {
    const ruler = RULER[asc.sign];
    const r = get(N, ruler.trad)!;
    L.push(`Rising sign: ${fmtPt(asc)}. Houses: ${N.houseSystem === "Placidus" ? "Placidus (the most widely used system); signs on house cusps can be intercepted" : `whole sign, house 1 is the whole of ${asc.sign}`}.`);
    L.push(`Chart ruler: ${ruler.trad}${ruler.modern ? ` (modern: ${ruler.modern})` : ""}, in ${r.sign}, ${ord(r.house!)} house.`);
    const sun = get(N, "Sun")!;
    L.push(`Sect: ${sun.house! >= 7 ? "day chart (Sun above the horizon)" : "night chart (Sun below the horizon)"}.`);
  } else {
    L.push("BIRTH TIME UNKNOWN: rising sign, houses, angles and sect are NOT available and must not be guessed. The Moon is calculated for noon and is approximate (it moves about 13 degrees a day).");
  }
  L.push(`Moon phase at birth: ${moonPhase(N)}.`);
  const count = (f: (s: SignName) => string, names: string[]) =>
    names.map((n) => { const who = planets.filter((p) => f(p.sign) === n).map((p) => p.key); return `${n} ${who.length}${who.length ? ` (${who.join(", ")})` : ""}`; }).join("; ");
  L.push(`Elements: ${count(elemOf, ELEM)}.`, `Modalities: ${count(modeOf, MODE)}.`);

  // ---- planets ----
  L.push("", "PLANETS AND POINTS (sign, degree, house, decan, dignity, ruler of its sign and where that ruler sits)");
  for (const p of N.pts) {
    if (ANG.has(p.key) || p.key === "South Node") continue;
    const ruler = RULER[p.sign];
    const rp = get(N, ruler.trad);
    const disp = p.key === ruler.trad && !POINT.has(p.key) ? "rules its own sign" : `ruler ${ruler.trad} in ${rp?.sign}${rp?.house ? `, ${ord(rp.house)} house` : ""}`;
    const extra = POINT.has(p.key) ? "" : `, ${ord(decanOf(p))} decan, ${elemOf(p.sign)}/${modeOf(p.sign)}, dignity: ${dignity(p.key, p.sign)}`;
    L.push(`${p.key}: ${fmtPt(p)}${p.house ? `, ${ord(p.house)} house` : ""}${p.retro ? ", RETROGRADE" : ""}${p.approx ? ", approximate" : ""}${extra}; ${disp}.`);
  }
  const sn = get(N, "South Node")!;
  L.push(`South Node: ${fmtPt(sn)}${sn.house ? `, ${ord(sn.house)} house` : ""} (always opposite the North Node).`);
  if (asc) {
    for (const k of ["Descendant", "Midheaven"]) { const p = get(N, k)!; L.push(`${k}: ${fmtPt(p)}.`); }
  }

  // ---- houses ----
  if (N.ascSign !== undefined) {
    L.push("", `ALL 12 HOUSES (${N.houseSystem ?? "whole sign"}): cusp sign, ruler and where it sits, occupants`);
    for (let h = 1; h <= 12; h++) {
      const cuspPt = N.cusps ? signOf(N.cusps[h - 1]) : undefined;
      const sign = cuspPt ? cuspPt.sign : SIGNS[(N.ascSign + h - 1) % 12];
      const ruler = RULER[sign];
      const rp = get(N, ruler.trad)!;
      const mp = ruler.modern ? get(N, ruler.modern) : undefined;
      const occ = N.pts.filter((p) => p.house === h && !ANG.has(p.key) && p.key !== "South Node").map((p) => p.key);
      L.push(`House ${h}: ${cuspPt ? `cusp ${cuspPt.deg}°${String(cuspPt.min).padStart(2, "0")}' ` : ""}${sign}. Ruler ${ruler.trad} in ${rp.sign}, ${ord(rp.house!)} house${mp ? `; modern co-ruler ${mp.key} in ${mp.sign}, ${ord(mp.house!)} house` : ""}. Occupants: ${occ.length ? occ.join(", ") : "empty"}.`);
    }
  }

  // ---- aspects by planet ----
  L.push("", "EVERY ASPECT, GROUPED BY PLANET (orbs in degrees; applying means getting closer to exact)");
  const by = new Map<string, string[]>();
  for (const a of [...all].sort((x, y) => x.orb - y.orb)) {
    const t = (o: string) => `${a.aspect} ${o} (orb ${a.orb.toFixed(1)}°${a.exact ? ", exact" : ""}${a.applying === undefined ? "" : a.applying ? ", applying" : ", separating"}${a.approx ? ", approximate" : ""})`;
    (by.get(a.a) ?? by.set(a.a, []).get(a.a)!).push(t(a.b));
    (by.get(a.b) ?? by.set(a.b, []).get(a.b)!).push(t(a.a));
  }
  for (const p of N.pts) {
    if (p.key === "South Node" || p.key === "Descendant") continue;
    const list = by.get(p.key);
    L.push(`${p.key}: ${list ? list.join("; ") : "no major aspects within orb"}.`);
  }
  L.push("(Aspects to the North Node also apply from the opposite point, the South Node. Aspects to the Ascendant also apply to the Descendant.)");

  // ---- conjunctions and clusters ----
  L.push("", "CONJUNCTIONS AND CLUSTERS");
  const conj = all.filter((a) => a.aspect === "conjunction");
  L.push(conj.length ? conj.map((a) => aspText(a)).join("; ") + "." : "No conjunctions within orb.");
  const bySign = new Map<string, string[]>(), byHouse = new Map<number, string[]>();
  for (const p of planets) {
    (bySign.get(p.sign) ?? bySign.set(p.sign, []).get(p.sign)!).push(p.key);
    if (p.house) (byHouse.get(p.house) ?? byHouse.set(p.house, []).get(p.house)!).push(p.key);
  }
  const st = [...bySign].filter(([, v]) => v.length >= 3).map(([s, v]) => `${v.join(", ")} in ${s}`);
  const sh = [...byHouse].filter(([, v]) => v.length >= 3).map(([h, v]) => `${v.join(", ")} in the ${ord(h)} house`);
  if (st.length) L.push(`Stellia by sign: ${st.join("; ")}.`);
  if (sh.length) L.push(`Stellia by house: ${sh.join("; ")}.`);

  // ---- patterns ----
  const A = all.filter((a) => PLANETS.includes(a.a) && PLANETS.includes(a.b));
  const has = (x: string, y: string, name: string) => A.some((a) => a.aspect === name && ((a.a === x && a.b === y) || (a.a === y && a.b === x)));
  const pat: string[] = [];
  for (let i = 0; i < PLANETS.length; i++) for (let j = i + 1; j < PLANETS.length; j++) for (let k = j + 1; k < PLANETS.length; k++) {
    const [x, y, z] = [PLANETS[i], PLANETS[j], PLANETS[k]];
    if (has(x, y, "trine") && has(y, z, "trine") && has(x, z, "trine")) pat.push(`Grand Trine: ${x}, ${y}, ${z}`);
    for (const [a, b, c] of [[x, y, z], [y, x, z], [z, x, y]]) // b and c opposite, a squares both
      if (has(b, c, "opposition") && has(a, b, "square") && has(a, c, "square")) pat.push(`T-Square: ${b} opposite ${c}, both square ${a} (apex ${a})`);
  }
  L.push("", "ASPECT PATTERNS", pat.length ? [...new Set(pat)].join("; ") + "." : "No grand trine or T-square within orb.");

  // ---- receptions ----
  const rec: string[] = [];
  for (let i = 0; i < PLANETS.length; i++) for (let j = i + 1; j < PLANETS.length; j++) {
    const a = get(N, PLANETS[i])!, b = get(N, PLANETS[j])!;
    if (RULER[a.sign].trad === b.key && RULER[b.sign].trad === a.key) rec.push(`${a.key} in ${a.sign} and ${b.key} in ${b.sign}`);
  }
  L.push("MUTUAL RECEPTIONS (each planet sits in the other's sign): " + (rec.length ? rec.join("; ") + "." : "none."));
  void midpoint;
  return L;
}
const POINT = new Set(["North Node", "South Node", "Lilith", "Chiron", "Juno", "Part of Fortune"]);
