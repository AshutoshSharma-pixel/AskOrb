"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { LocalTime } from "@/components/VocNow";

export type SkyFeed = {
  start: number; step: number; signs: string[]; slugs: string[];
  bodies: { key: string; glyph: string; lon: number[]; changes: { at: string; sign: string; retro: boolean }[] }[];
  phases: { name: string; at: string; sign: string }[];
};

const norm = (d: number) => ((d % 360) + 360) % 360;
const diff = (a: number, b: number) => { const d = norm(a - b); return d > 180 ? d - 360 : d; };
const HOUR = 3600000;
const PHASES = ["New Moon", "Waxing crescent", "First quarter", "Waxing gibbous", "Full Moon", "Waning gibbous", "Last quarter", "Waning crescent"];
const KEY: Record<string, string> = { Sun: "purpose", Moon: "mood", Mercury: "thinking", Venus: "affection", Mars: "drive", Jupiter: "growth", Saturn: "discipline", Uranus: "change", Neptune: "imagination", Pluto: "power" };
const ASPECTS: [number, string, string][] = [[0, "conjunct", "act as one"], [60, "sextile", "can help each other"], [90, "square", "pull against each other"], [120, "trine", "flow together"], [180, "opposite", "need balancing"]];
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

/** The sky right now, worked out from six-hourly positions so that a cached page still shows the current moment. */
export default function LiveSky({ feed, serverNow }: { feed: SkyFeed; serverNow: number }) {
  const [clock, setClock] = useState(serverNow);
  useEffect(() => {
    setClock(Date.now());
    const id = setInterval(() => setClock(Date.now()), 30000);
    return () => clearInterval(id);
  }, []);
  const last = feed.start + feed.step * (feed.bodies[0].lon.length - 1);
  const now = Math.min(Math.max(clock, feed.start + 12 * HOUR), last - 13 * HOUR);
  const lonAt = (v: number[], t: number) => {
    const x = (t - feed.start) / feed.step, i = Math.min(Math.max(Math.floor(x), 0), v.length - 2);
    return norm(v[i] + diff(v[i + 1], v[i]) * (x - i));
  };
  const rows = feed.bodies.map((b) => {
    const lon = lonAt(b.lon, now), speed = diff(lonAt(b.lon, now + 12 * HOUR), lonAt(b.lon, now - 12 * HOUR));
    const s = Math.floor(lon / 30), m = Math.floor((lon - s * 30) * 60);
    return { ...b, now: lon, sign: feed.signs[s], slug: feed.slugs[s], deg: Math.floor(m / 60), min: m % 60, retro: speed < 0, next: b.changes.find((c) => Date.parse(c.at) > now) };
  });
  const by = (k: string) => rows.find((r) => r.key === k)!;
  const sun = by("Sun"), moon = by("Moon"), angle = norm(moon.now - sun.now);
  const phase = PHASES[Math.floor(((angle + 22.5) % 360) / 45)], lit = Math.round(((1 - Math.cos((angle * Math.PI) / 180)) / 2) * 100);
  const planets = rows.filter((r) => KEY[r.key]);
  const retro = planets.filter((r) => r.retro && r.key !== "Sun" && r.key !== "Moon").map((r) => r.key);
  const aspects: { a: string; name: string; b: string; text: string; orb: number; applying: boolean }[] = [];
  planets.forEach((a, i) => planets.slice(i + 1).forEach((b) => {
    const gap = (t: number) => Math.abs(diff(lonAt(a.lon, t), lonAt(b.lon, t)));
    for (const [deg, name, text] of ASPECTS) {
      const orb = Math.abs(gap(now) - deg);
      if (orb <= 3) aspects.push({ a: a.key, name, b: b.key, text: `${cap(KEY[a.key])} and ${KEY[b.key]} ${text}.`, orb, applying: Math.abs(gap(now + (a.key === "Moon" || b.key === "Moon" ? HOUR / 4 : 6 * HOUR)) - deg) < orb });
    }
  }));
  aspects.sort((x, y) => x.orb - y.orb);
  const upcoming = rows.filter((r) => KEY[r.key] && r.key !== "Moon").flatMap((r) => r.changes.map((c) => ({ ...c, key: r.key }))).filter((c) => Date.parse(c.at) > now).sort((x, y) => Date.parse(x.at) - Date.parse(y.at)).slice(0, 6);
  const list = (x: string[]) => (x.length < 2 ? x.join("") : x.slice(0, -1).join(", ") + " and " + x[x.length - 1]);

  return (
    <div className="space-y-8">
      <section className="glass p-6" aria-label="Moon today">
        <div className="eyebrow">Right now</div>
        <div className="font-display mt-2 text-3xl">Moon in {moon.sign}, Sun in {sun.sign}</div>
        <p className="mt-2 text-sm text-[#d8d3e6]">
          The Moon is at {moon.deg}°{String(moon.min).padStart(2, "0")}′ {moon.sign}{moon.next ? <> and enters {moon.next.sign} on <LocalTime iso={moon.next.at} /></> : null}. Phase: <strong>{phase}</strong>, {lit}% lit.{" "}
          {retro.length ? `${list(retro)} ${retro.length > 1 ? "are" : "is"} retrograde.` : "No planet is retrograde."}
        </p>
        <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">{feed.phases.filter((p) => Date.parse(p.at) > now).slice(0, 4).map((p) => <li key={p.at}><strong>{p.name}</strong> in {p.sign}: <LocalTime iso={p.at} /></li>)}</ul>
      </section>
      <section aria-label="Planet positions">
        <h2 className="font-display text-2xl sm:text-3xl">Planet positions right now</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Body</th><th className="pr-3 font-normal">Sign</th><th className="pr-3 font-normal">Position</th><th className="pr-3 font-normal">Motion</th><th className="font-normal">Next sign change</th></tr></thead>
            <tbody>{rows.map((b) => (
              <tr key={b.key} className="border-t border-white/10"><td className="py-2 pr-3"><span className="mr-1 text-[var(--gold)]" aria-hidden>{b.glyph}</span>{b.key}</td>
                <td className="pr-3"><Link className="underline-offset-4 hover:underline" href={`/astrology/${b.slug}`}>{b.sign}</Link></td>
                <td className="pr-3">{b.deg}°{String(b.min).padStart(2, "0")}′</td><td className="pr-3 text-[var(--muted)]">{b.key === "North Node" ? "-" : b.retro ? "Retrograde ℞" : "Direct"}</td>
                <td className="text-[var(--muted)]">{b.next ? `${new Date(b.next.at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}, ${b.next.sign}` : "-"}</td></tr>))}</tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-[var(--muted)]">Positions for <LocalTime iso={new Date(now).toISOString()} />, refreshed every 30 seconds. Dates in the last column are in UTC. Tropical zodiac, Swiss Ephemeris.</p>
      </section>
      <section aria-label="Aspects right now">
        <h2 className="font-display text-2xl sm:text-3xl">Aspects right now</h2>
        {aspects.length ? <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[520px] text-sm">
          <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Aspect</th><th className="pr-3 font-normal">Orb</th><th className="pr-3 font-normal">Stage</th><th className="font-normal">In short</th></tr></thead>
          <tbody>{aspects.map((x) => <tr key={x.a + x.b} className="border-t border-white/10"><td className="py-2 pr-3">{x.a} {x.name} {x.b}</td><td className="pr-3">{x.orb.toFixed(1)}°</td><td className="pr-3">{x.applying ? "Building" : "Fading"}</td><td className="text-[var(--muted)]">{x.text}</td></tr>)}</tbody>
        </table></div> : <p className="mt-3 text-sm text-[#d8d3e6]">No major aspect is within 3° at the moment.</p>}
        <p className="mt-2 text-xs text-[var(--muted)]">Major aspects between the Sun, Moon and planets within 3° of exact, closest first.</p>
      </section>
      <section aria-label="Next sign changes">
        <h2 className="font-display text-2xl sm:text-3xl">Next planet sign changes</h2>
        <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">{upcoming.map((c) => <li key={c.key + c.at}><strong>{c.key}</strong> {c.retro ? "backs into" : "enters"} {c.sign}: <LocalTime iso={c.at} /></li>)}</ul>
      </section>
    </div>
  );
}
