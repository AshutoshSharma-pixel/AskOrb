"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import BirthFields, { emptyBirth, payload, post, type BirthForm } from "@/components/BirthFields";
import ReportCTA from "@/components/ReportCTA";
import { bySign } from "@/lib/zodiac";
import { nameOf } from "@/lib/chartReading";
import type { SynastryResult } from "@/lib/toolTypes";

export default function SynastryTool() {
  const [a, setA] = useState<BirthForm>(emptyBirth);
  const [b, setB] = useState<BirthForm>(emptyBirth);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [res, setRes] = useState<SynastryResult | null>(null);
  const out = useRef<HTMLDivElement>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setLoading(true);
    try {
      setRes(await post<SynastryResult>("/api/synastry", { a: payload(a), b: payload(b) }));
      setTimeout(() => out.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
    } catch (e: any) { setErr(e.message); } finally { setLoading(false); }
  }
  const slug = (s?: string) => (s ? bySign(s as any).slug : "");
  return (
    <div>
      <form onSubmit={submit} className="glass no-print grid gap-8 p-6 sm:p-7" aria-label="Two birth charts">
        <BirthFields value={a} onChange={setA} title="Person 1" />
        <BirthFields value={b} onChange={setB} title="Person 2" />
        <div className="flex flex-wrap items-center gap-4">
          <button className="btn btn-primary" disabled={loading}>{loading ? "Comparing the charts..." : "Check our compatibility"}</button>
          <span className="text-xs text-[var(--muted)]">Free. No sign-up. Birth details are used to calculate and are not saved.</span>
        </div>
        {err && <p role="alert" className="text-sm text-[#ff9aa8]">{err}</p>}
      </form>
      <div ref={out} className="scroll-mt-28" aria-live="polite">
        {res && (
          <div className="mt-10 space-y-10">
            <div className="grid gap-4 sm:grid-cols-2">
              {res.people.map((p) => (
                <div key={p.label} className="glass p-5">
                  <div className="eyebrow">{p.label}</div>
                  <div className="mt-2 text-sm text-[var(--muted)]">{p.date}{p.time ? ` ${p.time}` : ""}, {p.place}</div>
                  <ul className="mt-3 space-y-1 text-sm">
                    <li>Sun: <Link className="underline underline-offset-4" href={`/astrology/${slug(p.sun)}`}>{p.sun}</Link></li>
                    <li>Moon: <Link className="underline underline-offset-4" href={`/astrology/${slug(p.moon)}`}>{p.moon}</Link>{p.moonApprox ? " (approximate, no birth time)" : ""}</li>
                    <li>Rising: {p.rising ? <Link className="underline underline-offset-4" href={`/astrology/${slug(p.rising)}`}>{p.rising}</Link> : "needs a birth time"}</li>
                  </ul>
                </div>
              ))}
            </div>

            <section className="glass p-6" aria-label="Compatibility indicator">
              <div className="eyebrow">Compatibility indicator</div>
              <div className="font-display mt-2 text-5xl">{res.overall}<span className="text-2xl text-[var(--muted)]">/100</span></div>
              <p className="mt-2 text-sm text-[var(--muted)]">A rule-based summary of how the two charts connect, not a prediction. Every number below comes from the aspects listed under it, so you can see exactly why.</p>
              <div className="mt-5 space-y-4">
                {res.cats.map((c) => (
                  <div key={c.key}>
                    <div className="flex justify-between text-sm"><span>{c.label}</span><span>{c.score}</span></div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-white/10" role="img" aria-label={`${c.label} ${c.score} out of 100`}><div className="h-full rounded-full bg-[var(--gold)]" style={{ width: `${c.score}%` }} /></div>
                  </div>
                ))}
              </div>
              {res.timeNote && <p className="mt-4 text-xs text-[#e6c77a]">At least one birth time is missing, so the Moon and the angles (Rising sign, Midheaven) count for less. Add both times for the most accurate comparison.</p>}
            </section>

            <section aria-label="Strongest links">
              <h3 className="font-display text-2xl">The strongest links between your charts</h3>
              <div className="mt-4 space-y-3">
                {res.aspects.slice(0, 10).map((x, i) => (
                  <article key={i} className="glass p-5">
                    <h4 className="font-display text-lg">Person 1&apos;s {nameOf(x.a)} {x.aspect} Person 2&apos;s {nameOf(x.b)} <span className="text-sm text-[var(--muted)]">· orb {x.orb.toFixed(1)}° · {x.tone}</span></h4>
                    <p className="mt-2 text-sm leading-relaxed">{x.text}{x.approx ? " (Moon position approximate without a birth time.)" : ""}</p>
                  </article>
                ))}
              </div>
            </section>

            {res.markers.length > 0 && (
              <section className="glass p-6" aria-label="Deep-connection markers">
                <h3 className="font-display text-2xl">Deeper connection markers</h3>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed">{res.markers.map((m) => <li key={m}>{m}</li>)}</ul>
              </section>
            )}

            <section className="glass p-6" aria-label="Composite chart">
              <h3 className="font-display text-2xl">Your relationship as its own chart</h3>
              <p className="mt-2 text-sm leading-relaxed">The composite chart takes the midpoint of each pair of planets and describes the relationship itself. Composite Sun: <strong>{res.composite.sun}</strong> (the purpose of the bond). Composite Moon: <strong>{res.composite.moon}</strong> (its emotional climate){res.composite.rising ? <>. Composite Rising: <strong>{res.composite.rising}</strong> (how it shows up to others)</> : ". Composite Rising needs both birth times"}.</p>
            </section>

            <div className="no-print"><ReportCTA kinds={["compat", "soulmate", "marriage"]} title="Read the two of you in full" sub="The free result shows the links. The Compatibility Report writes them up as one reading of your relationship." /></div>
          </div>
        )}
      </div>
    </div>
  );
}
