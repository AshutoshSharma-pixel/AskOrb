"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import CityInput, { type Geo } from "@/components/CityInput";
import BirthChartWheel from "@/components/BirthChartWheel";
import ReportCTA from "@/components/ReportCTA";
import { GLYPH, HOUSES, ELEMENT_TEXT, MODALITY_TEXT, PHASE_TEXT, DIGNITY_NOTE, nameOf, ord, placementReading, aspectReading } from "@/lib/chartReading";
import { bySign } from "@/lib/zodiac";
import type { ChartResult, PointOut } from "@/lib/birthChartTypes";

export type ToolMode = "chart" | "big3" | "rising" | "moon" | "focus" | "ruler" | "elements" | "retro" | "draconic" | "decans" | "aspects" | "houses";
const NEED_TIME = new Set(["Midheaven", "Vertex", "Part of Fortune"]);
const CHALDEAN = ["Saturn", "Jupiter", "Mars", "Sun", "Venus", "Mercury", "Moon"];
const SIGN_ORDER = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
const decanOf = (lon: number) => { const l = ((lon % 360) + 360) % 360, si = Math.floor(l / 30), d = Math.floor((l % 30) / 10); return { n: d + 1, ruler: CHALDEAN[(si * 3 + d + 2) % 7], sign: SIGN_ORDER[si] }; };
const RETRO_TEXT: Record<string, string> = {
  Mercury: "thinking and speaking in a reflective, review-first way; ideas often arrive late and improve with a second pass",
  Venus: "a private, slow-burning approach to love and values; you tend to reassess what you want before committing",
  Mars: "drive that turns inward first; action may be delayed or indirect, and anger is processed before it is shown",
  Jupiter: "belief and growth that come from within rather than from outside approval",
  Saturn: "an inner, self-made sense of discipline and authority that you build on your own terms",
  Uranus: "change and originality expressed privately; the rebellion is personal before it is public",
  Neptune: "a quiet inner life, imagination and intuition turned toward your own depths",
  Pluto: "transformation worked out internally, often through long private processes",
};
const BIG6 = ["Sun", "Moon", "Ascendant", "Mercury", "Venus", "Mars"];
const MAIN = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"];
const fmt = (p: { deg: number; min: number; sign: string }) => `${p.deg}°${String(p.min).padStart(2, "0")}′ ${p.sign}`;
const joinList = (a: string[]) => (a.length <= 1 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1]);

export default function BirthChartTool({ mode, focus }: { mode: ToolMode; focus?: string }) {
  const needTime = (!!focus && NEED_TIME.has(focus)) || mode === "ruler" || mode === "houses";
  const [aspFilter, setAspFilter] = useState<"all" | "planets" | "harmonious" | "tense" | "tight">("all");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [unknown, setUnknown] = useState(false);
  const [place, setPlace] = useState("");
  const [geo, setGeo] = useState<Geo | null>(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [res, setRes] = useState<ChartResult | null>(null);
  const [nodeMean, setNodeMean] = useState(false);
  const [lilithType, setLilithType] = useState<"mean" | "true">("mean");
  const [system, setSystem] = useState<"placidus" | "whole">("placidus");
  const [copied, setCopied] = useState("");
  const out = useRef<HTMLDivElement>(null);

  async function run(v: { date: string; time: string; unknown: boolean; place: string; geo: Geo | null }, scroll = true) {
    setErr(""); setLoading(true);
    try {
      const r = await fetch("/api/birth-chart", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ date: v.date, time: v.time, unknownTime: v.unknown || !v.time, place: v.place, geo: v.geo }) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Something went wrong");
      setRes(j); setSystem(j.placidusAvailable ? "placidus" : "whole");
      // keep the saved-chart format the rest of the site (Ask, reports) already reads
      fetch("/api/astrology/chart", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ date: v.date, time: v.unknown ? "" : v.time, place: v.place, geo: v.geo }) })
        .then((x) => x.json()).then((x) => { if (x?.birth) localStorage.setItem("orb_birth", JSON.stringify(x.birth)); }).catch(() => {});
      if (scroll) setTimeout(() => out.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
    } catch (e: any) { setErr(e.message); } finally { setLoading(false); }
  }

  // Share links: ?d=1990-05-17&t=14:30&lat=..&lon=..&tz=..&p=City
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const d = q.get("d"), lat = Number(q.get("lat")), lon = Number(q.get("lon")), tz = q.get("tz"), p = q.get("p");
    if (d && tz && p && isFinite(lat) && isFinite(lon)) {
      const t = q.get("t") || "";
      const g = { label: p, lat, lon, timezone: tz };
      setDate(d); setTime(t); setUnknown(!t); setPlace(p); setGeo(g);
      run({ date: d, time: t, unknown: !t, place: p, geo: g }, false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!geo && place.trim().length < 2) { setErr("Please enter your birth city."); return; }
    run({ date, time, unknown, place, geo });
  }

  const shareUrl = useMemo(() => {
    if (!res) return "";
    const q = new URLSearchParams({ d: res.date, lat: String(res.lat), lon: String(res.lon), tz: res.timezone, p: res.place });
    if (res.time) q.set("t", res.time);
    return `${window.location.origin}${window.location.pathname}?${q}`;
  }, [res]);

  async function copy(kind: "link" | "text") {
    if (!res) return;
    const text = kind === "link" ? shareUrl : plainText(res, system);
    try { await navigator.clipboard.writeText(text); setCopied(kind); setTimeout(() => setCopied(""), 2000); } catch {}
  }

  const P = (k: string) => res?.points.find((p) => p.key === k) ?? res?.extras?.find((p) => p.key === k);
  const hOf = (p?: PointOut) => (p ? (system === "placidus" ? p.housePlacidus : p.houseWhole) : undefined);
  const u = res?.uncertainty;
  const big = ["Sun", "Moon", "Ascendant"];

  return (
    <div>
      <form onSubmit={submit} className="glass no-print grid gap-5 p-6 sm:grid-cols-2 sm:p-7" aria-label="Birth details">
        <label className="block"><span className="eyebrow">Birth date</span>
          <input required type="date" min="1900-01-01" max="2100-12-31" className="field mt-2" value={date} onChange={(e) => setDate(e.target.value)} /></label>
        <div className="block">
          <label htmlFor="bt-time" className="eyebrow">Birth time</label>
          <input id="bt-time" type="time" className="field mt-2" value={time} disabled={unknown && !needTime} onChange={(e) => setTime(e.target.value)} required={!unknown || needTime} />
          {!needTime && <label className="mt-2 flex cursor-pointer items-center gap-2 text-sm text-[var(--muted)]">
            <input type="checkbox" checked={unknown} onChange={(e) => setUnknown(e.target.checked)} /> I don&apos;t know my birth time
          </label>}
        </div>
        <label className="block sm:col-span-2"><span className="eyebrow">Birth city</span>
          <div className="mt-2"><CityInput value={place} onChange={setPlace} onGeo={setGeo} placeholder="Start typing, then pick your city" /></div></label>
        <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
          <button className="btn btn-primary" disabled={loading}>{loading ? "Reading the sky..." : mode === "chart" ? "Calculate my birth chart" : mode === "big3" ? "Find my Big 3" : mode === "rising" ? "Find my rising sign" : mode === "moon" ? "Find my Moon sign" : mode === "ruler" ? "Find my chart ruler" : mode === "elements" ? "Show my element balance" : mode === "retro" ? "Show my retrograde planets" : mode === "draconic" ? "Calculate my draconic chart" : mode === "decans" ? "Find my decans" : mode === "aspects" ? "Find my aspects" : mode === "houses" ? "Show my houses" : `Find my ${focus === "North Node" ? "North Node" : focus === "Lilith" ? "Black Moon Lilith" : focus}`}</button>
          <span className="text-xs text-[var(--muted)]">Free. No sign-up. Your details are used to calculate and are not saved to our database.</span>
        </div>
        {err && <p role="alert" className="sm:col-span-2 text-sm text-[#ff9aa8]">{err}</p>}
      </form>

      <div ref={out} className="scroll-mt-28" aria-live="polite">
        {res && (
          <div className="mt-10 space-y-12">
            <header>
              <div className="eyebrow">Your chart</div>
              <h2 className="font-display mt-2 text-2xl sm:text-3xl">{res.date}{res.time ? ` at ${res.time}` : ""}, {res.place}</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">
                Time zone used: {res.timezone} (UTC{res.utcOffset} on that date, including daylight saving where it applied). Tropical zodiac, {res.hasTime ? (system === "placidus" ? "Placidus" : "Whole Sign") + " houses" : "no houses (birth time not given)"}.
              </p>
            </header>

            {mode === "ruler" && (() => {
              const cr = res.insights.chartRuler, asc = P("Ascendant");
              if (!cr || !asc) return <section className="glass p-6"><p className="text-sm">The chart ruler depends on your Rising sign, which needs an exact birth time and place. Add your birth time above and calculate again.</p></section>;
              const rp = P(cr.planet);
              const rows: [string, PointOut | undefined][] = [["Rising sign", asc], ["Sun sign", P("Sun")], ["Moon sign", P("Moon")]];
              return (
                <section className="space-y-4" aria-label="Chart ruler">
                  <div className="glass p-6">
                    <div className="eyebrow">Your chart ruler</div>
                    <div className="font-display mt-2 text-4xl"><span aria-hidden>{GLYPH[cr.planet]}</span> {cr.planet} in {cr.sign}{cr.house ? `, ${ord(cr.house)} house` : ""}</div>
                    <p className="mt-3 text-sm leading-relaxed">Your Rising sign is {asc.sign}, ruled by {cr.planet}{cr.modern ? ` (modern: ${cr.modern})` : ""}. {rp ? placementReading(cr.planet, rp.sign, hOf(rp)) : ""} Where the ruler sits shows where your chart directs its energy, and its condition colours how easily your Rising sign style works for you.</p>
                  </div>
                  <div className="glass p-6">
                    <h3 className="font-display text-xl">Rulers of your big three</h3>
                    <ul className="mt-3 space-y-2 text-sm">{rows.map(([l, p]) => p && <li key={l}>{l} {p.sign}: ruled by {bySign(p.sign).ruler}{(() => { const rr = P(bySign(p.sign).ruler.split(" ")[0]); return rr ? `, which is in ${rr.sign}${hOf(rr) ? `, ${ord(hOf(rr)!)} house` : ""}` : ""; })()}.</li>)}</ul>
                  </div>
                </section>
              );
            })()}

            {mode === "elements" && (() => {
              const el = res.insights.elements, mo = res.insights.modalities;
              const EL = ["Fire", "Earth", "Air", "Water"] as const, MD = ["Cardinal", "Fixed", "Mutable"] as const;
              const topE = EL.reduce((a, b) => (el[b].length > el[a].length ? b : a)), topM = MD.reduce((a, b) => (mo[b].length > mo[a].length ? b : a));
              const lack = EL.filter((e) => el[e].length === 0);
              return (
                <section className="space-y-4" aria-label="Element balance">
                  <div className="glass p-6">
                    <div className="eyebrow">Dominant element</div>
                    <div className="font-display mt-2 text-4xl">{topE}</div>
                    <p className="mt-2 text-sm leading-relaxed">{ELEMENT_TEXT[topE]}.{lack.length ? ` Missing: ${joinList(lack)}. A missing element is not a flaw, but it is often where you look to others or work hardest to develop.` : ""}</p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-4">{EL.map((e) => <div key={e} className="glass p-4"><div className="eyebrow">{e}</div><div className="font-display mt-1 text-3xl">{el[e].length}</div><div className="mt-1 text-xs text-[var(--muted)]">{el[e].join(", ") || "none"}</div></div>)}</div>
                  <div className="glass p-6">
                    <div className="eyebrow">Dominant modality</div>
                    <div className="font-display mt-2 text-3xl">{topM}</div>
                    <p className="mt-2 text-sm leading-relaxed">{MODALITY_TEXT[topM]}.</p>
                    <div className="mt-4 grid gap-3 sm:grid-cols-3">{MD.map((m) => <div key={m} className="rounded-xl border border-white/10 p-3"><div className="eyebrow">{m}</div><div className="font-display mt-1 text-2xl">{mo[m].length}</div><div className="mt-1 text-xs text-[var(--muted)]">{mo[m].join(", ") || "none"}</div></div>)}</div>
                  </div>
                  <p className="text-xs text-[var(--muted)]">Counted from the ten planets Sun to Pluto by sign. Angles and points are not counted.</p>
                </section>
              );
            })()}

            {mode === "retro" && (() => {
              const retro = res.insights.retrogrades;
              return (
                <section className="space-y-4" aria-label="Retrograde planets">
                  <div className="glass p-6">
                    <div className="eyebrow">Retrograde at birth</div>
                    <div className="font-display mt-2 text-3xl">{retro.length ? `${retro.length} planet${retro.length > 1 ? "s" : ""}: ${joinList(retro)}` : "No retrograde planets"}</div>
                    <p className="mt-2 text-sm leading-relaxed">{retro.length === 0 ? "All ten planets were moving forward (direct) at your birth. That is uncommon, since at any moment several planets are usually retrograde." : "A retrograde planet appears to move backward from Earth. Astrologers read these planets as working more inward, slowly or in their own way."}</p>
                  </div>
                  {retro.map((k) => { const p = P(k); return p && (
                    <article key={k} className="glass p-5"><h4 className="font-display text-xl"><span className="mr-2 text-[var(--gold)]" aria-hidden>{GLYPH[k]}</span>{k} retrograde in {p.sign}{hOf(p) ? `, ${ord(hOf(p)!)} house` : ""}</h4>
                      <p className="mt-2 text-sm leading-relaxed">{RETRO_TEXT[k] ? `${k} retrograde suggests ${RETRO_TEXT[k]}.` : ""} {placementReading(k, p.sign, hOf(p))}</p></article>); })}
                  <div className="glass p-5"><h3 className="font-display text-lg">All planets</h3>
                    <ul className="mt-3 grid gap-1.5 text-sm sm:grid-cols-2">{MAIN.filter((k) => k !== "Sun" && k !== "Moon").map((k) => { const p = P(k); return p && <li key={k}><span className="mr-1 text-[var(--gold)]" aria-hidden>{GLYPH[k]}</span>{k} in {p.sign}: <span className={p.retro ? "text-[#e6c77a]" : "text-[var(--muted)]"}>{p.retro ? "retrograde ℞" : "direct"}</span></li>; })}</ul>
                    <p className="mt-3 text-xs text-[var(--muted)]">The Sun and Moon are never retrograde.</p></div>
                </section>
              );
            })()}

            {mode === "draconic" && (() => {
              const nn = P("North Node");
              if (!nn) return <section className="glass p-6"><p className="text-sm">The ephemeris could not provide the North Node for this date. Please try again.</p></section>;
              const dr = (lon: number) => { const l = (((lon - nn.lon) % 360) + 360) % 360, si = Math.floor(l / 30), w = l - si * 30; return { sign: SIGN_ORDER[si], deg: Math.floor(w), min: Math.floor((w % 1) * 60) }; };
              const keys = [...MAIN, "Chiron", "Ascendant", "Midheaven"].filter((k) => P(k));
              return (
                <section className="space-y-4" aria-label="Draconic chart">
                  <div className="glass p-6">
                    <div className="eyebrow">Draconic chart</div>
                    <p className="mt-2 text-sm leading-relaxed">A draconic chart moves your North Node to 0° Aries and shifts every planet by the same amount. Astrologers who use it read it as a chart of the soul or deeper purpose. Your North Node is at {fmt(nn)}, so every placement below is moved back by {nn.sign === "Aries" && nn.deg === 0 ? "0" : `${nn.lon.toFixed(1)}`}°.</p>
                  </div>
                  <div className="overflow-x-auto"><table className="w-full min-w-[460px] text-sm"><thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Body</th><th className="pr-3 font-normal">Draconic</th><th className="font-normal">Tropical (normal chart)</th></tr></thead>
                    <tbody>{keys.map((k) => { const p = P(k)!, d = dr(p.lon); return <tr key={k} className="border-t border-white/10"><td className="py-2 pr-3"><span className="mr-1 text-[var(--gold)]" aria-hidden>{GLYPH[k]}</span>{nameOf(k)}</td><td className="pr-3">{d.deg}°{String(d.min).padStart(2, "0")}′ {d.sign}</td><td className="text-[var(--muted)]">{fmt(p)}</td></tr>; })}</tbody></table></div>
                  <p className="text-xs text-[var(--muted)]">Uses the True North Node. The draconic zodiac is a niche, modern technique, so treat it as an extra lens rather than a replacement for your birth chart.{!res.hasTime ? " Ascendant and Midheaven need a birth time." : ""}</p>
                </section>
              );
            })()}

            {mode === "decans" && (() => {
              const keys = [...MAIN, "North Node", "Chiron", "Ascendant", "Midheaven"].filter((k) => P(k));
              const sun = P("Sun")!, sd = decanOf(sun.lon);
              return (
                <section className="space-y-4" aria-label="Decans">
                  <div className="glass p-6">
                    <div className="eyebrow">Your Sun decan</div>
                    <div className="font-display mt-2 text-3xl">{sun.sign}, decan {sd.n}</div>
                    <p className="mt-2 text-sm leading-relaxed">Your Sun is at {fmt(sun)}, in the {sd.n === 1 ? "first" : sd.n === 2 ? "second" : "third"} decan of {sun.sign} ({sd.n === 1 ? "0 to 9°" : sd.n === 2 ? "10 to 19°" : "20 to 29°"}). In the Chaldean system this ten-degree slice is ruled by {sd.ruler}, which adds a {sd.ruler} flavour to your {sun.sign}.</p>
                  </div>
                  <div className="overflow-x-auto"><table className="w-full min-w-[460px] text-sm"><thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Body</th><th className="pr-3 font-normal">Position</th><th className="pr-3 font-normal">Decan</th><th className="font-normal">Decan ruler</th></tr></thead>
                    <tbody>{keys.map((k) => { const p = P(k)!, d = decanOf(p.lon); return <tr key={k} className="border-t border-white/10"><td className="py-2 pr-3"><span className="mr-1 text-[var(--gold)]" aria-hidden>{GLYPH[k]}</span>{nameOf(k)}</td><td className="pr-3">{fmt(p)}</td><td className="pr-3">{d.n}</td><td>{d.ruler}</td></tr>; })}</tbody></table></div>
                  <p className="text-xs text-[var(--muted)]">Chaldean decans: each sign is split into three 10° parts, ruled in order by the seven traditional planets starting with Mars at 0° Aries. Without a birth time the Moon is shown at its noon position.</p>
                </section>
              );
            })()}


            {mode === "aspects" && (() => {
              const SYM: Record<string, string> = { conjunction: "☌", sextile: "⚹", square: "□", trine: "△", opposition: "☍" };
              const COL: Record<string, string> = { conjunction: "#e6c77a", sextile: "#7fd6ff", square: "#ff8a8a", trine: "#8cf0a0", opposition: "#ff8a8a" };
              const bodyKeys = [...MAIN, "North Node", "Chiron", ...(res.hasTime ? ["Ascendant", "Midheaven"] : [])].filter((k) => P(k));
              const all = res.aspects.filter((a) => !a.approx && bodyKeys.includes(a.a) && bodyKeys.includes(a.b));
              const find = (x: string, y: string) => all.find((a) => (a.a === x && a.b === y) || (a.a === y && a.b === x));
              const list = all.filter((a) => aspFilter === "all" ? true : aspFilter === "planets" ? MAIN.includes(a.a) && MAIN.includes(a.b) : aspFilter === "harmonious" ? a.tone === "harmonious" : aspFilter === "tense" ? a.tone === "tense" : a.orb <= 1.5);
              const count = (n: string) => all.filter((a) => a.aspect === n).length;
              const tight = all[0];
              const chips: [typeof aspFilter, string][] = [["all", "All"], ["planets", "Planets only"], ["tight", "Tight (1.5° or less)"], ["harmonious", "Harmonious"], ["tense", "Tense"]];
              return (
                <section className="space-y-5" aria-label="Aspects">
                  <div className="glass p-6">
                    <div className="eyebrow">Your aspects</div>
                    <div className="font-display mt-2 text-3xl">{all.length} aspects found</div>
                    <p className="mt-2 text-sm leading-relaxed">{(["conjunction", "sextile", "square", "trine", "opposition"] as const).map((n) => `${count(n)} ${n}${count(n) === 1 ? "" : "s"}`).join(", ")}.{tight ? ` The tightest is ${nameOf(tight.a)} ${tight.aspect} ${nameOf(tight.b)} at ${tight.orb.toFixed(2)}°, which is usually the aspect you feel most.` : ""} {res.insights.patterns.length ? `Patterns: ${res.insights.patterns.join("; ")}.` : ""}</p>
                  </div>
                  <div className="overflow-x-auto"><table className="mx-auto text-center text-sm" aria-label="Aspect grid">
                    <thead><tr><th className="p-1" />{bodyKeys.slice(0, -1).map((k) => <th key={k} className="p-1 font-normal text-[var(--gold)]" title={nameOf(k)}><span aria-hidden>{GLYPH[k]}</span><span className="sr-only">{nameOf(k)}</span></th>)}</tr></thead>
                    <tbody>{bodyKeys.slice(1).map((r, ri) => (
                      <tr key={r}><th className="p-1 pr-2 text-right font-normal text-[var(--gold)]" title={nameOf(r)}><span aria-hidden>{GLYPH[r]}</span><span className="sr-only">{nameOf(r)}</span></th>
                        {bodyKeys.slice(0, -1).map((c, ci) => {
                          if (ci > ri) return <td key={c} className="p-1" />;
                          const a = find(r, c);
                          return <td key={c} className="h-8 w-8 border border-white/10 p-0" title={a ? `${nameOf(r)} ${a.aspect} ${nameOf(c)}, orb ${a.orb.toFixed(1)}°` : `${nameOf(r)} and ${nameOf(c)}: no aspect`}>{a ? <span style={{ color: COL[a.aspect] }}>{SYM[a.aspect]}</span> : ""}</td>;
                        })}</tr>))}</tbody></table></div>
                  <p className="text-center text-xs text-[var(--muted)]">☌ conjunction · ⚹ sextile · □ square · △ trine · ☍ opposition. Hover a cell for the orb.</p>
                  <div className="no-print flex flex-wrap gap-2" role="group" aria-label="Filter aspects">{chips.map(([k, l]) => <button key={k} type="button" aria-pressed={aspFilter === k} onClick={() => setAspFilter(k)} className={`rounded-full border border-white/15 px-3.5 py-1.5 text-sm ${aspFilter === k ? "bg-white/15" : ""}`}>{l}</button>)}</div>
                  <div className="overflow-x-auto"><table className="w-full min-w-[480px] text-sm"><thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Aspect</th><th className="pr-3 font-normal">Orb</th><th className="pr-3 font-normal">Motion</th><th className="font-normal">Type</th></tr></thead>
                    <tbody>{list.map((a, i) => <tr key={i} className="border-t border-white/10"><td className="py-2 pr-3"><span style={{ color: COL[a.aspect] }} aria-hidden>{SYM[a.aspect]}</span> {nameOf(a.a)} {a.aspect} {nameOf(a.b)}</td><td className="pr-3">{a.orb.toFixed(2)}°</td><td className="pr-3 text-[var(--muted)]">{a.applying === true ? "applying" : a.applying === false ? "separating" : "-"}</td><td className="text-[var(--muted)]">{a.tone}</td></tr>)}
                      {!list.length && <tr><td colSpan={4} className="py-3 text-[var(--muted)]">No aspects match this filter.</td></tr>}</tbody></table></div>
                  <div className="space-y-3"><h3 className="font-display text-xl">The tightest aspects, in plain language</h3>
                    {all.filter((a) => MAIN.includes(a.a) && MAIN.includes(a.b)).slice(0, 8).map((a, i) => <article key={i} className="glass p-4"><h4 className="font-display text-lg">{nameOf(a.a)} {a.aspect} {nameOf(a.b)} <span className="text-sm text-[var(--muted)]">({a.orb.toFixed(1)}°)</span></h4><p className="mt-1 text-sm leading-relaxed">{aspectReading(a.a, a.b, a.aspect, a.orb)}</p></article>)}</div>
                  <p className="text-xs text-[var(--muted)]">Major aspects only (conjunction, sextile, square, trine, opposition) between the planets, North Node, Chiron and, with a birth time, the Ascendant and Midheaven. Orbs are the exact distance from the perfect angle. Without a birth time the Moon is taken at noon.</p>
                </section>
              );
            })()}

            {mode === "houses" && (() => {
              if (!res.houses) return <section className="glass p-6"><p className="text-sm">Houses need an exact birth time and place. Add your birth time above and calculate again.</p></section>;
              const hs = system === "placidus" && res.houses.placidus ? res.houses.placidus : res.houses.whole;
              const occ = hs.flatMap((h) => h.occupants.map((k) => [k, h.n] as const));
              const nIn = (ns: number[]) => occ.filter(([k, n]) => MAIN.includes(k) && ns.includes(n)).length;
              const above = nIn([7, 8, 9, 10, 11, 12]), east = nIn([10, 11, 12, 1, 2, 3]);
              const ang = nIn([1, 4, 7, 10]), suc = nIn([2, 5, 8, 11]), cad = nIn([3, 6, 9, 12]);
              const top = [...hs].sort((a, b) => b.occupants.length - a.occupants.length)[0];
              const empty = hs.filter((h) => !h.occupants.length).length;
              return (
                <section className="space-y-5" aria-label="Houses">
                  <div className="no-print flex flex-wrap items-center gap-3">
                    <h3 className="font-display text-2xl">Your twelve houses</h3>
                    <div role="group" aria-label="House system" className="ml-auto inline-flex overflow-hidden rounded-full border border-white/15 text-sm">
                      <button type="button" aria-pressed={system === "placidus"} disabled={!res.placidusAvailable} onClick={() => setSystem("placidus")} className={`px-4 py-1.5 ${system === "placidus" ? "bg-white/15" : ""} disabled:opacity-40`}>Placidus</button>
                      <button type="button" aria-pressed={system === "whole"} onClick={() => setSystem("whole")} className={`px-4 py-1.5 ${system === "whole" ? "bg-white/15" : ""}`}>Whole Sign</button>
                    </div>
                  </div>
                  <BirthChartWheel chart={res} system={system} />
                  <div className="glass p-6">
                    <div className="eyebrow">Where your planets gather</div>
                    <p className="mt-2 text-sm leading-relaxed">
                      {top && top.occupants.length >= 2 ? `The ${ord(top.n)} house is your busiest (${joinList(top.occupants.map(nameOf))}), so ${HOUSES[top.n - 1].topics} get a lot of your attention. ` : "No house holds more than one planet, so your energy is spread evenly. "}
                      {above > 5 ? `${above} of your ten planets are above the horizon, a more outward, public orientation.` : above < 5 ? `${10 - above} of your ten planets are below the horizon, a more private, inward orientation.` : "Your planets are split evenly above and below the horizon."} {east > 5 ? `${east} planets in the eastern half point to self-direction and initiative.` : east < 5 ? `${10 - east} planets in the western half point to learning through other people and circumstances.` : ""} By house type: {ang} angular (action), {suc} succedent (building), {cad} cadent (adapting). {empty > 0 ? `${empty} houses are empty, which is normal: an empty house is read through its ruler.` : ""}
                    </p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {hs.map((h) => {
                      const rp = P(h.ruler.split(" ")[0]), rh = hOf(rp);
                      return (
                        <div key={h.n} className="glass p-4 text-sm">
                          <div className="font-display text-lg">{ord(h.n)} house <span className="text-[var(--muted)]">· {HOUSES[h.n - 1].theme}</span></div>
                          <div className="mt-1">Cusp {fmt(h)}. Ruler: {h.ruler}{rp ? `, in ${rp.sign}${rh ? ` in the ${ord(rh)} house` : ""}` : ""}.</div>
                          <div className="mt-1 text-[var(--muted)]">{h.occupants.length ? `Contains ${joinList(h.occupants.map(nameOf))}.` : "Empty."} Topics: {HOUSES[h.n - 1].topics}.</div>
                          {rp && rh && <div className="mt-1 text-xs text-[var(--muted)]">{rh === h.n ? "The ruler sits in its own house, which focuses this area." : `Your ${ord(h.n)} house themes are linked to your ${ord(rh)} house through the ruler.`}</div>}
                        </div>);
                    })}
                  </div>
                  <p className="text-xs text-[var(--muted)]">Placidus is the most common Western house system. Whole Sign gives each sign a house. If your two systems disagree, read the one your astrologer uses. Counts use the ten planets Sun to Pluto.</p>
                </section>
              );
            })()}

            {mode === "focus" && focus ? (() => {
              const lk = focus === "Lilith" && lilithType === "true" ? "True Lilith" : focus === "North Node" && nodeMean ? "Mean North Node" : focus;
              const fp = P(lk);
              if (!fp) return <section className="glass p-6"><p className="text-sm">The {focus} needs an exact birth time and place. Add your birth time above and calculate again.</p></section>;
              const z = bySign(fp.sign), h = hOf(fp), change = u?.planets?.[focus];
              return (
                <section aria-label={`${focus} sign`} className="glass p-6">
                  {focus === "Lilith" && <div className="no-print mb-3 inline-flex overflow-hidden rounded-full border border-[var(--line)] text-sm" role="group" aria-label="Lilith type"><button type="button" aria-pressed={lilithType === "mean"} onClick={() => setLilithType("mean")} className={`px-4 py-1.5 ${lilithType === "mean" ? "bg-white/15" : ""}`}>Mean Lilith</button><button type="button" aria-pressed={lilithType === "true"} onClick={() => setLilithType("true")} className={`px-4 py-1.5 ${lilithType === "true" ? "bg-white/15" : ""}`}>True Lilith</button></div>}
                  {focus === "North Node" && <div className="no-print mb-3 inline-flex overflow-hidden rounded-full border border-[var(--line)] text-sm" role="group" aria-label="Node type"><button type="button" aria-pressed={!nodeMean} onClick={() => setNodeMean(false)} className={`px-4 py-1.5 ${!nodeMean ? "bg-white/15" : ""}`}>True Node</button><button type="button" aria-pressed={nodeMean} onClick={() => setNodeMean(true)} className={`px-4 py-1.5 ${nodeMean ? "bg-white/15" : ""}`}>Mean Node</button></div>}
                  <div className="eyebrow">{nameOf(lk)} sign</div>
                  <div className="font-display mt-2 text-4xl"><span aria-hidden>{z.glyph}</span> {fp.sign}</div>
                  <div className="text-sm text-[var(--muted)]">{fmt(fp)}{fp.retro ? " · retrograde ℞" : ""}{h ? ` · ${ord(h)} house` : ""}</div>
                  <p className="mt-4 leading-relaxed">{placementReading(focus, fp.sign, h)}</p>
                  {focus === "Vertex" && (() => {
                    const as = P("Ascendant");
                    const n = (x: number) => ((x % 360) + 360) % 360, d = (a: number, b: number) => Math.abs(((a - b + 540) % 360) - 180);
                    const av = n(fp.lon + 180), avS = SIGN_ORDER[Math.floor(av / 30)];
                    const near = [...MAIN, "North Node", "Chiron"].map((k) => { const q = P(k); return q ? { k, o: d(q.lon, fp.lon), opp: d(q.lon, av) } : null; })
                      .filter((x): x is { k: string; o: number; opp: number } => !!x && (x.o <= 3 || x.opp <= 3));
                    return (
                      <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
                        <div><dt className="text-[var(--muted)]">Anti-Vertex (opposite point)</dt><dd>{fp.deg}°{String(fp.min).padStart(2, "0")}′ {avS}</dd></div>
                        {as && <div><dt className="text-[var(--muted)]">Distance from your Descendant</dt><dd>{d(fp.lon, as.lon + 180).toFixed(1)}°</dd></div>}
                        <div><dt className="text-[var(--muted)]">Whole Sign house</dt><dd>{fp.houseWhole ? `${ord(fp.houseWhole)} house` : "Needs a birth time"}</dd></div>
                        <div><dt className="text-[var(--muted)]">Planets within 3° of the Vertex axis</dt><dd>{near.length ? near.map((x) => `${nameOf(x.k)} ${x.o <= 3 ? `on the Vertex (${x.o.toFixed(1)}°)` : `on the Anti-Vertex (${x.opp.toFixed(1)}°)`}`).join(", ") : "None"}</dd></div>
                        <div className="sm:col-span-2 text-xs text-[var(--muted)]">For synastry, note this degree and compare it with a partner&apos;s Sun, Moon, Venus, Mars and Ascendant. A contact within about 3° is the classic Vertex link.</div>
                      </dl>
                    );
                  })()}
                  {focus === "Part of Fortune" && (() => {
                    const as = P("Ascendant"), su = P("Sun"), mo = P("Moon");
                    if (!as || !su || !mo) return null;
                    const n = (x: number) => ((x % 360) + 360) % 360;
                    const day = n(su.lon - as.lon) > 180;
                    const spirit = n(day ? as.lon + su.lon - mo.lon : as.lon + mo.lon - su.lon);
                    const ss = SIGN_ORDER[Math.floor(spirit / 30)], sd = Math.floor(spirit % 30), sm = Math.floor(((spirit % 30) - sd) * 60);
                    const wsOf = (lon: number) => ((Math.floor(lon / 30) - Math.floor(as.lon / 30) + 12) % 12) + 1;
                    const RUL: Record<string, string> = { Aries: "Mars", Taurus: "Venus", Gemini: "Mercury", Cancer: "Moon", Leo: "Sun", Virgo: "Mercury", Libra: "Venus", Scorpio: "Mars", Sagittarius: "Jupiter", Capricorn: "Saturn", Aquarius: "Saturn", Pisces: "Jupiter" };
                    const rp = P(RUL[fp.sign]);
                    const PH = ["New Moon", "Crescent", "First Quarter", "Gibbous", "Full Moon", "Disseminating", "Last Quarter", "Balsamic"];
                    const ph = PH[Math.floor(n(mo.lon - su.lon + 22.5) / 45) % 8];
                    const edge = Math.min(Math.abs(((su.lon - as.lon + 540) % 360) - 180), Math.abs(((su.lon - as.lon + 360) % 360) - 180));
                    return (
                      <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
                        <div><dt className="text-[var(--muted)]">Day or night chart</dt><dd>{day ? "Day chart (Sun above the horizon): Ascendant + Moon − Sun" : "Night chart (Sun below the horizon): Ascendant + Sun − Moon"}</dd></div>
                        <div><dt className="text-[var(--muted)]">Whole Sign house</dt><dd>{ord(wsOf(fp.lon))} house</dd></div>
                        <div><dt className="text-[var(--muted)]">Ruler (Lord of Fortune)</dt><dd>{RUL[fp.sign]}{rp ? ` in ${rp.sign}, ${ord(wsOf(rp.lon))} house (Whole Sign)` : ""}</dd></div>
                        <div><dt className="text-[var(--muted)]">Lot of Spirit</dt><dd>{sd}°{String(sm).padStart(2, "0")}′ {ss}, {ord(wsOf(spirit))} house</dd></div>
                        <div className="sm:col-span-2"><dt className="text-[var(--muted)]">Lunar phase at birth</dt><dd>{ph}. Fortune sits the same distance from your Ascendant as your Moon is from your Sun (counted forward by day, backward by night), so the phase sets its house.</dd></div>
                        {edge < 1 && <div className="sm:col-span-2 text-xs text-[#e6c77a]">Your Sun was within 1° of the horizon, so a few minutes of birth-time error could flip the chart between day and night and move Fortune to a different sign. Check your birth record.</div>}
                      </dl>
                    );
                  })()}
                  {focus === "Midheaven" && (() => {
                    const si = SIGN_ORDER.indexOf(fp.sign), ic = SIGN_ORDER[(si + 6) % 12];
                    const RUL: Record<string, string> = { Aries: "Mars", Taurus: "Venus", Gemini: "Mercury", Cancer: "Moon", Leo: "Sun", Virgo: "Mercury", Libra: "Venus", Scorpio: "Mars (modern: Pluto)", Sagittarius: "Jupiter", Capricorn: "Saturn", Aquarius: "Saturn (modern: Uranus)", Pisces: "Jupiter (modern: Neptune)" };
                    const rk = RUL[fp.sign].split(" ")[0], rp = P(rk);
                    const near = [...MAIN, "North Node", "Chiron"].map((k) => { const q = P(k); return q ? { k, d: Math.abs(((q.lon - fp.lon + 540) % 360) - 180) } : null; }).filter((x): x is { k: string; d: number } => !!x && x.d <= 5).sort((a, b) => a.d - b.d);
                    const edge = Math.min(fp.lon % 30, 30 - (fp.lon % 30));
                    return (
                      <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
                        <div><dt className="text-[var(--muted)]">IC (opposite point)</dt><dd>{fp.deg}°{String(fp.min).padStart(2, "0")}′ {ic}</dd></div>
                        <div><dt className="text-[var(--muted)]">MC ruler</dt><dd>{RUL[fp.sign]}{rp ? ` in ${rp.sign}${hOf(rp) ? `, ${ord(hOf(rp)!)} house` : ""}` : ""}</dd></div>
                        <div><dt className="text-[var(--muted)]">Whole Sign house of the MC</dt><dd>{fp.houseWhole ? `${ord(fp.houseWhole)} house` : "Needs a birth time"}</dd></div>
                        <div><dt className="text-[var(--muted)]">Planets within 5° of the MC</dt><dd>{near.length ? near.map((x) => `${nameOf(x.k)} (${x.d.toFixed(1)}°)`).join(", ") : "None"}</dd></div>
                        {edge < 2 && <div className="sm:col-span-2 text-xs text-[#e6c77a]">Your MC is within 2° of a sign border. About 8 minutes of birth-time error could change its sign, so check your birth record.</div>}
                      </dl>
                    );
                  })()}
                  <Link href={`/astrology/${z.slug}`} className="mt-3 inline-block text-sm text-[var(--gold)] underline-offset-4 hover:underline">{fp.sign} in depth</Link>
                  {lk === "Mean North Node" && <p className="mt-3 text-xs text-[var(--muted)]">Mean Node is the smoothed average position. It differs from the True Node by about one degree on average and sits in a different sign for roughly 3 births in 100.</p>}
                  {lk === "True Lilith" && <p className="mt-3 text-xs text-[var(--muted)]">True Lilith is the osculating lunar apogee. It swings around the mean position and can differ from it by up to about 30 degrees, so it needs your exact birth time to be reliable.</p>}
                  {change && lk === focus && <p className="mt-4 text-xs text-[#e6c77a]">{nameOf(focus)} changed sign on this date ({change.signs[0]} to {change.signs[1]} around {change.at} local time). Without a birth time we show the noon position, so confirm with an exact time.</p>}
                  <div className="no-print mt-5 flex flex-wrap gap-3"><Link href={`/birth-chart?${shareUrl.split("?")[1]}`} className="btn btn-primary !py-2.5 text-sm">See my full birth chart</Link><Link href={`/big-3?${shareUrl.split("?")[1]}`} className="btn !py-2.5 text-sm">My Big 3</Link></div>
                </section>
              );
            })() : (["ruler", "elements", "retro", "draconic", "decans", "aspects", "houses"] as string[]).includes(mode) ? null : <section aria-label="Big 3">
              <div className="grid gap-4 sm:grid-cols-3">
                {big.map((k) => {
                  const p = P(k);
                  if (!p) return (
                    <div key={k} className="glass p-5">
                      <div className="eyebrow">Rising sign</div>
                      <p className="mt-2 text-sm text-[var(--muted)]">Needs your birth time. See the table below for the possible signs on your birth date.</p>
                    </div>
                  );
                  const z = bySign(p.sign);
                  const label = k === "Ascendant" ? "Rising sign" : k === "Sun" ? "Sun sign" : "Moon sign";
                  return (
                    <div key={k} className="glass p-5">
                      <div className="eyebrow">{label}</div>
                      <div className="font-display mt-2 text-3xl"><span aria-hidden>{z.glyph}</span> {p.sign}</div>
                      <div className="text-sm text-[var(--muted)]">{fmt(p)}</div>
                      <p className="mt-3 text-sm leading-relaxed">{k === "Sun" ? z.sun : k === "Moon" ? z.moon : z.rising}</p>
                      <Link href={`/astrology/${z.slug}`} className="mt-3 inline-block text-sm text-[var(--gold)] underline-offset-4 hover:underline">{p.sign} in depth</Link>
                      {k === "Sun" && u?.sun && <p className="mt-3 text-xs text-[#e6c77a]">Your Sun changed sign on this date ({u.sun.signs[0]} to {u.sun.signs[1]} around {u.sun.at} local time). Your birth time decides which one is yours.</p>}
                      {k === "Moon" && u?.moon && <p className="mt-3 text-xs text-[#e6c77a]">Your Moon changed sign on this date ({u.moon.signs[0]} to {u.moon.signs[1]} around {u.moon.at} local time). Without a birth time we show the noon position, so confirm with an exact time.</p>}
                      {k === "Moon" && u?.moonNearEdge && <p className="mt-3 text-xs text-[#e6c77a]">Your Moon is within an hour of a sign change. Check your birth time on your certificate.</p>}
                      {k === "Ascendant" && u?.risingWindow && <p className="mt-3 text-xs text-[var(--muted)]">Your Rising sign stays {u.risingWindow.sign} from about {u.risingWindow.before} minutes before to {u.risingWindow.after} minutes after your birth time.</p>}
                    </div>
                  );
                })}
              </div>
              {u?.risingTable && (
                <div className="glass mt-4 p-5">
                  <h3 className="font-display text-xl">Which rising sign could you have?</h3>
                  <p className="mt-1 text-sm text-[var(--muted)]">Without a birth time the Rising sign cannot be known, but it depends only on the time of day. Find the time range you were born in (local time, {res.place}).</p>
                  <table className="mt-3 w-full text-sm"><thead><tr className="text-left text-[var(--muted)]"><th className="py-1 pr-3 font-normal">Rising sign</th><th className="py-1 font-normal">Born between</th></tr></thead>
                    <tbody>{u.risingTable.map((r, i) => <tr key={i} className="border-t border-white/10"><td className="py-1.5 pr-3">{r.sign}</td><td className="py-1.5">{r.from} to {r.to}</td></tr>)}</tbody></table>
                </div>
              )}
              {mode === "big3" || mode === "rising" || mode === "moon" ? (
                <div className="glass mt-4 p-5">
                  <h3 className="font-display text-xl">Your Big 6</h3>
                  <p className="mt-1 text-sm text-[var(--muted)]">Add Mercury (how you think), Venus (how you love) and Mars (how you act).</p>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {BIG6.filter((k) => !big.includes(k)).map((k) => { const p = P(k); return p && <li key={k} className="text-sm"><span className="mr-1 text-[var(--gold)]" aria-hidden>{GLYPH[k]}</span>{k} in <Link className="underline-offset-4 hover:underline" href={`/astrology/${bySign(p.sign).slug}`}>{p.sign}</Link> <span className="text-[var(--muted)]">({fmt(p)})</span></li>; })}
                  </ul>
                  <Link href={`/birth-chart?${shareUrl.split("?")[1]}`} className="btn btn-primary mt-4 !py-2.5 text-sm">See my full birth chart with houses and aspects</Link>
                </div>
              ) : null}
            </section>}

            {mode === "chart" && (
              <>
                <section aria-label="Chart wheel">
                  <div className="no-print mb-4 flex flex-wrap items-center gap-3">
                    <h3 className="font-display text-2xl">Your chart wheel</h3>
                    {res.hasTime && (
                      <div role="group" aria-label="House system" className="ml-auto inline-flex overflow-hidden rounded-full border border-white/15 text-sm">
                        <button type="button" aria-pressed={system === "placidus"} disabled={!res.placidusAvailable} onClick={() => setSystem("placidus")} className={`px-4 py-1.5 ${system === "placidus" ? "bg-white/15" : ""} disabled:opacity-40`}>Placidus</button>
                        <button type="button" aria-pressed={system === "whole"} onClick={() => setSystem("whole")} className={`px-4 py-1.5 ${system === "whole" ? "bg-white/15" : ""}`}>Whole Sign</button>
                      </div>
                    )}
                  </div>
                  {res.hasTime && !res.placidusAvailable && <p className="mb-3 text-xs text-[var(--muted)]">Placidus houses are not defined this close to the poles, so Whole Sign houses are shown.</p>}
                  <BirthChartWheel chart={res} system={system} />
                </section>

                <section aria-label="Chart at a glance" className="glass p-6">
                  <h3 className="font-display text-2xl">Your chart at a glance</h3>
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed">
                    {res.insights.chartRuler && <li><strong>Chart ruler:</strong> {res.insights.chartRuler.planet}{res.insights.chartRuler.modern ? ` (modern: ${res.insights.chartRuler.modern})` : ""} in {res.insights.chartRuler.sign}{res.insights.chartRuler.house ? `, ${ord(res.insights.chartRuler.house)} house` : ""}. The ruler of your Rising sign colours how your whole chart is lived.</li>}
                    {res.insights.sect && <li><strong>{res.insights.sect === "day" ? "Day chart" : "Night chart"}:</strong> the Sun is {res.insights.sect === "day" ? "above" : "below"} the horizon.</li>}
                    <li><strong>Moon phase:</strong> {res.insights.moonPhase.name}, {res.insights.moonPhase.illumination}% lit. You were {PHASE_TEXT[res.insights.moonPhase.name]}.</li>
                    <li><strong>Elements:</strong> {(["Fire", "Earth", "Air", "Water"] as const).map((e) => `${e} ${res.insights.elements[e].length}`).join(", ")}. {(() => { const m = (["Fire", "Earth", "Air", "Water"] as const).reduce((a, b) => res.insights.elements[b].length > res.insights.elements[a].length ? b : a); return `Most weight is on ${m}: ${ELEMENT_TEXT[m]}.`; })()}</li>
                    <li><strong>Modalities:</strong> {(["Cardinal", "Fixed", "Mutable"] as const).map((e) => `${e} ${res.insights.modalities[e].length}`).join(", ")}. {(() => { const m = (["Cardinal", "Fixed", "Mutable"] as const).reduce((a, b) => res.insights.modalities[b].length > res.insights.modalities[a].length ? b : a); return `Strongest: ${m}, ${MODALITY_TEXT[m]}.`; })()}</li>
                    {res.insights.retrogrades.length > 0 && <li><strong>Retrograde at birth:</strong> {joinList(res.insights.retrogrades)}. Retrograde planets turn their themes inward.</li>}
                    {res.insights.stelliums.map((s) => <li key={s}><strong>Stellium:</strong> {s}.</li>)}
                    {res.insights.patterns.map((s) => <li key={s}><strong>Pattern:</strong> {s}.</li>)}
                  </ul>
                </section>

                <section aria-label="Planets">
                  <h3 className="font-display text-2xl">Planets and points</h3>
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full min-w-[520px] text-sm">
                      <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Body</th><th className="pr-3 font-normal">Sign</th><th className="pr-3 font-normal">Position</th><th className="pr-3 font-normal">House</th><th className="font-normal">Notes</th></tr></thead>
                      <tbody>
                        {res.points.filter((p) => p.key !== "Part of Fortune" || res.hasTime).map((p) => (
                          <tr key={p.key} className="border-t border-white/10">
                            <td className="py-2 pr-3"><span className="mr-1 text-[var(--gold)]" aria-hidden>{GLYPH[p.key]}</span>{nameOf(p.key)}</td>
                            <td className="pr-3"><Link className="underline-offset-4 hover:underline" href={`/astrology/${bySign(p.sign).slug}`}>{p.sign}</Link></td>
                            <td className="pr-3">{fmt(p)}</td>
                            <td className="pr-3">{hOf(p) ?? "-"}</td>
                            <td className="text-[var(--muted)]">{[p.retro ? "Retrograde ℞" : "", p.dignity ?? ""].filter(Boolean).join(", ")}</td>
                          </tr>))}
                      </tbody>
                    </table>
                  </div>
                  <p className="mt-2 text-xs text-[var(--muted)]">{DIGNITY_NOTE}</p>
                </section>

                {res.houses && (
                  <section aria-label="Houses">
                    <h3 className="font-display text-2xl">Houses ({system === "placidus" ? "Placidus" : "Whole Sign"})</h3>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {(system === "placidus" && res.houses.placidus ? res.houses.placidus : res.houses.whole).map((h) => (
                        <div key={h.n} className="glass p-4 text-sm">
                          <div className="font-display text-lg">{ord(h.n)} house <span className="text-[var(--muted)]">· {HOUSES[h.n - 1].theme}</span></div>
                          <div className="mt-1">Cusp {fmt(h)}. Ruler: {h.ruler}.</div>
                          <div className="text-[var(--muted)]">{h.occupants.length ? `Contains ${joinList(h.occupants.map(nameOf))}.` : "No planets here."} {HOUSES[h.n - 1].topics}.</div>
                        </div>))}
                    </div>
                  </section>
                )}

                <section aria-label="Aspects">
                  <h3 className="font-display text-2xl">Aspects</h3>
                  <p className="mt-1 text-sm text-[var(--muted)]">Angles between planets. Smaller orb means stronger. Showing the 25 tightest.</p>
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full min-w-[460px] text-sm">
                      <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Aspect</th><th className="pr-3 font-normal">Orb</th><th className="font-normal">Type</th></tr></thead>
                      <tbody>{res.aspects.filter((a) => !a.approx).slice(0, 25).map((a, i) => (
                        <tr key={i} className="border-t border-white/10"><td className="py-2 pr-3">{nameOf(a.a)} {a.aspect} {nameOf(a.b)}</td><td className="pr-3">{a.orb.toFixed(1)}°{a.applying === true ? " applying" : a.applying === false ? " separating" : ""}</td><td className="text-[var(--muted)]">{a.tone}</td></tr>))}</tbody>
                    </table>
                  </div>
                </section>

                <section aria-label="Reading">
                  <h3 className="font-display text-2xl">What it means</h3>
                  <div className="mt-4 space-y-4">
                    {MAIN.map((k) => { const p = P(k); if (!p) return null; return (
                      <article key={k} className="glass p-5">
                        <h4 className="font-display text-xl"><span className="mr-2 text-[var(--gold)]" aria-hidden>{GLYPH[k]}</span>{k} in {p.sign}{hOf(p) ? `, ${ord(hOf(p)!)} house` : ""}</h4>
                        <p className="mt-2 text-sm leading-relaxed">{placementReading(k, p.sign, hOf(p))}</p>
                      </article>); })}
                    {res.aspects.filter((a) => !a.approx && a.orb <= 3 && MAIN.includes(a.a) && MAIN.includes(a.b)).slice(0, 6).map((a, i) => (
                      <article key={i} className="glass p-5">
                        <h4 className="font-display text-xl">{nameOf(a.a)} {a.aspect} {nameOf(a.b)}</h4>
                        <p className="mt-2 text-sm leading-relaxed">{aspectReading(a.a, a.b, a.aspect, a.orb)}</p>
                      </article>))}
                  </div>
                </section>
              </>
            )}

            <div className="no-print flex flex-wrap gap-3">
              <button className="btn" type="button" onClick={() => copy("link")}>{copied === "link" ? "Link copied" : "Copy share link"}</button>
              <button className="btn" type="button" onClick={() => copy("text")}>{copied === "text" ? "Copied" : "Copy as text"}</button>
              <button className="btn" type="button" onClick={() => window.print()}>Print</button>
              <Link className="btn btn-primary" href="/ask?mode=astro">Ask the orb about your chart</Link>
            </div>
            <ReportCTA kinds={["soulmate", "marriage", "pastlife"]} title="Go deeper with your chart" sub="Your free chart shows the placements. A report weaves them into a full reading." />
          </div>
        )}
      </div>
    </div>
  );
}

function plainText(r: ChartResult, system: "placidus" | "whole"): string {
  const lines = [`Birth chart: ${r.date}${r.time ? " " + r.time : ""}, ${r.place} (UTC${r.utcOffset})`, ""];
  for (const p of r.points) {
    const h = system === "placidus" ? p.housePlacidus : p.houseWhole;
    lines.push(`${nameOf(p.key)}: ${fmt(p)}${p.retro ? " R" : ""}${h ? `, house ${h}` : ""}`);
  }
  lines.push("", "Calculated free at askorbs.com/birth-chart");
  return lines.join("\n");
}
