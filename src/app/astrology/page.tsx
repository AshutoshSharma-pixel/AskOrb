"use client";

import CityInput, { type Geo } from "@/components/CityInput";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import ChartWheel from "@/components/ChartWheel";
import ReportCTA from "@/components/ReportCTA";
import type { Chart, Placement } from "@/lib/chart";
import { ZODIAC, bySign } from "@/lib/zodiac";

type Result = { place: string; timezone: string; chart: Chart };

const HOUSE_THEMES = ["self and identity", "money and values", "communication", "home and roots", "creativity and romance", "health and routine", "partnerships", "depth and shared resources", "beliefs and travel", "career and reputation", "friends and community", "rest and the unconscious"];
const PERSONAL: ("mercury" | "venus" | "mars")[] = ["mercury", "venus", "mars"];

export default function AstrologyPage() {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [place, setPlace] = useState("");
  const [geo, setGeo] = useState<Geo | null>(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [res, setRes] = useState<Result | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(""); setLoading(true);
    try {
      const r = await fetch("/api/astrology/chart", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ date, time, place, geo }) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Something went wrong");
      setRes(j);
      try { localStorage.setItem("orb_birth", JSON.stringify(j.birth)); } catch {}
      setTimeout(() => document.getElementById("chart-result")?.scrollIntoView({ behavior: "smooth" }), 100);
    } catch (e: any) { setErr(e.message); } finally { setLoading(false); }
  }

  const get = (b: string): Placement | undefined => res?.chart.placements.find((p) => p.body === b);
  const sun = get("Sun"), moon = get("Moon");

  return (
    <div className="mx-auto max-w-5xl px-6 pt-36 pb-10">
      <div className="eyebrow">Western astrology</div>
      <h1 className="font-display mt-4 text-4xl sm:text-6xl">
        Your <span className="text-gradient">birth chart</span>
      </h1>
      <p className="mt-5 max-w-xl text-[var(--muted)] leading-relaxed">
        Calculated from real planetary positions for the exact moment and place you were born. Free, instant and private.
      </p>

      <form onSubmit={submit} className="glass mt-10 grid gap-5 p-7 sm:grid-cols-3">
        <label className="block"><span className="eyebrow">Birth date</span>
          <input required type="date" className="field mt-2" value={date} onChange={(e) => setDate(e.target.value)} /></label>
        <label className="block"><span className="eyebrow">Birth time <span className="normal-case tracking-normal text-[#6b6680]">(optional)</span></span>
          <input type="time" className="field mt-2" value={time} onChange={(e) => setTime(e.target.value)} /></label>
        <label className="block"><span className="eyebrow">Birth city</span>
          <div className="mt-2"><CityInput value={place} onChange={setPlace} onGeo={setGeo} placeholder="Start typing, e.g. Jaipur" /></div></label>
        <div className="sm:col-span-3 flex flex-wrap items-center gap-4">
          <button className="btn btn-primary" disabled={loading}>{loading ? "Reading the sky..." : "Calculate my chart"}</button>
          <span className="text-xs text-[#6b6680]">Without a birth time we skip your rising sign and houses.</span>
        </div>
        {err && <p className="sm:col-span-3 text-sm text-[#ff9aa8]">{err}</p>}
      </form>

      {res && sun && moon && (
        <motion.div id="chart-result" className="mt-16" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-sm text-[var(--muted)]">Born in {res.place}</p>
          <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_1fr] items-center">
            <ChartWheel chart={res.chart} />
            <div className="grid gap-4">
              {[
                { l: "Sun", p: sun, t: bySign(sun.sign).sun },
                { l: "Moon", p: moon, t: bySign(moon.sign).moon },
                ...(res.chart.ascendant ? [{ l: "Rising", p: res.chart.ascendant, t: bySign(res.chart.ascendant.sign).rising }] : []),
              ].map((c) => (
                <div key={c.l} className="glass p-6">
                  <div className="flex items-baseline justify-between">
                    <div className="eyebrow">{c.l}</div>
                    <div className="font-display text-xl">{bySign(c.p.sign).glyph} {c.p.sign}</div>
                  </div>
                  <p className="mt-3 leading-[1.75] text-[#d8d3e6]">{c.t}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {PERSONAL.map((k) => {
              const p = get(k[0].toUpperCase() + k.slice(1))!;
              return (
                <div key={k} className="glass p-6">
                  <div className="eyebrow">{p.body} in {p.sign}</div>
                  <p className="mt-3 text-[15px] leading-[1.75] text-[#d8d3e6]">{bySign(p.sign)[k]}</p>
                </div>
              );
            })}
          </div>

          <div className="glass mt-8 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-[var(--muted)]"><tr className="border-b border-[var(--line)]">
                <th className="p-4 font-normal">Body</th><th className="p-4 font-normal">Sign</th><th className="p-4 font-normal">Position</th>{res.chart.hasTime && <th className="p-4 font-normal">House</th>}
              </tr></thead>
              <tbody>
                {res.chart.placements.map((p) => (
                  <tr key={p.body} className="border-b border-[var(--line)] last:border-0">
                    <td className="p-4">{p.body}</td>
                    <td className="p-4">{bySign(p.sign).glyph} {p.sign}</td>
                    <td className="p-4 text-[var(--muted)]">{p.deg}° {String(p.min).padStart(2, "0")}'</td>
                    {res.chart.hasTime && <td className="p-4 text-[var(--muted)]">{p.house} · {HOUSE_THEMES[(p.house || 1) - 1]}</td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="glass mt-8 p-7 flex flex-wrap items-center justify-between gap-4">
            <div><div className="font-display text-xl">Have a question about your chart?</div><div className="mt-1 text-sm text-[var(--muted)]">Ask the orb. 4 free questions a day, answered from your real chart.</div></div>
            <Link href="/ask?mode=astro" className="btn btn-primary">Ask about my chart</Link>
          </div>
          <ReportCTA kinds={["marriage", "soulmate", "pastlife"]} title="What your chart says about love and destiny" sub="Free preview first. Every degree is calculated for your exact birth moment." />
          <p className="mt-4 text-xs text-[#6b6680]">Tropical zodiac, whole-sign houses. Interpretations are for reflection and entertainment.</p>
        </motion.div>
      )}

      <div className="mt-24">
        <div className="eyebrow">The twelve signs</div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ZODIAC.map((z) => (
            <Link key={z.slug} href={`/astrology/${z.slug}`} className="glass p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white/20">
              <div className="text-3xl text-[var(--gold)]">{z.glyph}</div>
              <div className="mt-4 font-display text-xl">{z.name}</div>
              <div className="mt-1 text-xs text-[var(--muted)]">{z.dates}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
