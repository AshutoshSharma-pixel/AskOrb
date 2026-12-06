"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import ReportArt from "@/components/ReportArt";
import { ReportWheel, TimingTimeline, LoveSnapshot, LoveWeb, LoveBalance, SoulCompass, DuoView } from "@/components/ReportVisuals";
import { KINDS, REPORTS, type ReportData, type ReportText, type AspectRow } from "@/lib/reports";
import { ZODIAC } from "@/lib/zodiac";

const TONE: Record<AspectRow["tone"], { c: string; label: string }> = {
  fusion: { c: "#e9cf98", label: "Fusion" },
  harmonious: { c: "#8fd6b0", label: "Flowing" },
  tense: { c: "#f08fb0", label: "Tension" },
};
const glyph = (s?: string) => ZODIAC.find((z) => z.name === s)?.glyph ?? "";

export function Ring({ value, label, size = 96, accent = "#e9cf98", muted = false }: { value: number; label: string; size?: number; accent?: string; muted?: boolean }) {
  const r = size / 2 - 7, c = 2 * Math.PI * r;
  return (
    <div className="flex flex-col items-center text-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`${label} ${value} out of 100`}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth="5" style={{ stroke: "var(--rv-track)" }} />
        <motion.circle
          cx={size / 2} cy={size / 2} r={r} fill="none" stroke={accent} strokeWidth="5" strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`} strokeDasharray={c} className="ring-arc" style={{ ["--off" as string]: `${c * (1 - value / 100)}` }}
          initial={{ strokeDashoffset: c }} animate={{ strokeDashoffset: c * (1 - value / 100) }} transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
        <text x="50%" y="52%" textAnchor="middle" dominantBaseline="central" fontSize={size * 0.28} fontFamily="Georgia, serif" className="rv-c" style={muted ? { filter: "blur(5px)", fill: "var(--rv-ink)" } : { fill: "var(--rv-ink)" }}>{value}</text>
      </svg>
      <div className="mt-2 whitespace-nowrap text-xs tracking-wide text-[var(--muted)]">{label}</div>
    </div>
  );
}

function AspectList({ rows }: { rows: AspectRow[] }) {
  return (
    <ul className="divide-y divide-[var(--line)]">
      {rows.map((a, i) => (
        <li key={i} className="flex items-start gap-3 py-3 text-sm leading-relaxed">
          <span className="mt-1.5 h-2 w-2 flex-none rounded-full" style={{ background: TONE[a.tone].c }} title={TONE[a.tone].label} />
          <span className="flex-1 text-[#d8d3e6]">{a.text}</span>
          {a.exact && <span className="eyebrow !text-[9px] flex-none rounded-full border border-[var(--line)] px-2 py-1">exact</span>}
        </li>
      ))}
    </ul>
  );
}

export default function ReportView({ data, text, price }: { data: ReportData; text: ReportText; price?: string }) {
  const def = REPORTS[data.kind];
  const pair = data.pair;
  const names = data.people.map((p) => p.name).join(" & ");
  const today = new Date().toLocaleDateString("en", { year: "numeric", month: "long", day: "numeric" });

  return (
    <article className="report-sheet space-y-6">
      {/* Cover */}
      <div className="rep-cover glass relative overflow-hidden">
        <div className="relative h-56 sm:h-72">
          <ReportArt kind={data.kind} className="absolute inset-0 h-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(7,6,13,0.92)] via-transparent to-transparent print:hidden" />
        </div>
        <div className="relative -mt-14 px-7 pb-9 sm:px-10">
          <div className="eyebrow">{def.name} · {today}</div>
          <h2 className="font-display mt-3 text-3xl leading-tight sm:text-5xl">{text.title}</h2>
          {text.tagline && <p className="font-display mt-4 max-w-2xl text-lg italic text-[var(--violet-soft)]">{text.tagline}</p>}
          <div className="mt-6 flex flex-wrap gap-3">
            {data.people.map((p) => (
              <div key={p.name} className="rep-card rounded-2xl border border-[var(--line)] bg-[rgba(255,255,255,0.04)] px-4 py-3">
                <div className="font-display text-lg">{p.name}</div>
                <div className="mt-1 text-xs text-[var(--muted)]">
                  {glyph(p.big3.sun)} Sun {p.big3.sun} · {glyph(p.big3.moon)} Moon {p.big3.moon}{p.big3.moonApprox ? " (approx.)" : ""}{p.big3.rising ? ` · ↑ ${p.big3.rising} rising` : ""}
                </div>
                <div className="mt-0.5 text-[11px] text-[#6b6680]">{p.place}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {data.love && <LoveSnapshot love={data.love} />}

      {/* Scores */}
      {pair && (
        <section className="glass rep-card p-7 sm:p-9">
          <div className="eyebrow">At a glance</div>
          <div className="mt-6 flex flex-col items-center gap-8 sm:flex-row sm:items-center sm:gap-10">
            <div className="flex flex-col items-center">
              <Ring value={pair.overall} label="Overall harmony" size={132} accent={def.accent[0]} />
            </div>
            <div className="grid flex-1 grid-cols-2 gap-6 sm:grid-cols-5">
              {pair.cats.map((c, i) => <Ring key={c.key} value={c.score} label={c.label} size={84} accent={i % 2 ? def.accent[1] : def.accent[0]} />)}
            </div>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-[var(--muted)]">
            {pair.aspectCount} aspects link {names}, and {pair.exactCount} of them are within one degree. Scores come from fixed aspect rules and show ease and intensity, not a verdict on your future.
          </p>
        </section>
      )}

      {/* Chart facts */}
      {data.highlights.length > 0 && (
        <section className="glass rep-card p-7 sm:p-9">
          <div className="eyebrow">{data.people[0].name}&apos;s chart, in your report</div>
          <dl className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {data.highlights.map((h) => (
              <div key={h.label} className="border-b border-[var(--line)] pb-3">
                <dt className="text-xs uppercase tracking-[0.18em] text-[var(--gold)]">{h.label}</dt>
                <dd className="font-display mt-1 text-[17px] text-[#ece8f5]">{h.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {/* Chart wheel */}
      <section className="glass rep-card p-7 sm:p-9">
        <div className="eyebrow">Your birth chart</div>
        <div className={`mt-5 grid gap-8 ${data.people.length > 1 ? "sm:grid-cols-2" : ""}`}>
          {data.people.map((p) => (
            <div key={p.name}>
              <ReportWheel person={p} />
              <p className="mt-2 text-center text-xs text-[var(--muted)]">{p.name}{p.hasTime ? ", rising sign at the left" : ", Aries at the left (birth time unknown)"}. Green lines are flowing aspects, pink lines are tense ones.</p>
            </div>
          ))}
        </div>
      </section>

      {data.love && <LoveWeb love={data.love} />}
      {data.love && data.love.seventh && data.kind !== "pastlife" && <LoveBalance love={data.love} />}
      {data.love && (data.kind === "soulmate" || data.kind === "pastlife") && <SoulCompass love={data.love} />}
      {data.duo && <DuoView duo={data.duo} />}

      {/* Written report */}
      <section className="glass rep-card rep-text p-7 sm:p-10">
        <div className="space-y-9">
          {text.sections.map((s, i) => (
            <div key={s.heading}>
              <div className="flex items-baseline gap-4">
                <span className="font-display text-sm text-[var(--gold)] rep-gold">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-2xl">{s.heading}</h3>
              </div>
              <div className="shimmer-line mt-3 mb-4 w-24" />
              <div className="font-display space-y-3 text-[17px] leading-[1.85] text-[#d8d3e6]">
                {s.body.split("\n").filter(Boolean).map((p, j) => <p key={j}>{p}</p>)}
              </div>
            </div>
          ))}
        </div>
        {text.closing && <p className="font-display mt-10 text-xl italic text-[var(--violet-soft)]">{text.closing}</p>}
      </section>

      {data.timeline && <TimingTimeline t={data.timeline} name={data.people[0].name} />}

      {/* Synastry */}
      {pair && (
        <>
          <section className="glass rep-card p-7 sm:p-9">
            <div className="eyebrow">Every key aspect between your charts</div>
            <div className="mt-2 flex flex-wrap gap-4 text-xs text-[var(--muted)]">
              {(Object.keys(TONE) as (keyof typeof TONE)[]).map((k) => <span key={k} className="flex items-center gap-2"><i className="h-2 w-2 rounded-full" style={{ background: TONE[k].c }} />{TONE[k].label}</span>)}
            </div>
            <div className="mt-3"><AspectList rows={pair.aspects} /></div>
          </section>

          <section className="glass rep-card p-7 sm:p-9">
            <div className="eyebrow">What drives each score</div>
            <div className="mt-5 grid gap-6 sm:grid-cols-2">
              {pair.cats.map((c) => (
                <div key={c.key}>
                  <div className="flex items-baseline justify-between"><h4 className="font-display text-lg">{c.label}</h4><span className="font-display text-[var(--gold)] rep-gold">{c.score}</span></div>
                  <ul className="mt-2 space-y-1.5 text-sm text-[var(--muted)]">
                    {c.top.length ? c.top.map((t, i) => <li key={i}>{t}</li>) : <li>No close aspects in this area, so the score stays near the middle.</li>}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="glass rep-card p-7 sm:p-9">
            <div className="eyebrow">Composite chart, the relationship itself</div>
            <div className="mt-5 grid gap-x-10 sm:grid-cols-2">
              <ul className="space-y-1.5 text-sm">
                {pair.composite.map((p) => <li key={p.key} className="flex justify-between gap-4 border-b border-[var(--line)] py-1.5"><span className="text-[var(--muted)]">{p.key}</span><span>{p.text}</span></li>)}
              </ul>
              <div className="mt-6 sm:mt-0">
                <div className="mb-1 text-xs uppercase tracking-[0.18em] text-[var(--gold)]">Composite aspects</div>
                <AspectList rows={pair.compositeAspects} />
              </div>
            </div>
          </section>

          {pair.overlays.length > 0 && (
            <section className="glass rep-card p-7 sm:p-9">
              <div className="eyebrow">House overlays</div>
              <ul className="mt-4 grid gap-x-10 gap-y-1.5 text-sm text-[#d8d3e6] sm:grid-cols-2">{pair.overlays.map((o, i) => <li key={i}>{o.text}</li>)}</ul>
            </section>
          )}
          {pair.markers.length > 0 && (data.kind === "soulmate" || data.kind === "pastlife") && (
            <section className="glass rep-card p-7 sm:p-9">
              <div className="eyebrow">Soul-level markers found</div>
              <ul className="mt-4 space-y-2 text-sm text-[#d8d3e6]">{pair.markers.map((m, i) => <li key={i}>{m}</li>)}</ul>
            </section>
          )}
        </>
      )}

      {/* Placements */}
      <section className="glass rep-card p-7 sm:p-9">
        <div className="eyebrow">Birth chart positions</div>
        <div className="mt-5 grid gap-10 sm:grid-cols-2">
          {data.people.map((p) => (
            <div key={p.name}>
              <h4 className="font-display text-lg">{p.name}</h4>
              <ul className="mt-2 text-sm">
                {p.rows.map((r) => <li key={r.key} className="flex justify-between gap-3 border-b border-[var(--line)] py-1.5"><span className="whitespace-nowrap text-[var(--muted)]">{r.key}</span><span className="text-right">{r.text}</span></li>)}
              </ul>
            </div>
          ))}
        </div>
        <ul className="mt-6 space-y-1 text-xs leading-relaxed text-[#6b6680]">{data.notes.map((n, i) => <li key={i}>{n}</li>)}</ul>
      </section>

      {/* CTAs */}
      <section className="no-print glass relative overflow-hidden p-7 sm:p-9">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_90%_at_50%_0%,rgba(233,207,152,0.14),transparent)]" />
        <div className="flex flex-wrap gap-3">
          <button className="btn btn-primary" onClick={() => window.print()}>Download PDF</button>
          <Link href="/ask" className="btn btn-ghost">Ask the orb a question</Link>
        </div>
        {!pair && data.kind !== "compat" && (
          <div className="mt-8 rounded-2xl border border-[var(--line)] bg-[rgba(255,255,255,0.03)] p-5">
            <div className="font-display text-xl">See how this chart fits with someone else</div>
            <p className="mt-2 text-sm text-[var(--muted)]">Add a partner or someone you are curious about and get a full compatibility report: every aspect between your charts, a composite chart, house overlays and five transparent scores.</p>
            <Link href="/reports/compat" className="btn btn-primary mt-4 inline-block">Check our compatibility</Link>
          </div>
        )}
        <div className="mt-8">
          <div className="eyebrow">Go deeper</div>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {KINDS.filter((k) => k !== data.kind).map((k) => (
              <Link key={k} href={`/reports/${k}`} className="group overflow-hidden rounded-2xl border border-[var(--line)] transition-colors hover:border-white/25">
                <ReportArt kind={k} className="h-24 transition-transform duration-700 group-hover:scale-105" />
                <div className="p-4"><div className="font-display">{REPORTS[k].name}</div><div className="mt-1 text-xs text-[var(--muted)]">{REPORTS[k].hook}</div></div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <p className="text-center text-xs text-[#6b6680]">For reflection and entertainment. askorb{price ? "" : ""}</p>
    </article>
  );
}
