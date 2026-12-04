"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import CityInput, { type Geo } from "@/components/CityInput";
import BirthChartWheel from "@/components/BirthChartWheel";
import ReportCTA from "@/components/ReportCTA";
import { GLYPH, HOUSES, ELEMENT_TEXT, MODALITY_TEXT, PHASE_TEXT, DIGNITY_NOTE, nameOf, ord, placementReading, aspectReading } from "@/lib/chartReading";
import { bySign } from "@/lib/zodiac";
import type { ChartResult, PointOut } from "@/lib/birthChartTypes";

export type ToolMode = "chart" | "big3" | "rising" | "moon";
const BIG6 = ["Sun", "Moon", "Ascendant", "Mercury", "Venus", "Mars"];
const MAIN = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"];
const fmt = (p: { deg: number; min: number; sign: string }) => `${p.deg}°${String(p.min).padStart(2, "0")}′ ${p.sign}`;
const joinList = (a: string[]) => (a.length <= 1 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1]);

export default function BirthChartTool({ mode }: { mode: ToolMode }) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [unknown, setUnknown] = useState(false);
  const [place, setPlace] = useState("");
  const [geo, setGeo] = useState<Geo | null>(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [res, setRes] = useState<ChartResult | null>(null);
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

  const P = (k: string) => res?.points.find((p) => p.key === k);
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
          <input id="bt-time" type="time" className="field mt-2" value={time} disabled={unknown} onChange={(e) => setTime(e.target.value)} required={!unknown} />
          <label className="mt-2 flex cursor-pointer items-center gap-2 text-sm text-[var(--muted)]">
            <input type="checkbox" checked={unknown} onChange={(e) => setUnknown(e.target.checked)} /> I don&apos;t know my birth time
          </label>
        </div>
        <label className="block sm:col-span-2"><span className="eyebrow">Birth city</span>
          <div className="mt-2"><CityInput value={place} onChange={setPlace} onGeo={setGeo} placeholder="Start typing, then pick your city" /></div></label>
        <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
          <button className="btn btn-primary" disabled={loading}>{loading ? "Reading the sky..." : mode === "chart" ? "Calculate my birth chart" : mode === "big3" ? "Find my Big 3" : mode === "rising" ? "Find my rising sign" : "Find my Moon sign"}</button>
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

            <section aria-label="Big 3">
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
            </section>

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
