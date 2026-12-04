"use client";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import BirthFields, { emptyBirth, payload, post, type BirthForm } from "@/components/BirthFields";
import CityInput, { type Geo } from "@/components/CityInput";
import ReportCTA from "@/components/ReportCTA";
import { GLYPH } from "@/lib/chartReading";
import { WORLD_PATH } from "@/lib/worldPath";
import { ACG_BODIES, ANGLE_AREA, ANGLE_NAME, BODY_COLOR, BODY_THEME, BODY_TONE, type AcgAngle, type AcgBody, type AcgCity, type AcgInfluence, type AcgResult } from "@/lib/acgText";

const ANGLES: AcgAngle[] = ["MC", "IC", "ASC", "DSC"];
const DASH: Record<AcgAngle, string | undefined> = { MC: undefined, IC: "3 2", ASC: "0.1 2.2", DSC: "5 2 1 2" };
const strength = (km: number) => (km <= 150 ? "Very strong" : km <= 400 ? "Strong" : "Moderate");
const seg = (pts: [number, number][]) => pts.map(([lon, lat], i) => `${i ? "L" : "M"}${(lon + 180).toFixed(1)} ${(90 - lat).toFixed(1)}`).join("");
const describe = (i: AcgInfluence) => `${i.body} on your ${ANGLE_NAME[i.angle]} line, ${i.km} km away (${strength(i.km).toLowerCase()}). ${i.body} brings ${BODY_THEME[i.body]}, and this line ties it to ${ANGLE_AREA[i.angle]}.`;

function Influences({ list }: { list: AcgInfluence[] }) {
  if (!list.length) return <p className="mt-2 text-sm text-[var(--muted)]">No planetary line passes within about 700 km. A place with no lines near it is a neutral place: your natal chart is what you feel there.</p>;
  return <ul className="mt-2 space-y-2 text-sm leading-relaxed">{list.map((i, k) => <li key={k}><span className="mr-1" style={{ color: BODY_COLOR[i.body] }} aria-hidden>{GLYPH[i.body] ?? "•"}</span><strong>{i.body} {i.angle}</strong> <span className="text-[var(--muted)]">({BODY_TONE[i.body]})</span>. {describe(i)}</li>)}</ul>;
}

export default function AstroMapTool() {
  const [f, setF] = useState<BirthForm>(emptyBirth);
  const [cPlace, setCPlace] = useState("");
  const [cGeo, setCGeo] = useState<Geo | null>(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [res, setRes] = useState<AcgResult | null>(null);
  const [bodies, setBodies] = useState<Set<AcgBody>>(new Set<AcgBody>(["Sun", "Moon", "Venus", "Jupiter", "Mars", "North Node"]));
  const [angles, setAngles] = useState<Set<AcgAngle>>(new Set(ANGLES));
  const [sel, setSel] = useState<AcgCity | null>(null);
  const [theme, setTheme] = useState("love");
  const out = useRef<HTMLDivElement>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setLoading(true);
    try {
      const r = await post<AcgResult>("/api/astrocartography", { birth: payload({ ...f, unknown: false }), check: cGeo && cPlace ? { lat: cGeo.lat, lon: cGeo.lon, label: cPlace } : undefined });
      setRes(r); setSel(r.checked ?? null);
      setTimeout(() => out.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
    } catch (e: any) { setErr(e.message); } finally { setLoading(false); }
  }
  const toggle = <T,>(set: Set<T>, v: T, upd: (s: Set<T>) => void) => { const n = new Set(set); if (n.has(v)) n.delete(v); else n.add(v); upd(n); };
  const shown = useMemo(() => res?.lines.filter((l) => bodies.has(l.body)) ?? [], [res, bodies]);
  const th = res?.themes.find((t) => t.key === theme);

  return (
    <div>
      <form onSubmit={submit} className="glass no-print grid gap-5 p-6 sm:p-7" aria-label="Astrocartography">
        <BirthFields value={f} onChange={setF} needTime />
        <label className="block"><span className="eyebrow">Check a place (optional)</span>
          <div className="mt-2 max-w-md"><CityInput value={cPlace} onChange={setCPlace} onGeo={setCGeo} placeholder="A city you live in, or are thinking about" /></div></label>
        <div className="flex flex-wrap items-center gap-4">
          <button className="btn btn-primary" disabled={loading}>{loading ? "Drawing your lines..." : "Draw my astrocartography map"}</button>
          <span className="text-xs text-[var(--muted)]">Free. No sign-up. Nothing saved. Exact birth time needed.</span>
        </div>
        {err && <p role="alert" className="text-sm text-[#ff9aa8]">{err}</p>}
      </form>
      <div ref={out} className="scroll-mt-28" aria-live="polite">
        {res && (
          <div className="mt-10 space-y-10">
            <header>
              <div className="eyebrow">Your astrocartography map</div>
              <h2 className="font-display mt-2 text-2xl sm:text-3xl">{res.date} at {res.time}, {res.place}</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">Each line shows where on Earth a planet was on one of the four angles at the moment you were born. Pick the planets and angles to show, then tap a city dot.</p>
            </header>
            <div className="no-print space-y-3">
              <div className="flex flex-wrap gap-2" role="group" aria-label="Planets">{ACG_BODIES.map((b) => <button key={b} type="button" aria-pressed={bodies.has(b)} onClick={() => toggle(bodies, b, setBodies)} className={`rounded-full border px-3 py-1.5 text-sm ${bodies.has(b) ? "bg-white/15" : "opacity-60"}`} style={{ borderColor: BODY_COLOR[b] }}><span style={{ color: BODY_COLOR[b] }} aria-hidden>{GLYPH[b] ?? "•"}</span> {b}</button>)}</div>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Angles">{ANGLES.map((a) => <button key={a} type="button" aria-pressed={angles.has(a)} onClick={() => toggle(angles, a, setAngles)} className={`rounded-full border border-white/15 px-3 py-1.5 text-sm ${angles.has(a) ? "bg-white/15" : "opacity-60"}`}>{a}</button>)}</div>
            </div>
            <div className="glass overflow-hidden p-2">
              <svg viewBox="0 10 360 140" className="h-auto w-full" role="img" aria-label="World map with your planetary lines">
                <rect x="0" y="10" width="360" height="140" fill="rgba(10,8,20,0.6)" />
                {[-150, -120, -90, -60, -30, 0, 30, 60, 90, 120, 150].map((l) => <line key={l} x1={l + 180} x2={l + 180} y1="10" y2="150" stroke="rgba(255,255,255,0.06)" strokeWidth="0.3" />)}
                {[-60, -30, 0, 30, 60].map((l) => <line key={l} y1={90 - l} y2={90 - l} x1="0" x2="360" stroke="rgba(255,255,255,0.06)" strokeWidth="0.3" />)}
                <path d={WORLD_PATH} fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.22)" strokeWidth="0.25" />
                {shown.map((l) => (
                  <g key={l.body} stroke={BODY_COLOR[l.body]} fill="none" strokeWidth="0.9" strokeLinecap="round">
                    {angles.has("MC") && <><line x1={l.mc + 180} x2={l.mc + 180} y1="10" y2="150" strokeDasharray={DASH.MC} /><text x={l.mc + 180} y="16" fontSize="5" fill={BODY_COLOR[l.body]} stroke="none" textAnchor="middle">{GLYPH[l.body] ?? l.body[0]}</text></>}
                    {angles.has("IC") && <><line x1={l.ic + 180} x2={l.ic + 180} y1="10" y2="150" strokeDasharray={DASH.IC} /><text x={l.ic + 180} y="146" fontSize="5" fill={BODY_COLOR[l.body]} stroke="none" textAnchor="middle">{GLYPH[l.body] ?? l.body[0]}</text></>}
                    {angles.has("ASC") && l.asc.map((s, i) => <path key={`a${i}`} d={seg(s)} strokeDasharray={DASH.ASC} />)}
                    {angles.has("DSC") && l.dsc.map((s, i) => <path key={`d${i}`} d={seg(s)} strokeDasharray={DASH.DSC} />)}
                  </g>
                ))}
                {res.cities.map((c) => (
                  <g key={c.name} onClick={() => setSel(c)} className="cursor-pointer">
                    <circle cx={c.lon + 180} cy={90 - c.lat} r="1.1" fill={sel?.name === c.name ? "#fff" : "#e6c77a"} stroke="rgba(0,0,0,0.6)" strokeWidth="0.25"><title>{c.name}</title></circle>
                    <circle cx={c.lon + 180} cy={90 - c.lat} r="3" fill="transparent" />
                  </g>
                ))}
                {res.checked && <circle cx={res.checked.lon + 180} cy={90 - res.checked.lat} r="2" fill="none" stroke="#fff" strokeWidth="0.6" />}
              </svg>
              <p className="px-2 pb-1 pt-2 text-xs text-[var(--muted)]">Solid line = MC, long dashes = IC, dotted = ASC, dash-dot = DSC. Gold dots are cities with at least one line within about 700 km.</p>
            </div>
            {(sel || res.checked) && (() => { const c = sel ?? res.checked!; return (
              <section className="glass p-6" aria-label="Selected place">
                <div className="eyebrow">{c === res.checked ? "Your place" : "Selected city"}</div>
                <h3 className="font-display mt-2 text-2xl">{c.name}{c.cc ? `, ${c.cc}` : ""}</h3>
                <Influences list={c.influences} />
              </section>); })()}
            <section aria-label="Best places by theme">
              <h3 className="font-display text-2xl">Cities that stand out for you</h3>
              <div className="no-print mt-3 flex flex-wrap gap-2" role="group" aria-label="Theme">{res.themes.map((t) => <button key={t.key} type="button" aria-pressed={theme === t.key} onClick={() => setTheme(t.key)} className={`rounded-full border border-white/15 px-3.5 py-1.5 text-sm ${theme === t.key ? "bg-white/15" : ""}`}>{t.label}</button>)}</div>
              {th && (
                <div className="glass mt-4 p-6">
                  <p className="text-sm text-[var(--muted)]">{th.blurb}</p>
                  {th.top.length ? <ol className="mt-3 space-y-2 text-sm">{th.top.map((t, i) => (
                    <li key={t.name}><button type="button" className="underline underline-offset-4" onClick={() => setSel(res.cities.find((c) => c.name === t.name) ?? null)}>{i + 1}. {t.name}, {t.cc}</button> <span className="text-[var(--muted)]">{t.why.join(", ")}</span></li>))}</ol>
                    : <p className="mt-3 text-sm text-[var(--muted)]">None of the cities we check has a line for this theme within 700 km. Try another theme, or check a specific place above.</p>}
                </div>)}
            </section>
            <section className="text-sm leading-relaxed text-[#d8d3e6]">
              <h3 className="font-display text-xl">How to read it</h3>
              <p className="mt-2">Lines are most noticeable within about 300 to 700 km. A line does not decide what happens in a place: it shows which of your natal planets is emphasised there. Planet lines are read together with your natal chart, so a Venus line is gentler if your natal Venus is well supported. Distances are measured east to west along the parallel and are approximate.</p>
              <p className="mt-2"><Link className="underline underline-offset-4" href="/birth-chart">Your birth chart</Link> · <Link className="underline underline-offset-4" href="/solar-return-calculator">Solar return calculator</Link> (the place you spend your birthday changes your year) · <Link className="underline underline-offset-4" href="/transit-calculator">Transit calculator</Link></p>
            </section>
            <div className="no-print"><ReportCTA kinds={["soulmate", "marriage", "pastlife"]} title="Go deeper than the map" /></div>
          </div>
        )}
      </div>
    </div>
  );
}
