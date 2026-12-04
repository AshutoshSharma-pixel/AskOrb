"use client";
import Link from "next/link";
import { useState } from "react";
import { post } from "@/components/BirthFields";
import { bySign } from "@/lib/zodiac";
import type { SignName } from "@/lib/chart";

type R = { sign: SignName; deg: number; min: number; cusp?: { from: SignName; to: SignName; at: string } };
const when = (iso: string) => new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "UTC" }) + " UTC";

export default function SunSignTool() {
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [res, setRes] = useState<R | null>(null);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setLoading(true);
    try { setRes(await post<R>("/api/sun-sign", { date })); } catch (e: any) { setErr(e.message); } finally { setLoading(false); }
  }
  const z = res ? bySign(res.sign) : null;
  return (
    <div>
      <form onSubmit={submit} className="glass no-print grid gap-5 p-6 sm:grid-cols-[1fr_auto] sm:items-end sm:p-7" aria-label="Date">
        <label className="block"><span className="eyebrow">Date of birth</span>
          <input required type="date" min="1900-01-01" max="2100-12-31" className="field mt-2" value={date} onChange={(e) => setDate(e.target.value)} /></label>
        <button className="btn btn-primary" disabled={loading}>{loading ? "Checking the sky..." : "Find my sun sign"}</button>
        <p className="text-xs text-[var(--muted)] sm:col-span-2">Only the date is needed. Free, no sign-up, nothing saved.</p>
        {err && <p role="alert" className="text-sm text-[#ff9aa8] sm:col-span-2">{err}</p>}
      </form>
      {res && z && (
        <div className="mt-8 space-y-4" aria-live="polite">
          <section className="glass p-6">
            <div className="eyebrow">Your sun sign</div>
            <div className="font-display mt-2 text-4xl"><span aria-hidden>{z.glyph}</span> {res.sign}</div>
            {!res.cusp && <div className="text-sm text-[var(--muted)]">The Sun was at {res.deg}°{String(res.min).padStart(2, "0")}′ {res.sign} at midday UTC on this date.</div>}
            <p className="mt-4 leading-relaxed">{z.sun}</p>
            <Link href={`/astrology/${z.slug}`} className="mt-3 inline-block text-sm text-[var(--gold)] underline-offset-4 hover:underline">{res.sign} in depth</Link>
          </section>
          {res.cusp && (
            <section className="glass p-6">
              <h3 className="font-display text-xl">You were born on the cusp</h3>
              <p className="mt-2 text-sm leading-relaxed">The Sun moved from {res.cusp.from} to {res.cusp.to} on this date, at {when(res.cusp.at)}. If you were born before that moment you are {res.cusp.from}; after it, {res.cusp.to}. Convert your birth time to UTC to check, or use the <Link className="underline underline-offset-4" href="/big-3">Big 3 calculator</Link> with your time and place, which does it for you.</p>
            </section>
          )}
          <p className="text-sm"><Link className="underline underline-offset-4" href="/big-3">Find your Moon and Rising sign too</Link> · <Link className="underline underline-offset-4" href="/birth-chart">Full birth chart</Link></p>
        </div>
      )}
    </div>
  );
}
