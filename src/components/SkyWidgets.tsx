import Link from "next/link";
import { retrogradePeriods, skyNow, pos, phasesBetween, voidOfCourse, eclipsesBetween, type PlanetKey } from "@/lib/astroTools";
import { GLYPH, PHASE_TEXT } from "@/lib/chartReading";
import { bySign } from "@/lib/zodiac";
import VocNow, { LocalTime } from "@/components/VocNow";

const dt = (iso: string, withTime = false) => new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "long", year: "numeric", ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}), timeZone: "UTC" }) + (withTime ? " UTC" : "");
const d0 = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export function MercuryRetroWidget() {
  const now = new Date(), y = now.getUTCFullYear();
  const periods = retrogradePeriods("Mercury", y, y + 2, true);
  const speed = pos("Mercury", now).speed;
  const cur = periods.find((p) => Date.parse(p.start) <= now.getTime() && now.getTime() <= Date.parse(p.end));
  const next = periods.find((p) => Date.parse(p.start) > now.getTime());
  const shadow = !cur && periods.find((p) => Date.parse(p.preShadow!) <= now.getTime() && now.getTime() < Date.parse(p.start));
  const post = !cur && periods.find((p) => Date.parse(p.end) <= now.getTime() && now.getTime() <= Date.parse(p.postShadow!));
  return (
    <div className="space-y-8">
      <section className="glass p-6" aria-label="Status today">
        <div className="eyebrow">Today, {d0(now.toISOString())}</div>
        <div className="font-display mt-2 text-4xl">{speed < 0 ? "Yes, Mercury is retrograde" : "No, Mercury is direct"}</div>
        <p className="mt-3 text-sm leading-relaxed text-[#d8d3e6]">
          {cur ? `The current retrograde runs from ${dt(cur.start)} to ${dt(cur.end)}, from ${cur.startDeg}° ${cur.startSign} back to ${cur.endDeg}° ${cur.endSign}.`
            : shadow ? `Mercury is in the pre-shadow of the retrograde that begins on ${dt(shadow.start)}.`
            : post ? `Mercury turned direct on ${dt(post.end)} and is in the post-shadow until ${dt(post.postShadow!)}.`
            : next ? `The next retrograde begins on ${dt(next.start)} in ${next.startSign} and ends on ${dt(next.end)}.` : ""}
        </p>
      </section>
      <section aria-label="Retrograde dates">
        <h2 className="font-display text-2xl sm:text-3xl">Mercury retrograde dates, {y} to {y + 2}</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Retrograde starts</th><th className="pr-3 font-normal">Retrograde ends</th><th className="pr-3 font-normal">Signs</th><th className="font-normal">Shadow period</th></tr></thead>
            <tbody>{periods.map((p) => (
              <tr key={p.start} className="border-t border-white/10 align-top">
                <td className="py-2 pr-3">{dt(p.start)}</td><td className="pr-3">{dt(p.end)}</td>
                <td className="pr-3">{p.startDeg}° {p.startSign} to {p.endDeg}° {p.endSign}</td>
                <td className="text-[var(--muted)]">{d0(p.preShadow!)} to {d0(p.postShadow!)}</td></tr>))}</tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-[var(--muted)]">Dates are in UTC and can differ by a day in your time zone. Calculated with the Swiss Ephemeris, tropical zodiac.</p>
      </section>
    </div>
  );
}

export function RetroCalendarWidget() {
  const now = new Date(), y = now.getUTCFullYear();
  const planets: PlanetKey[] = ["Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"];
  const all = planets.flatMap((pl) => retrogradePeriods(pl, y, y + 2).map((p) => ({ pl, ...p })));
  const cur = all.filter((p) => Date.parse(p.start) <= now.getTime() && now.getTime() < Date.parse(p.end));
  const next = all.flatMap((p) => [{ pl: p.pl, at: p.start, to: "retrograde", sign: p.startSign }, { pl: p.pl, at: p.end, to: "direct", sign: p.endSign }])
    .filter((e) => Date.parse(e.at) > now.getTime()).sort((m, n) => Date.parse(m.at) - Date.parse(n.at)).slice(0, 3);
  return (
    <div className="space-y-8">
      <section className="glass p-6" aria-label="Retrograde right now">
        <div className="eyebrow">Today, {d0(now.toISOString())}</div>
        <h2 className="font-display mt-2 text-3xl">{cur.length === 0 ? "No planets are retrograde right now" : `${cur.length} ${cur.length === 1 ? "planet is" : "planets are"} retrograde right now`}</h2>
        {cur.length > 0 && <ul className="mt-3 space-y-1 text-sm text-[#d8d3e6]">{cur.map((p) => <li key={p.pl}><strong>{p.pl} retrograde</strong>, {d0(p.start)} to {d0(p.end)}, {p.startSign === p.endSign ? `in ${p.startSign}` : `from ${p.startSign} back to ${p.endSign}`}</li>)}</ul>}
        <p className="mt-4 text-sm text-[var(--muted)]">Coming up: {next.map((e) => `${e.pl} turns ${e.to} in ${e.sign} on ${d0(e.at)}`).join("; ")}.</p>
      </section>
      {planets.map((pl) => {
        const rows = retrogradePeriods(pl, y, y + 2);
        const retroNow = pos(pl, now).speed < 0;
        return (
          <section key={pl} aria-label={`${pl} retrograde dates`} className="glass p-5">
            <h2 className="font-display text-xl"><span className="mr-2 text-[var(--gold)]" aria-hidden>{GLYPH[pl]}</span>{pl} {retroNow ? <span className="text-sm text-[#e6c77a]">· retrograde now</span> : null}</h2>
            <table className="mt-3 w-full text-sm"><tbody>
              {rows.length === 0 && <tr><td className="py-1.5 text-[var(--muted)]">No retrograde in this period.</td></tr>}
              {rows.map((p) => <tr key={p.start} className="border-t border-white/10"><td className="py-1.5 pr-3">{d0(p.start)} to {d0(p.end)}</td><td className="text-[var(--muted)]">{p.startDeg}° {p.startSign} to {p.endDeg}° {p.endSign}</td></tr>)}
            </tbody></table>
          </section>
        );
      })}
      <p className="text-xs text-[var(--muted)]">Dates are in UTC. Calculated with the Swiss Ephemeris. See the <Link className="underline underline-offset-4" href="/mercury-retrograde">Mercury retrograde page</Link> for shadow periods.</p>
    </div>
  );
}

export function SkyWidget() {
  const s = skyNow(new Date());
  const moonSign = bySign(s.moon.sign);
  return (
    <div className="space-y-8">
      <section className="glass p-6" aria-label="Moon today">
        <div className="eyebrow">Moon today</div>
        <div className="font-display mt-2 text-3xl"><span aria-hidden>{moonSign.glyph}</span> Moon in {s.moon.sign}</div>
        <p className="mt-2 text-sm text-[#d8d3e6]">{s.moon.deg}°{String(s.moon.min).padStart(2, "0")}′. It moves into the next sign on {dt(s.nextMoonSign, true)}. Phase: <strong>{s.phase.name}</strong>, {s.phase.illumination}% lit. People born under this phase are described as {PHASE_TEXT[s.phase.name]}.</p>
        <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">{s.phases.map((p) => <li key={p.name}><strong>{p.name}</strong>: {dt(p.at, true)}</li>)}</ul>
      </section>
      <section aria-label="Planet positions">
        <h2 className="font-display text-2xl sm:text-3xl">Planet positions right now</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[420px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Body</th><th className="pr-3 font-normal">Sign</th><th className="pr-3 font-normal">Position</th><th className="font-normal">Motion</th></tr></thead>
            <tbody>{s.bodies.map((b) => (
              <tr key={b.key} className="border-t border-white/10"><td className="py-2 pr-3"><span className="mr-1 text-[var(--gold)]" aria-hidden>{GLYPH[b.key]}</span>{b.key}</td>
                <td className="pr-3"><Link className="underline-offset-4 hover:underline" href={`/astrology/${bySign(b.sign).slug}`}>{b.sign}</Link></td>
                <td className="pr-3">{b.deg}°{String(b.min).padStart(2, "0")}′</td><td className="text-[var(--muted)]">{b.retro ? "Retrograde ℞" : b.retro === false ? "Direct" : "-"}</td></tr>))}</tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-[var(--muted)]">Updated hourly. Times in UTC. Tropical zodiac. Calculated with the Swiss Ephemeris.</p>
      </section>
    </div>
  );
}

export function MoonPhasesWidget() {
  const now = new Date(), sky = skyNow(now);
  const ev = phasesBetween(now, 12);
  const full = ev.filter((e) => e.name === "Full Moon"), nw = ev.filter((e) => e.name === "New Moon");
  const NAME: Record<string, string> = { "Full Moon": "Full Moon", "New Moon": "New Moon" };
  const COMMON: Record<string, string> = { "New Moon": "New Moon", "Waxing Crescent": "Waxing crescent", "First Quarter": "First quarter", "Waxing Gibbous": "Waxing gibbous", "Full Moon": "Full Moon", Disseminating: "Waning gibbous", "Last Quarter": "Last quarter", Balsamic: "Waning crescent" };
  const USE: Record<string, string> = {
    "New Moon": "choosing one intention and starting quietly", "Waxing Crescent": "taking a first small step", "First Quarter": "making a decision and dealing with the first obstacle", "Waxing Gibbous": "refining and practising",
    "Full Moon": "seeing results, celebrating and being honest", Disseminating: "sharing what you learned and saying thank you", "Last Quarter": "cutting back and letting go", Balsamic: "finishing, tidying and resting",
  };
  return (
    <div className="space-y-8">
      <section className="glass p-6" aria-label="Moon tonight">
        <div className="eyebrow">Moon today</div>
        <div className="font-display mt-2 text-3xl">{COMMON[sky.phase.name] ?? sky.phase.name}, {sky.phase.illumination}% lit</div>
        <p className="mt-2 text-sm text-[#d8d3e6]">The Moon is in {sky.moon.sign} at {sky.moon.deg}°. The next New Moon is {nw[0] ? `on ${dt(nw[0].at, true)} in ${nw[0].sign}` : "later"} and the next Full Moon is {full[0] ? `on ${dt(full[0].at, true)} in ${full[0].sign}` : "later"}.{USE[sky.phase.name] ? ` This phase is traditionally used for ${USE[sky.phase.name]}.` : ""}</p>
      </section>
      {[["Full Moon dates", full], ["New Moon dates", nw]].map(([title, rows]) => (
        <section key={title as string} aria-label={title as string}>
          <h2 className="font-display text-2xl sm:text-3xl">{title as string}, next 12 months</h2>
          <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[420px] text-sm"><tbody>
            {(rows as typeof ev).map((e) => <tr key={e.at} className="border-t border-white/10"><td className="py-2 pr-3">{dt(e.at, true)}</td><td className="text-[var(--muted)]">{NAME[e.name]} at {e.deg}° {e.sign}</td></tr>)}
          </tbody></table></div>
        </section>
      ))}
      <section aria-label="All phases">
        <h2 className="font-display text-2xl sm:text-3xl">All Moon phases, next 3 months</h2>
        <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[420px] text-sm"><tbody>
          {ev.filter((e) => Date.parse(e.at) < now.getTime() + 92 * 86400000).map((e) => <tr key={e.at} className="border-t border-white/10"><td className="py-2 pr-3">{dt(e.at, true)}</td><td className="pr-3">{e.name}</td><td className="text-[var(--muted)]">{e.deg}° {e.sign}</td></tr>)}
        </tbody></table></div>
        <p className="mt-2 text-xs text-[var(--muted)]">Times in UTC, so the date can differ by a day in your time zone. Calculated with the Swiss Ephemeris, tropical zodiac. Updated hourly.</p>
      </section>
    </div>
  );
}

export function VocWidget() {
  const now = new Date(), nowMs = now.getTime();
  const all = voidOfCourse(now, 366);
  const soon = all.filter((p) => Date.parse(p.start) < nowMs + 14 * 86400000);
  const months: [string, typeof all][] = [];
  for (const p of all) {
    const m = new Date(p.start).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
    const last = months[months.length - 1];
    if (last && last[0] === m) last[1].push(p); else months.push([m, [p]]);
  }
  const len = (p: { start: string; end: string }) => { const min = Math.round((Date.parse(p.end) - Date.parse(p.start)) / 60000); return min < 60 ? `${min} min` : `${Math.floor(min / 60)} h ${min % 60} min`; };
  const table = (rows: typeof all) => (
    <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[680px] text-sm">
      <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Void starts</th><th className="pr-3 font-normal">Void ends</th><th className="pr-3 font-normal">Length</th><th className="pr-3 font-normal">Moon sign</th><th className="font-normal">Last aspect</th></tr></thead>
      <tbody>{rows.map((p) => <tr key={p.start} className="border-t border-white/10"><td className="py-2 pr-3"><LocalTime iso={p.start} /></td><td className="pr-3"><LocalTime iso={p.end} /></td><td className="pr-3">{len(p)}</td><td className="pr-3">{p.fromSign} to {p.toSign}</td><td className="text-[var(--muted)]">{p.lastAspect}</td></tr>)}</tbody></table></div>
  );
  return (
    <div className="space-y-8">
      <section className="glass p-6" aria-label="Status now">
        <div className="eyebrow">Is the Moon void of course right now?</div>
        <VocNow rows={all.slice(0, 12).map(({ start, end, toSign }) => ({ start, end, toSign }))} serverNow={nowMs} />
      </section>
      <section aria-label="Void of course times">
        <h2 className="font-display text-2xl sm:text-3xl">Void-of-course Moon times, next 14 days</h2>
        {table(soon)}
        <p className="mt-2 text-xs text-[var(--muted)]">Times switch to your own time zone when the page loads. The Moon is void of course from its last exact major aspect (conjunction, sextile, square, trine or opposition) to the Sun, Mercury, Venus, Mars, Jupiter, Saturn, Uranus, Neptune or Pluto until it enters the next sign. Calculated with the Swiss Ephemeris, tropical zodiac.</p>
      </section>
      <section aria-label="Void of course calendar for the next 12 months">
        <h2 className="font-display text-2xl sm:text-3xl">Void-of-course calendar, next 12 months</h2>
        <div className="mt-4 space-y-2">{months.map(([m, rows]) => <details key={m} className="glass p-4"><summary className="cursor-pointer">{m} <span className="text-sm text-[var(--muted)]">({rows.length})</span></summary>{table(rows)}</details>)}</div>
      </section>
    </div>
  );
}

export function EclipseWidget() {
  const y = new Date().getUTCFullYear(), rows = eclipsesBetween(y, y + 3), nowMs = Date.now();
  const upcoming = rows.filter((r) => Date.parse(r.at) > nowMs);
  const nextOf = (k: "Solar" | "Lunar") => upcoming.find((r) => r.kind === k);
  const other = upcoming[0] && nextOf(upcoming[0].kind === "Solar" ? "Lunar" : "Solar");
  const days = upcoming[0] ? Math.round((Date.parse(upcoming[0].at) - nowMs) / 86400000) : 0;
  return (
    <div className="space-y-8">
      <section className="glass p-6" aria-label="Next eclipse">
        <div className="eyebrow">Next eclipse</div>
        {upcoming[0] && <><div className="font-display mt-2 text-3xl">{upcoming[0].type} {upcoming[0].kind.toLowerCase()} eclipse</div>
        <p className="mt-2 text-sm text-[#d8d3e6]">{dt(upcoming[0].at, true)}, at {upcoming[0].deg}° {upcoming[0].sign}{days > 1 ? `, in ${days} days` : ""}.{other ? ` The next ${other.kind.toLowerCase()} eclipse is ${other.type.toLowerCase()}, on ${dt(other.at)} at ${other.deg}° ${other.sign}.` : ""}</p></>}
      </section>
      <section aria-label="Eclipse dates">
        <h2 className="font-display text-2xl sm:text-3xl">Eclipse dates, {y} to {y + 3}</h2>
        <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[520px] text-sm">
          <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Date (peak, UTC)</th><th className="pr-3 font-normal">Eclipse</th><th className="font-normal">Zodiac position</th></tr></thead>
          <tbody>{rows.map((r) => <tr key={r.at} className={`border-t border-white/10 ${Date.parse(r.at) < nowMs ? "opacity-50" : ""}`}><td className="py-2 pr-3">{dt(r.at, true)}</td><td className="pr-3">{r.type} {r.kind.toLowerCase()}</td><td className="text-[var(--muted)]">{r.deg}° {r.sign}</td></tr>)}</tbody></table></div>
        <p className="mt-2 text-xs text-[var(--muted)]">Eclipse type and peak time from astronomy-engine; zodiac positions at the exact New or Full Moon from the Swiss Ephemeris, tropical zodiac. Whether an eclipse is visible depends on where you are.</p>
      </section>
    </div>
  );
}
