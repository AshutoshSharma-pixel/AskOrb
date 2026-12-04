"use client";
import Link from "next/link";
import { useState } from "react";
import { post } from "@/components/BirthFields";
import type { SaturnResult } from "@/lib/toolTypes";

const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const ORD = ["", "First", "Second", "Third"];

export type ReturnPlanet = "Saturn" | "Jupiter" | "Chiron" | "North Node";
const GUIDE: Record<ReturnPlanet, string> = { Saturn: "/guides/saturn-return-astrology", Jupiter: "", Chiron: "", "North Node": "/guides/north-node-astrology-soul-purpose" };
export default function SaturnReturnTool({ planet = "Saturn" }: { planet?: ReturnPlanet }) {
  const label = planet === "North Node" ? "Nodal" : planet;
  const body = planet === "North Node" ? "North Node" : planet;
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [res, setRes] = useState<SaturnResult | null>(null);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setLoading(true);
    try { setRes(await post<SaturnResult>("/api/saturn-return", { date, planet })); } catch (e: any) { setErr(e.message); } finally { setLoading(false); }
  }
  const now = Date.now();
  const status = (r: SaturnResult["returns"][number]) => {
    const first = Date.parse(r.passes[0].date), last = Date.parse(r.passes[r.passes.length - 1].date);
    const window = 365.25 * 86400000;
    if (now > last + window / 2) return "Completed";
    if (now >= first - window && now <= last + window / 2) return "Happening now or very close";
    return "Ahead of you";
  };
  return (
    <div>
      <form onSubmit={submit} className="glass no-print grid gap-5 p-6 sm:grid-cols-[1fr_auto] sm:items-end sm:p-7" aria-label="Birth date">
        <label className="block"><span className="eyebrow">Birth date</span>
          <input required type="date" min="1900-01-01" max={new Date().toISOString().slice(0, 10)} className="field mt-2" value={date} onChange={(e) => setDate(e.target.value)} /></label>
        <button className="btn btn-primary" disabled={loading}>{loading ? `Finding your ${label} returns...` : `Find my ${label} return`}</button>
        <p className="text-xs text-[var(--muted)] sm:col-span-2">Only your birth date is needed. Free, no sign-up, nothing saved.</p>
        {err && <p role="alert" className="text-sm text-[#ff9aa8] sm:col-span-2">{err}</p>}
      </form>
      {res && (
        <div className="mt-10 space-y-6" aria-live="polite">
          <p className="text-sm text-[var(--muted)]">Your natal {body} is at {res.natal.deg}°{String(res.natal.min).padStart(2, "0")}′ {res.natal.sign}{res.natal.retro ? " (retrograde at birth)" : ""}. A {label.toLowerCase() === "nodal" ? "nodal" : label} return happens each time the transiting {body} reaches that exact degree again. Dates are accurate to about a day and shown in UTC.</p>
          {res.returns.map((r) => (
            <section key={r.n} className="glass p-6">
              <div className="eyebrow">{ORD[r.n] ?? `${r.n}th`} {label} return · about age {r.approxAge}</div>
              <h3 className="font-display mt-2 text-2xl">{fmt(r.passes[0].date)}{r.passes.length > 1 ? ` to ${fmt(r.passes[r.passes.length - 1].date)}` : ""}</h3>
              <p className="mt-1 text-sm text-[#e6c77a]">{status(r)}</p>
              {r.passes.length > 1 ? (
                <>
                  <p className="mt-3 text-sm leading-relaxed">{body} turns retrograde during this return, so it crosses your natal degree {r.passes.length} times:</p>
                  <ul className="mt-2 space-y-1 text-sm">{r.passes.map((p, i) => <li key={i}>{fmt(p.date)} (age {p.ageYears.toFixed(1)}), {body} moving {p.retro ? "backward (retrograde)" : "forward (direct)"}</li>)}</ul>
                </>
              ) : <p className="mt-3 text-sm leading-relaxed">{body} crosses your natal degree once, at age {r.passes[0].ageYears.toFixed(1)}.</p>}
            </section>
          ))}
          <p className="text-sm">{GUIDE[planet] && <><Link className="underline underline-offset-4" href={GUIDE[planet]}>What this return means</Link> · </>}<Link className="underline underline-offset-4" href="/birth-chart">See your full birth chart</Link> · <Link className="underline underline-offset-4" href="/transit-calculator">Check today&apos;s transits to your chart</Link></p>
        </div>
      )}
    </div>
  );
}
