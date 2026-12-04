"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import BirthFields, { emptyBirth, payload, post, type BirthForm } from "@/components/BirthFields";
import ReportCTA from "@/components/ReportCTA";
import { GLYPH, HOUSES, nameOf, ord } from "@/lib/chartReading";
import { bySign } from "@/lib/zodiac";
import type { ProgResult } from "@/lib/toolTypes";

const fmtP = (p: { deg: number; min: number; sign: string }) => `${p.deg}°${String(p.min).padStart(2, "0")}′ ${p.sign}`;
const fmtD = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const SYM: Record<string, string> = { conjunction: "☌", sextile: "⚹", square: "□", trine: "△", opposition: "☍" };
const ASPECT_NOTE: Record<string, string> = {
  conjunction: "a blending of the two, often marking a turning point in that area of life",
  sextile: "a supportive opening that works best when you act on it",
  square: "friction that pushes you to make a change or a decision",
  trine: "an easy flow, a period when that theme comes naturally",
  opposition: "a pull between two sides that asks for balance",
};
const PHASE_NOTE: Record<string, string> = {
  "New Moon": "a time of beginnings and planting seeds", "Waxing Crescent": "a phase of emerging, building confidence and early growth", "First Quarter": "a phase of action, decisions and meeting resistance",
  "Waxing Gibbous": "a phase of refining and pushing toward a goal", "Full Moon": "a peak of clarity, results and relationship", "Waning Gibbous": "a phase of sharing what you have learned",
  "Last Quarter": "a phase of release, re-evaluation and changing course", "Waning Crescent": "a phase of rest, completion and letting go before a new cycle",
};

export default function ProgressionsTool() {
  const [f, setF] = useState<BirthForm>(emptyBirth);
  const [target, setTarget] = useState(() => new Date().toISOString().slice(0, 10));
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [res, setRes] = useState<ProgResult | null>(null);
  const out = useRef<HTMLDivElement>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setLoading(true);
    try {
      setRes(await post<ProgResult>("/api/progressions", { birth: payload(f), target }));
      setTimeout(() => out.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
    } catch (e: any) { setErr(e.message); } finally { setLoading(false); }
  }
  const P = (k: string) => res?.points.find((p) => p.key === k);
  const sun = P("Sun"), moon = P("Moon"), asc = P("Ascendant"), mc = P("Midheaven");
  const nextMoon = res?.changes.find((c) => c.body === "Moon"), nextSun = res?.changes.find((c) => c.body === "Sun");
  const natal = (k: string) => res?.natal.find((p) => p.key === k);
  return (
    <div>
      <form onSubmit={submit} className="glass no-print grid gap-5 p-6 sm:p-7" aria-label="Secondary progressions">
        <BirthFields value={f} onChange={setF} />
        <label className="block max-w-xs"><span className="eyebrow">Progress my chart to</span>
          <input required type="date" min="1901-01-01" max="2100-12-31" className="field mt-2" value={target} onChange={(e) => setTarget(e.target.value)} /></label>
        <div className="flex flex-wrap items-center gap-4">
          <button className="btn btn-primary" disabled={loading}>{loading ? "Progressing your chart..." : "Calculate my progressions"}</button>
          <span className="text-xs text-[var(--muted)]">Free. No sign-up. Nothing saved. A birth time adds the progressed Ascendant and Midheaven.</span>
        </div>
        {err && <p role="alert" className="text-sm text-[#ff9aa8]">{err}</p>}
      </form>
      <div ref={out} className="scroll-mt-28" aria-live="polite">
        {res && sun && moon && (
          <div className="mt-10 space-y-10">
            <header>
              <div className="eyebrow">Secondary progressions for {fmtD(`${res.target}T12:00:00Z`)}</div>
              <h2 className="font-display mt-2 text-2xl sm:text-3xl">Age {res.age}, progressed to {fmtD(res.progressedDate)}</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">Each day after birth stands for one year of life, so the sky on {fmtD(res.progressedDate)} is your progressed chart for {fmtD(`${res.target}T12:00:00Z`)}. Progressed planets are compared with your natal chart ({res.place}).{!res.hasTime ? " Without a birth time the Moon is taken at noon, so the progressed Moon can be off by up to about 6 degrees, and there is no progressed Ascendant, Midheaven or houses." : ""}</p>
            </header>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="glass p-5"><div className="eyebrow">Progressed Sun</div><div className="font-display mt-2 text-2xl"><span aria-hidden>{bySign(sun.sign).glyph}</span> {sun.sign}</div><div className="text-sm text-[var(--muted)]">{fmtP(sun)}{sun.natalHouse ? ` · ${ord(sun.natalHouse)} house` : ""}</div><p className="mt-2 text-sm leading-relaxed">Your evolving sense of self and what you are growing toward. {bySign(sun.sign).sun}{nextSun ? ` It moves into ${nextSun.to} around ${fmtD(nextSun.date)}.` : ""}</p></div>
              <div className="glass p-5"><div className="eyebrow">Progressed Moon</div><div className="font-display mt-2 text-2xl"><span aria-hidden>{bySign(moon.sign).glyph}</span> {moon.sign}</div><div className="text-sm text-[var(--muted)]">{fmtP(moon)}{moon.natalHouse ? ` · ${ord(moon.natalHouse)} house` : ""}</div><p className="mt-2 text-sm leading-relaxed">Your emotional climate for this stretch of life, which changes sign about every two and a half years. {bySign(moon.sign).moon}{nextMoon ? ` Next sign: ${nextMoon.to}, around ${fmtD(nextMoon.date)}.` : ""}</p></div>
              {asc ? <div className="glass p-5"><div className="eyebrow">Progressed Ascendant</div><div className="font-display mt-2 text-2xl"><span aria-hidden>{bySign(asc.sign).glyph}</span> {asc.sign}</div><div className="text-sm text-[var(--muted)]">{fmtP(asc)}{mc ? ` · Midheaven ${fmtP(mc)}` : ""}</div><p className="mt-2 text-sm leading-relaxed">How you present yourself in this phase of life. {bySign(asc.sign).rising}</p></div>
                : <div className="glass p-5"><div className="eyebrow">Progressed Ascendant</div><p className="mt-2 text-sm text-[var(--muted)]">Add your birth time to see your progressed Ascendant and Midheaven.</p></div>}
            </div>
            <section className="glass p-6"><div className="eyebrow">Progressed Moon phase</div>
              <div className="font-display mt-2 text-2xl">{res.phase.name}, {res.phase.illumination}% lit</div>
              <p className="mt-2 text-sm leading-relaxed">The progressed Moon cycle lasts about 29.5 years. You are in a {res.phase.name} phase, {PHASE_NOTE[res.phase.name] ?? ""}. Your natal phase was {res.natalPhase.name}, the phase your cycle began from.</p></section>
            <section aria-label="Progressed positions">
              <h3 className="font-display text-2xl">Progressed and natal positions</h3>
              <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[520px] text-sm">
                <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Body</th><th className="pr-3 font-normal">Progressed</th><th className="pr-3 font-normal">Natal</th><th className="font-normal">Natal house</th></tr></thead>
                <tbody>{res.points.map((p) => { const n = natal(p.key); return (
                  <tr key={p.key} className="border-t border-white/10"><td className="py-2 pr-3"><span className="mr-1 text-[var(--gold)]" aria-hidden>{GLYPH[p.key]}</span>{nameOf(p.key)}</td><td className="pr-3">{fmtP(p)}{p.retro ? " ℞" : ""}</td><td className="pr-3 text-[var(--muted)]">{n ? fmtP(n) : "-"}</td><td>{p.natalHouse ?? "-"}</td></tr>); })}</tbody></table></div>
              <p className="mt-2 text-xs text-[var(--muted)]">The progressed Ascendant and Midheaven advance with the progressed Sun (solar arc in right ascension) at your birth latitude. Houses are your natal houses.</p>
            </section>
            <section aria-label="Progressed aspects to natal chart">
              <h3 className="font-display text-2xl">Progressed aspects to your natal chart</h3>
              <p className="mt-1 text-sm text-[var(--muted)]">Aspects within 1 degree between the progressed Sun, Moon, Mercury, Venus, Mars and angles and your natal planets. These are the progressions astrologers watch most.</p>
              {res.aspects.length ? <div className="mt-4 space-y-3">{res.aspects.map((a, i) => (
                <article key={i} className="glass p-4"><h4 className="font-display text-lg"><span aria-hidden>{SYM[a.aspect]}</span> Progressed {nameOf(a.p)} {a.aspect} natal {nameOf(a.n)} <span className="text-sm text-[var(--muted)]">({a.orb.toFixed(2)}°)</span></h4>
                  <p className="mt-1 text-sm leading-relaxed">{ASPECT_NOTE[a.aspect]}. Progressed {nameOf(a.p).toLowerCase()} themes meet your natal {nameOf(a.n).toLowerCase()}{a.n === "Ascendant" || a.n === "Midheaven" ? " angle" : ""}.</p></article>))}</div>
                : <p className="mt-4 text-sm text-[var(--muted)]">No exact progressed aspects to your natal chart on this date. Look at the sign changes below to see what is coming.</p>}
            </section>
            <section aria-label="Upcoming sign changes">
              <h3 className="font-display text-2xl">Upcoming progressed sign changes</h3>
              <p className="mt-1 text-sm text-[var(--muted)]">Over the next 30 years. A progressed planet changing sign marks a new chapter in that part of your life.</p>
              <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[420px] text-sm">
                <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Date</th><th className="pr-3 font-normal">Age</th><th className="font-normal">Change</th></tr></thead>
                <tbody>{res.changes.map((c, i) => <tr key={i} className="border-t border-white/10"><td className="py-2 pr-3">{fmtD(c.date)}</td><td className="pr-3">{c.age.toFixed(1)}</td><td>Progressed {nameOf(c.body)} moves from {c.from} to {c.to}</td></tr>)}</tbody></table></div>
            </section>
            <p className="text-sm"><Link className="underline underline-offset-4" href="/birth-chart">Your natal birth chart</Link> · <Link className="underline underline-offset-4" href="/transit-calculator">Transits to your chart</Link> · <Link className="underline underline-offset-4" href="/solar-return-calculator">Solar return calculator</Link></p>
            <div className="no-print"><ReportCTA kinds={["soulmate", "marriage", "pastlife"]} title="Go deeper than the timing" /></div>
          </div>
        )}
      </div>
    </div>
  );
}
