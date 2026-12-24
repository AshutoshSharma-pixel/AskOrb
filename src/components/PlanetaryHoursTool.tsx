"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import CityInput, { type Geo } from "@/components/CityInput";
import { post } from "@/components/BirthFields";
import { GLYPH } from "@/lib/chartReading";

type Hour = { ruler: string; start: string; end: string; night: boolean };
type R = { sunrise: string; sunset: string; nextSunrise: string; dayRuler: string; date: string; early: boolean; mode: "now" | "time" | "date"; focus: string | null; place: string; timezone: string; hours: Hour[] };
const USE: Record<string, string> = {
  Sun: "confidence, leadership, visibility", Moon: "home, emotions, intuition", Mars: "action, exercise, competition", Mercury: "writing, study, short trips, contracts",
  Jupiter: "growth, luck, big-picture plans", Venus: "love, beauty, money, socialising", Saturn: "discipline, long projects, boundaries",
};
const BIRTH: Record<string, string> = {
  Sun: "a wish to be seen and to lead", Moon: "sensitivity and a strong memory", Mars: "directness and a quick start", Mercury: "curiosity and a need to talk things through",
  Jupiter: "optimism and generosity", Venus: "charm and a feel for beauty", Saturn: "seriousness and staying power",
};
const GOALS: [string, string[]][] = [["Love and dating", ["Venus", "Moon"]], ["Money", ["Jupiter", "Venus"]], ["Job interview", ["Sun", "Mercury", "Jupiter"]], ["Study and writing", ["Mercury"]], ["Exercise", ["Mars"]], ["Rest and home", ["Moon"]], ["Hard, focused work", ["Saturn"]]];

export default function PlanetaryHoursTool() {
  const [date, setDate] = useState("");
  const [touched, setTouched] = useState(false);
  const [time, setTime] = useState("");
  const [place, setPlace] = useState("");
  const [geo, setGeo] = useState<Geo | null>(null);
  const [here, setHere] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [res, setRes] = useState<R | null>(null);
  const [goal, setGoal] = useState(0);
  const [nowMs, setNowMs] = useState(0);
  useEffect(() => {
    setDate(new Date().toLocaleDateString("en-CA"));
    setNowMs(Date.now());
    const id = setInterval(() => setNowMs(Date.now()), 20000);
    return () => clearInterval(id);
  }, []);
  async function run(g: Geo) {
    setErr(""); setLoading(true);
    try { const r = await post<R>("/api/planetary-hours", { date: touched ? date : "today", time: time || undefined, geo: g }); setNowMs(Date.now()); setRes(r); } catch (e: any) { setErr(e.message); } finally { setLoading(false); }
  }
  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!geo) { setErr("Please pick your city from the list."); return; }
    run(geo);
  }
  function locate() {
    setErr("");
    if (!navigator.geolocation) { setErr("Your browser cannot share a location. Please pick a city instead."); return; }
    navigator.geolocation.getCurrentPosition((p) => {
      const g = { label: "Your location", lat: Math.round(p.coords.latitude * 100) / 100, lon: Math.round(p.coords.longitude * 100) / 100, timezone: Intl.DateTimeFormat().resolvedOptions().timeZone };
      setGeo(g); setHere(true); run(g);
    }, () => setErr("We could not get your location. Please pick a city instead."), { timeout: 10000, maximumAge: 600000 });
  }
  const t = (iso: string) => new Date(iso).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: res?.timezone });
  const mark = !res ? null : res.mode === "time" ? Date.parse(res.focus!) : res.mode === "now" ? nowMs : null;
  const at = (h: Hour) => mark !== null && mark >= Date.parse(h.start) && mark < Date.parse(h.end);
  const i = res ? res.hours.findIndex(at) : -1, cur = res && i >= 0 ? res.hours[i] : null, next = res && i >= 0 ? res.hours[i + 1] : undefined;
  const len = (h: Hour) => Math.round((Date.parse(h.end) - Date.parse(h.start)) / 60000);
  const good = res ? res.hours.filter((h) => GOALS[goal][1].includes(h.ruler) && (res.mode !== "now" || Date.parse(h.end) > nowMs)) : [];
  return (
    <div>
      <form onSubmit={submit} className="glass no-print grid gap-5 p-6 sm:grid-cols-2 sm:p-7" aria-label="Date and place">
        <div className="sm:col-span-2"><span className="eyebrow">City</span>
          {here ? <p className="mt-2 text-sm">Using your location. <button type="button" className="underline underline-offset-4" onClick={() => { setHere(false); setGeo(null); setPlace(""); }}>Choose a city instead</button></p>
            : <><div className="mt-2"><CityInput value={place} onChange={setPlace} onGeo={setGeo} placeholder="Start typing, then pick your city" /></div>
              <button type="button" onClick={locate} disabled={loading} className="mt-2 text-sm underline underline-offset-4">Use my location</button></>}
        </div>
        <label className="block"><span className="eyebrow">Date</span><input required type="date" min="1900-01-01" max="2100-12-31" className="field mt-2" value={date} onChange={(e) => { setTouched(true); setDate(e.target.value); }} /></label>
        <label className="block"><span className="eyebrow">Time (optional, for a birth hour)</span><input type="time" className="field mt-2" value={time} onChange={(e) => setTime(e.target.value)} /></label>
        <div className="sm:col-span-2 flex flex-wrap items-center gap-4"><button className="btn btn-primary" disabled={loading}>{loading ? "Finding sunrise and sunset..." : "Show planetary hours"}</button><span className="text-xs text-[var(--muted)]">Free. No sign-up. Nothing saved.</span></div>
        {err && <p role="alert" className="sm:col-span-2 text-sm text-[#ff9aa8]">{err}</p>}
      </form>
      {res && (
        <div className="mt-8 space-y-6" aria-live="polite">
          <section className="glass p-6">
            <div className="eyebrow">{res.place || "Your city"}</div>
            {cur ? <h3 className="font-display mt-2 text-3xl"><span className="mr-2 text-[var(--gold)]" aria-hidden>{GLYPH[cur.ruler]}</span>{res.mode === "now" ? `It is a ${cur.ruler} hour now` : `${cur.ruler} hour`}</h3>
              : <h3 className="font-display mt-2 text-3xl">Day of {res.dayRuler === "Sun" || res.dayRuler === "Moon" ? "the " : ""}{res.dayRuler}</h3>}
            {cur && <p className="mt-2 text-sm leading-relaxed text-[#d8d3e6]">
              {res.mode === "now" ? <>Until {t(cur.end)}, {Math.max(1, Math.ceil((Date.parse(cur.end) - nowMs) / 60000))} minutes from now. Traditionally good for {USE[cur.ruler]}.{next ? ` Next is a ${next.ruler} hour, from ${t(next.start)} to ${t(next.end)}.` : ""}</>
                : <>{t(cur.start)} to {t(cur.end)}, hour {(i % 12) + 1} of the {cur.night ? "night" : "day"}, on a day ruled by {res.dayRuler === "Sun" || res.dayRuler === "Moon" ? "the " : ""}{res.dayRuler}. If this is a birth time, tradition links it with {BIRTH[cur.ruler]}.</>}
            </p>}
            {res.early && <p className="mt-2 text-sm leading-relaxed text-[#d8d3e6]">It is before sunrise, so these hours still belong to the previous planetary day.</p>}
            {res.mode === "now" && !cur && <p className="mt-2 text-sm">A new planetary day has begun. Press the button again to update.</p>}
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">Planetary day of {new Date(res.date + "T12:00:00Z").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}. Sunrise {t(res.sunrise)}, sunset {t(res.sunset)}, next sunrise {t(res.nextSunrise)} ({res.timezone}). A day hour lasts {len(res.hours[0])} minutes and a night hour {len(res.hours[12])}.</p>
          </section>
          <section aria-label="Best hours for your plan">
            <h3 className="font-display text-xl">Best hours for your plan</h3>
            <div className="no-print mt-3 flex flex-wrap gap-2 text-sm">{GOALS.map(([g], k) => <button key={g} type="button" aria-pressed={k === goal} onClick={() => setGoal(k)} className={`rounded-full border px-3 py-1 ${k === goal ? "border-white/60 bg-white/10" : "border-white/15 hover:border-white/40"}`}>{g}</button>)}</div>
            {good.length ? <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">{good.map((h) => <li key={h.start}><strong>{t(h.start)} to {t(h.end)}</strong>: {h.ruler}</li>)}</ul> : <p className="mt-3 text-sm">No more of these hours before the next sunrise.</p>}
          </section>
          {(["day", "night"] as const).map((k) => (
            <section key={k}>
              <h3 className="font-display text-xl">{k === "day" ? "Day hours" : "Night hours"}</h3>
              <div className="mt-3 overflow-x-auto"><table className="w-full min-w-[420px] text-sm"><tbody>
                {res.hours.filter((h) => h.night === (k === "night")).map((h, n) => <tr key={h.start} className={`border-t border-white/10 ${at(h) ? "bg-white/10" : ""}`}><td className="py-2 pr-3 text-[var(--muted)]">{n + 1}</td><td className="pr-3 whitespace-nowrap">{t(h.start)} to {t(h.end)}</td><td className="pr-3"><span className="mr-1 text-[var(--gold)]" aria-hidden>{GLYPH[h.ruler]}</span>{h.ruler}{at(h) ? (res.mode === "now" ? " (now)" : " (your time)") : ""}</td><td className="text-[var(--muted)]">{USE[h.ruler]}</td></tr>)}
              </tbody></table></div>
            </section>
          ))}
          <p className="text-sm"><Link className="underline underline-offset-4" href="/todays-sky">Today&apos;s sky</Link> · <Link className="underline underline-offset-4" href="/void-of-course-moon">Void-of-course Moon</Link></p>
        </div>
      )}
    </div>
  );
}
