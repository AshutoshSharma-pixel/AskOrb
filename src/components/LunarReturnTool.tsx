"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import BirthFields, { emptyBirth, payload, post, type BirthForm } from "@/components/BirthFields";
import BirthChartWheel from "@/components/BirthChartWheel";
import CityInput, { type Geo } from "@/components/CityInput";
import ReportCTA from "@/components/ReportCTA";
import { GLYPH, HOUSES, nameOf, ord } from "@/lib/chartReading";
import { bySign } from "@/lib/zodiac";
import type { LunarResult } from "@/lib/toolTypes";

const fmtP = (p: { deg: number; min: number; sign: string }) => `${p.deg}°${String(p.min).padStart(2, "0")}′ ${p.sign}`;
const day = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function LunarReturnTool() {
  const [f, setF] = useState<BirthForm>(emptyBirth);
  const [start, setStart] = useState(() => new Date().toISOString().slice(0, 10));
  const [elsewhere, setElsewhere] = useState(false);
  const [wPlace, setWPlace] = useState("");
  const [wGeo, setWGeo] = useState<Geo | null>(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [res, setRes] = useState<LunarResult | null>(null);
  const out = useRef<HTMLDivElement>(null);

  async function run(index = 0, scroll = true) {
    setErr(""); setLoading(true);
    try {
      setRes(await post<LunarResult>("/api/lunar-return", { birth: payload({ ...f, unknown: false }), start, index, where: elsewhere && wPlace ? { place: wPlace, geo: wGeo } : undefined }));
      if (scroll) setTimeout(() => out.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
    } catch (e: any) { setErr(e.message); } finally { setLoading(false); }
  }
  const sel = res?.rows[res.index];
  const P = (k: string) => res?.chart.points.find((p) => p.key === k);
  const moon = P("Moon"), asc = P("Ascendant");
  const moonHouse = sel?.moonHouse;
  return (
    <div>
      <form onSubmit={(e) => { e.preventDefault(); run(0); }} className="glass no-print grid gap-5 p-6 sm:p-7" aria-label="Lunar return">
        <BirthFields value={f} onChange={setF} needTime />
        <label className="block max-w-xs"><span className="eyebrow">Show returns from</span>
          <input type="date" min="1901-01-01" max="2099-12-31" className="field mt-2" value={start} onChange={(e) => setStart(e.target.value)} /></label>
        <div>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-[var(--muted)]"><input type="checkbox" checked={elsewhere} onChange={(e) => setElsewhere(e.target.checked)} /> I&apos;ll be in a different city</label>
          {elsewhere && <div className="mt-3 max-w-md"><CityInput value={wPlace} onChange={setWPlace} onGeo={setWGeo} placeholder="City where you will be" /></div>}
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <button className="btn btn-primary" disabled={loading}>{loading ? "Finding your lunar returns..." : "Find my lunar returns"}</button>
          <span className="text-xs text-[var(--muted)]">Free. No sign-up. Nothing saved. Exact birth time needed.</span>
        </div>
        {err && <p role="alert" className="text-sm text-[#ff9aa8]">{err}</p>}
      </form>
      <div ref={out} className="scroll-mt-28" aria-live="polite">
        {res && sel && moon && (
          <div className="mt-10 space-y-10">
            <header>
              <div className="eyebrow">Next lunar return</div>
              <h2 className="font-display mt-2 text-2xl sm:text-3xl">{day(sel.localDate)} at {sel.localTime}</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">Local time in {res.place} ({res.timezone}). The Moon returns to your natal {res.natalMoon} at this moment ({sel.momentUtc.slice(0, 16).replace("T", " ")} UTC). A lunar return repeats about every 27.3 days, so the chart is cast for where you will be, not where you were born.</p>
            </header>
            <div className="grid gap-4 sm:grid-cols-3">
              {asc && <div className="glass p-5"><div className="eyebrow">Lunar return Rising</div><div className="font-display mt-2 text-2xl"><span aria-hidden>{bySign(asc.sign).glyph}</span> {asc.sign}</div><p className="mt-2 text-sm leading-relaxed">Sets the tone of the month. {bySign(asc.sign).rising}</p></div>}
              <div className="glass p-5"><div className="eyebrow">Moon in the {moonHouse ? ord(moonHouse) : "?"} house</div><div className="font-display mt-2 text-2xl">{moonHouse ? HOUSES[moonHouse - 1].theme : "-"}</div><p className="mt-2 text-sm leading-relaxed">{moonHouse ? `Where your feelings and attention tend to gather this month: ${HOUSES[moonHouse - 1].topics}.` : ""}</p></div>
              <div className="glass p-5"><div className="eyebrow">Sun in {sel.sunSign}</div><div className="font-display mt-2 text-2xl">{sel.phase}</div><p className="mt-2 text-sm leading-relaxed">The Moon&apos;s phase at your return, measured from the Sun, colours the mood: new and growing phases favour starting, full and waning ones favour finishing and releasing.</p></div>
            </div>
            <BirthChartWheel chart={res.chart} system={res.chart.placidusAvailable ? "placidus" : "whole"} />
            <section aria-label="All lunar returns">
              <h3 className="font-display text-2xl">Your next 13 lunar returns</h3>
              <p className="mt-1 text-sm text-[var(--muted)]">Choose a row to see that month&apos;s chart.</p>
              <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[560px] text-sm">
                <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Date and local time</th><th className="pr-3 font-normal">Rising</th><th className="pr-3 font-normal">Moon house</th><th className="pr-3 font-normal">Phase</th><th className="font-normal" /></tr></thead>
                <tbody>{res.rows.map((r, i) => (
                  <tr key={r.momentUtc} className={`border-t border-white/10 ${i === res.index ? "bg-white/5" : ""}`}>
                    <td className="py-2 pr-3">{day(r.localDate)}, {r.localTime}</td><td className="pr-3">{r.rising ?? "-"}</td><td className="pr-3">{r.moonHouse ?? "-"}</td><td className="pr-3 text-[var(--muted)]">{r.phase}</td>
                    <td>{i === res.index ? <span className="text-[var(--gold)]">Shown</span> : <button type="button" className="underline underline-offset-4" disabled={loading} onClick={() => run(i, false)}>Show chart</button>}</td>
                  </tr>))}</tbody></table></div>
            </section>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm">
                <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Body</th><th className="pr-3 font-normal">Position</th><th className="font-normal">House</th></tr></thead>
                <tbody>{res.chart.points.filter((p) => p.key !== "Part of Fortune").map((p) => (
                  <tr key={p.key} className="border-t border-white/10"><td className="py-2 pr-3"><span className="mr-1 text-[var(--gold)]" aria-hidden>{GLYPH[p.key]}</span>{nameOf(p.key)}</td><td className="pr-3">{fmtP(p)}{p.retro ? " ℞" : ""}</td><td>{(res.chart.placidusAvailable ? p.housePlacidus : p.houseWhole) ?? "-"}</td></tr>))}</tbody>
              </table>
            </div>
            <p className="text-sm"><Link className="underline underline-offset-4" href="/birth-chart">Your natal birth chart</Link> · <Link className="underline underline-offset-4" href="/solar-return-calculator">Solar return calculator</Link> · <Link className="underline underline-offset-4" href="/moon-phase-calendar">Moon phase calendar</Link></p>
            <div className="no-print"><ReportCTA kinds={["soulmate", "marriage", "pastlife"]} title="Go deeper than the month ahead" /></div>
          </div>
        )}
      </div>
    </div>
  );
}
