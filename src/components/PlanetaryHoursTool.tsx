"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import CityInput, { type Geo } from "@/components/CityInput";
import { post } from "@/components/BirthFields";
import { GLYPH } from "@/lib/chartReading";

type R = { sunrise: string; sunset: string; nextSunrise: string; dayRuler: string; place: string; timezone: string; hours: { ruler: string; start: string; end: string; night: boolean }[] };
const USE: Record<string, string> = {
  Sun: "confidence, leadership, visibility", Moon: "home, emotions, intuition", Mars: "action, exercise, competition", Mercury: "writing, study, short trips, contracts",
  Jupiter: "growth, luck, big-picture plans", Venus: "love, beauty, money, socialising", Saturn: "discipline, long projects, boundaries",
};

export default function PlanetaryHoursTool() {
  const [date, setDate] = useState("");
  const [place, setPlace] = useState("");
  const [geo, setGeo] = useState<Geo | null>(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [res, setRes] = useState<R | null>(null);
  useEffect(() => { setDate(new Date().toISOString().slice(0, 10)); }, []);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr("");
    if (!geo) { setErr("Please pick your city from the list."); return; }
    setLoading(true);
    try { setRes(await post<R>("/api/planetary-hours", { date, geo })); } catch (e: any) { setErr(e.message); } finally { setLoading(false); }
  }
  const t = (iso: string) => new Date(iso).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: res?.timezone });
  const nowMs = Date.now();
  return (
    <div>
      <form onSubmit={submit} className="glass no-print grid gap-5 p-6 sm:grid-cols-2 sm:p-7" aria-label="Date and place">
        <label className="block"><span className="eyebrow">Date</span><input required type="date" min="1900-01-01" max="2100-12-31" className="field mt-2" value={date} onChange={(e) => setDate(e.target.value)} /></label>
        <label className="block"><span className="eyebrow">City</span><div className="mt-2"><CityInput value={place} onChange={setPlace} onGeo={setGeo} placeholder="Start typing, then pick your city" /></div></label>
        <div className="sm:col-span-2 flex flex-wrap items-center gap-4"><button className="btn btn-primary" disabled={loading}>{loading ? "Finding sunrise and sunset..." : "Show planetary hours"}</button><span className="text-xs text-[var(--muted)]">Free. No sign-up. Nothing saved.</span></div>
        {err && <p role="alert" className="sm:col-span-2 text-sm text-[#ff9aa8]">{err}</p>}
      </form>
      {res && (
        <div className="mt-8 space-y-6" aria-live="polite">
          <section className="glass p-6">
            <div className="eyebrow">{res.place || "Your city"}</div>
            <h3 className="font-display mt-2 text-2xl">{res.dayRuler} day</h3>
            <p className="mt-2 text-sm leading-relaxed">Sunrise {t(res.sunrise)}, sunset {t(res.sunset)}, next sunrise {t(res.nextSunrise)} (local time, {res.timezone}). Hours are one twelfth of the daylight or of the night, so they are not exactly 60 minutes.</p>
          </section>
          {(["day", "night"] as const).map((k) => (
            <section key={k}>
              <h3 className="font-display text-xl">{k === "day" ? "Day hours" : "Night hours"}</h3>
              <div className="mt-3 overflow-x-auto"><table className="w-full min-w-[420px] text-sm"><tbody>
                {res.hours.filter((h) => h.night === (k === "night")).map((h, i) => {
                  const cur = nowMs >= Date.parse(h.start) && nowMs < Date.parse(h.end);
                  return <tr key={i} className={`border-t border-white/10 ${cur ? "bg-white/10" : ""}`}><td className="py-2 pr-3 whitespace-nowrap">{t(h.start)} to {t(h.end)}</td><td className="pr-3"><span className="mr-1 text-[var(--gold)]" aria-hidden>{GLYPH[h.ruler]}</span>{h.ruler}{cur ? " (now)" : ""}</td><td className="text-[var(--muted)]">{USE[h.ruler]}</td></tr>;
                })}
              </tbody></table></div>
            </section>
          ))}
          <p className="text-sm"><Link className="underline underline-offset-4" href="/todays-sky">Today&apos;s sky</Link> · <Link className="underline underline-offset-4" href="/void-of-course-moon">Void-of-course Moon</Link></p>
        </div>
      )}
    </div>
  );
}
