"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import BirthFields, { emptyBirth, payload, post, type BirthForm } from "@/components/BirthFields";
import BirthChartWheel from "@/components/BirthChartWheel";
import CityInput, { type Geo } from "@/components/CityInput";
import ReportCTA from "@/components/ReportCTA";
import { GLYPH, HOUSES, nameOf, ord } from "@/lib/chartReading";
import { bySign } from "@/lib/zodiac";
import type { SolarResult } from "@/lib/toolTypes";

const fmtP = (p: { deg: number; min: number; sign: string }) => `${p.deg}°${String(p.min).padStart(2, "0")}′ ${p.sign}`;

export default function SolarReturnTool() {
  const [f, setF] = useState<BirthForm>(emptyBirth);
  const now = new Date().getFullYear();
  const [year, setYear] = useState(now);
  const [elsewhere, setElsewhere] = useState(false);
  const [wPlace, setWPlace] = useState("");
  const [wGeo, setWGeo] = useState<Geo | null>(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [res, setRes] = useState<SolarResult | null>(null);
  const out = useRef<HTMLDivElement>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setLoading(true);
    try {
      setRes(await post<SolarResult>("/api/solar-return", { birth: payload(f), year, where: elsewhere && wPlace ? { place: wPlace, geo: wGeo } : undefined }));
      setTimeout(() => out.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
    } catch (e: any) { setErr(e.message); } finally { setLoading(false); }
  }
  const P = (k: string) => res?.chart.points.find((p) => p.key === k);
  const asc = P("Ascendant"), sun = P("Sun"), moon = P("Moon");
  return (
    <div>
      <form onSubmit={submit} className="glass no-print grid gap-5 p-6 sm:p-7" aria-label="Solar return">
        <BirthFields value={f} onChange={setF} />
        <label className="block max-w-xs"><span className="eyebrow">Year</span>
          <select className="field mt-2" value={year} onChange={(e) => setYear(Number(e.target.value))}>
            {Array.from({ length: 8 }, (_, i) => now - 2 + i).map((y) => <option key={y} value={y}>{y}</option>)}
          </select></label>
        <div>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-[var(--muted)]"><input type="checkbox" checked={elsewhere} onChange={(e) => setElsewhere(e.target.checked)} /> I&apos;ll be somewhere else on my birthday</label>
          {elsewhere && <div className="mt-3 max-w-md"><CityInput value={wPlace} onChange={setWPlace} onGeo={setWGeo} placeholder="City where you will be" /></div>}
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <button className="btn btn-primary" disabled={loading}>{loading ? "Finding your solar return..." : "Calculate my solar return"}</button>
          <span className="text-xs text-[var(--muted)]">Free. No sign-up. Nothing saved.</span>
        </div>
        {err && <p role="alert" className="text-sm text-[#ff9aa8]">{err}</p>}
      </form>
      <div ref={out} className="scroll-mt-28" aria-live="polite">
        {res && asc && sun && moon && (
          <div className="mt-10 space-y-10">
            <header>
              <div className="eyebrow">Solar return {res.year}</div>
              <h2 className="font-display mt-2 text-2xl sm:text-3xl">{res.localDate} at {res.localTime}</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">Local time in {res.place} ({res.timezone}). The Sun returns to your natal {res.natalSun} at this moment ({res.momentUtc.slice(0, 16).replace("T", " ")} UTC).{res.approx ? " Because you gave no birth time, your natal Sun is taken at noon, so this moment can be off by up to about 12 hours. Use your exact birth time for a precise chart." : ""}</p>
            </header>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="glass p-5"><div className="eyebrow">Solar return Rising</div><div className="font-display mt-2 text-2xl"><span aria-hidden>{bySign(asc.sign).glyph}</span> {asc.sign}</div><p className="mt-2 text-sm leading-relaxed">Sets the tone and approach of the year. {bySign(asc.sign).rising}</p></div>
              <div className="glass p-5"><div className="eyebrow">Sun in the {sun.housePlacidus ? ord(sun.housePlacidus) : "?"} house</div><div className="font-display mt-2 text-2xl">{HOUSES[(sun.housePlacidus ?? 1) - 1].theme}</div><p className="mt-2 text-sm leading-relaxed">Where your energy and attention tend to gather this year: {HOUSES[(sun.housePlacidus ?? 1) - 1].topics}.</p></div>
              <div className="glass p-5"><div className="eyebrow">Moon in {moon.sign}</div><div className="font-display mt-2 text-2xl"><span aria-hidden>{bySign(moon.sign).glyph}</span> {ord(moon.housePlacidus ?? 1)} house</div><p className="mt-2 text-sm leading-relaxed">The emotional climate of the year. {bySign(moon.sign).moon}</p></div>
            </div>
            <BirthChartWheel chart={res.chart} system={res.chart.placidusAvailable ? "placidus" : "whole"} />
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm">
                <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Body</th><th className="pr-3 font-normal">Position</th><th className="font-normal">House</th></tr></thead>
                <tbody>{res.chart.points.filter((p) => p.key !== "Part of Fortune").map((p) => (
                  <tr key={p.key} className="border-t border-white/10"><td className="py-2 pr-3"><span className="mr-1 text-[var(--gold)]" aria-hidden>{GLYPH[p.key]}</span>{nameOf(p.key)}</td><td className="pr-3">{fmtP(p)}{p.retro ? " ℞" : ""}</td><td>{(res.chart.placidusAvailable ? p.housePlacidus : p.houseWhole) ?? "-"}</td></tr>))}</tbody>
              </table>
            </div>
            <p className="text-sm"><Link className="underline underline-offset-4" href="/birth-chart">Your natal birth chart</Link> · <Link className="underline underline-offset-4" href="/transit-calculator">Transits to your chart</Link> · <Link className="underline underline-offset-4" href="/saturn-return-calculator">Saturn return calculator</Link></p>
            <div className="no-print"><ReportCTA kinds={["marriage", "soulmate", "pastlife"]} title="Go deeper than the year ahead" /></div>
          </div>
        )}
      </div>
    </div>
  );
}
