"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import BirthFields, { emptyBirth, payload, post, type BirthForm } from "@/components/BirthFields";
import ReportCTA from "@/components/ReportCTA";
import { GLYPH, HOUSES, nameOf, ord } from "@/lib/chartReading";
import type { TransitResult } from "@/lib/toolTypes";

const PLAIN: Record<string, string> = { Sun: "vitality and focus", Mercury: "thinking and talking", Venus: "love and money", Mars: "drive and conflict", Jupiter: "growth and opportunity", Saturn: "structure and pressure", Uranus: "change and surprise", Neptune: "dreams and confusion", Pluto: "transformation", "North Node": "direction" };
const VERB: Record<string, string> = { conjunction: "meets", sextile: "supports", trine: "flows with", square: "challenges", opposition: "opposes" };

export default function TransitsTool() {
  const [f, setF] = useState<BirthForm>(emptyBirth);
  const [on, setOn] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [res, setRes] = useState<TransitResult | null>(null);
  const out = useRef<HTMLDivElement>(null);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setLoading(true);
    try { setRes(await post<TransitResult>("/api/transits", { birth: payload(f), on: on || undefined })); setTimeout(() => out.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 80); }
    catch (e: any) { setErr(e.message); } finally { setLoading(false); }
  }
  return (
    <div>
      <form onSubmit={submit} className="glass no-print grid gap-5 p-6 sm:p-7" aria-label="Transits">
        <BirthFields value={f} onChange={setF} />
        <label className="block max-w-xs"><span className="eyebrow">Transit date <span className="normal-case tracking-normal">(optional, default today)</span></span>
          <input type="date" min="1900-01-01" max="2100-12-31" className="field mt-2" value={on} onChange={(e) => setOn(e.target.value)} /></label>
        <div className="flex flex-wrap items-center gap-4">
          <button className="btn btn-primary" disabled={loading}>{loading ? "Reading the sky..." : "Show my transits"}</button>
          <span className="text-xs text-[var(--muted)]">Free. No sign-up. Nothing saved.</span>
        </div>
        {err && <p role="alert" className="text-sm text-[#ff9aa8]">{err}</p>}
      </form>
      <div ref={out} className="scroll-mt-28" aria-live="polite">
        {res && (
          <div className="mt-10 space-y-10">
            <header><div className="eyebrow">Transits on {res.date}</div><h2 className="font-display mt-2 text-2xl sm:text-3xl">Your sky today</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">Transits are where the planets are now, compared with your birth chart. Aspects within 3° are shown, tightest first.{res.hasTime ? "" : " Without a birth time, house transits and aspects to your Rising sign and Midheaven are skipped, and your natal Moon is left out."}</p></header>
            <section aria-label="Active transits">
              <h3 className="font-display text-2xl">Active transits</h3>
              {res.hits.length === 0 ? <p className="mt-3 text-sm text-[var(--muted)]">No tight transits to your chart on this date. That happens, and it simply means a quieter day.</p> : (
                <div className="mt-4 space-y-3">
                  {res.hits.slice(0, 14).map((h, i) => (
                    <article key={i} className="glass p-5">
                      <h4 className="font-display text-lg"><span className="mr-2 text-[var(--gold)]" aria-hidden>{GLYPH[h.transit]}</span>Transiting {nameOf(h.transit)} {h.aspect} your natal {nameOf(h.natal)} <span className="text-sm text-[var(--muted)]">· orb {h.orb.toFixed(1)}° · {h.tone}</span></h4>
                      <p className="mt-2 text-sm leading-relaxed">The sky&apos;s {PLAIN[h.transit]} {VERB[h.aspect]} your natal {nameOf(h.natal)}. {h.orb <= 1 ? "This is nearly exact, so it is at its strongest now." : "It is active, though not at full strength."}</p>
                    </article>))}
                </div>)}
            </section>
            {res.houses.length > 0 && (
              <section aria-label="Slow planets by house">
                <h3 className="font-display text-2xl">Where the slow planets are in your chart</h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {res.houses.map((h) => (
                    <div key={h.planet} className="glass p-4 text-sm"><div className="font-display text-lg"><span className="mr-1 text-[var(--gold)]" aria-hidden>{GLYPH[h.planet]}</span>{h.planet} in your {ord(h.house)} house</div>
                      <div className="text-[var(--muted)]">{h.deg}° {h.sign}{h.retro ? " ℞" : ""} · {HOUSES[h.house - 1].theme}: {HOUSES[h.house - 1].topics}.</div></div>))}
                </div>
              </section>)}
            <p className="text-sm"><Link className="underline underline-offset-4" href="/todays-sky">Today&apos;s sky</Link> · <Link className="underline underline-offset-4" href="/mercury-retrograde">Mercury retrograde dates</Link> · <Link className="underline underline-offset-4" href="/saturn-return-calculator">Saturn return calculator</Link> · <Link className="underline underline-offset-4" href="/birth-chart">Your birth chart</Link></p>
            <div className="no-print"><ReportCTA kinds={["soulmate", "marriage", "pastlife"]} title="See what your chart is saying beyond today" /></div>
          </div>
        )}
      </div>
    </div>
  );
}
