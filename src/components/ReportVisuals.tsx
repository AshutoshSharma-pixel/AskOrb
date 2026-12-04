import type { PersonView, ReportData } from "@/lib/reports";
import { ZODIAC } from "@/lib/zodiac";

const GLYPH: Record<string, string> = {
  Sun: "☉", Moon: "☽", Mercury: "☿", Venus: "♀", Mars: "♂", Jupiter: "♃", Saturn: "♄", Uranus: "♅", Neptune: "♆", Pluto: "♇", "North Node": "☊",
};
const ASPECTS: { name: string; angle: number; orb: number; dash?: string; cls: string }[] = [
  { name: "trine", angle: 120, orb: 6, cls: "text-[#8fd6b0]" },
  { name: "sextile", angle: 60, orb: 4, dash: "3 3", cls: "text-[#8fd6b0]" },
  { name: "square", angle: 90, orb: 6, cls: "text-[#f08fb0]" },
  { name: "opposition", angle: 180, orb: 7, cls: "text-[#f08fb0]" },
];

/** Static natal wheel for the report (also prints cleanly). Rising sign sits at 9 o'clock when the birth time is known. */
export function ReportWheel({ person }: { person: PersonView }) {
  const cx = 250, cy = 250;
  const rot = person.wheel.asc !== undefined ? -person.wheel.asc : 0;
  const r2 = (n: number) => Math.round(n * 100) / 100;
  const pt = (lon: number, r: number) => {
    const a = ((lon + rot) * Math.PI) / 180;
    return [r2(cx - r * Math.cos(a)), r2(cy + r * Math.sin(a))] as const;
  };
  const pts = person.wheel.pts;
  const sorted = [...pts].sort((a, b) => a.lon - b.lon);
  const adj: Record<string, number> = {};
  let prev = -999;
  for (const p of sorted) { let l = p.lon; if (l - prev < 7.5) l = prev + 7.5; adj[p.key] = l; prev = l; }

  const lines: { a: typeof pts[number]; b: typeof pts[number]; k: number }[] = [];
  for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
    let d = Math.abs(pts[i].lon - pts[j].lon); if (d > 180) d = 360 - d;
    const k = ASPECTS.findIndex((x) => Math.abs(d - x.angle) <= x.orb);
    if (k >= 0 && pts[i].key !== "North Node" && pts[j].key !== "North Node") lines.push({ a: pts[i], b: pts[j], k });
  }

  return (
    <svg viewBox="0 0 500 500" className="mx-auto w-full max-w-[520px] text-[#ece8f5]" role="img" aria-label={`${person.name}'s birth chart wheel`}>
      <circle cx={cx} cy={cy} r={228} fill="none" stroke="currentColor" strokeOpacity="0.3" />
      <circle cx={cx} cy={cy} r={182} fill="none" stroke="currentColor" strokeOpacity="0.2" />
      <circle cx={cx} cy={cy} r={120} fill="none" stroke="currentColor" strokeOpacity="0.12" />
      {ZODIAC.map((z, i) => {
        const [x1, y1] = pt(i * 30, 182), [x2, y2] = pt(i * 30, 228), [gx, gy] = pt(i * 30 + 15, 205);
        return (
          <g key={z.name}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeOpacity="0.25" />
            <text x={gx} y={gy} className="rep-gold text-[var(--gold)]" fill="currentColor" fontSize="18" textAnchor="middle" dominantBaseline="central">{z.glyph}</text>
          </g>
        );
      })}
      {lines.map((l, i) => {
        const [x1, y1] = pt(l.a.lon, 118), [x2, y2] = pt(l.b.lon, 118);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeOpacity="0.55" strokeWidth="1" strokeDasharray={ASPECTS[l.k].dash} className={ASPECTS[l.k].cls} />;
      })}
      {person.wheel.asc !== undefined && (() => {
        const [ax, ay] = pt(person.wheel.asc!, 118), [bx, by] = pt(person.wheel.asc!, 236);
        return (
          <g>
            <line x1={ax} y1={ay} x2={bx} y2={by} stroke="currentColor" strokeWidth="1.5" className="rep-gold text-[var(--gold)]" />
            <text x={bx - 2} y={by - 8} fontSize="11" textAnchor="end" fill="currentColor" className="rep-gold text-[var(--gold)]">ASC</text>
          </g>
        );
      })()}
      {pts.map((p) => {
        const [x, y] = pt(adj[p.key], 152), [tx, ty] = pt(p.lon, 182), [ix, iy] = pt(p.lon, 172);
        return (
          <g key={p.key}>
            <line x1={ix} y1={iy} x2={tx} y2={ty} stroke="currentColor" strokeOpacity="0.5" />
            <circle cx={x} cy={y} r={13} fill="none" stroke="currentColor" strokeOpacity="0.45" />
            <text x={x} y={y + 1} fill="currentColor" fontSize="15" textAnchor="middle" dominantBaseline="central">{GLYPH[p.key] ?? "•"}</text>
          </g>
        );
      })}
    </svg>
  );
}

const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const fmt = (ms: number) => { const d = new Date(ms); return `${MON[d.getUTCMonth()]} ${d.getUTCFullYear()}`; };
const range = (s: number, e: number) => (fmt(s) === fmt(e) ? fmt(s) : `${fmt(s)} to ${fmt(e)}`);

/** Seven-year partnership timeline: monthly strength bars, ranked windows highlighted. */
export function TimingTimeline({ t, name }: { t: NonNullable<ReportData["timeline"]>; name: string }) {
  const W = 840, H = 150, padB = 24, n = t.months.length;
  if (!n) return null;
  const max = Math.max(1, ...t.score);
  const bw = W / n;
  const inWin = (ms: number) => t.windows.some((w) => ms >= w.start && ms <= w.end);
  return (
    <section className="glass rep-card p-7 sm:p-9">
      <div className="eyebrow">{name}&apos;s partnership timing, next 7 years</div>
      <p className="mt-2 text-sm text-[var(--muted)]">Each bar is a month. Taller bars mean more techniques (Jupiter and Saturn transits, progressions, solar arcs, firdaria) point at partnership at once. Gold marks the strongest windows. These are periods of emphasis, not promises.</p>
      <svg viewBox={`0 0 ${W} ${H + padB}`} className="mt-5 w-full" role="img" aria-label="Seven year partnership timeline">
        {t.months.map((m, i) => {
          const h = t.score[i] > 0 ? Math.max(3, (t.score[i] / max) * (H - 6)) : 1.5;
          const win = inWin(m);
          return <rect key={m} x={i * bw + 0.6} y={H - h} width={Math.max(1, bw - 1.2)} height={h} rx="1.5" fill="currentColor" fillOpacity={win ? 1 : 0.35} className={win ? "rep-gold text-[var(--gold)]" : "text-[var(--violet-soft)]"} />;
        })}
        <line x1="0" y1={H} x2={W} y2={H} stroke="currentColor" strokeOpacity="0.25" className="text-[#ece8f5]" />
        {t.months.map((m, i) => {
          const d = new Date(m);
          return d.getUTCMonth() === 0 || i === 0 ? (
            <text key={`l${m}`} x={i * bw} y={H + 16} fontSize="11" fill="currentColor" className="text-[#9a95b5]">{d.getUTCFullYear()}</text>
          ) : null;
        })}
      </svg>
      {t.windows.length > 0 ? (
        <ol className="mt-5 space-y-3">
          {t.windows.map((w, i) => (
            <li key={i} className="flex gap-4 border-b border-[var(--line)] pb-3 text-sm">
              <span className="font-display rep-gold text-lg text-[var(--gold)]">{i + 1}</span>
              <div>
                <div className="font-display text-base">{range(w.start, w.end)}</div>
                <div className="mt-1 text-[var(--muted)]">{w.drivers.join(" · ")}</div>
              </div>
            </li>
          ))}
        </ol>
      ) : <p className="mt-5 text-sm text-[var(--muted)]">No strong convergence shows in the next seven years, which suggests a steadier stretch.</p>}
      {(t.firdaria.length > 0 || t.profections.length > 0) && (
        <div className="mt-5 grid gap-6 text-sm sm:grid-cols-2">
          {t.firdaria.length > 0 && (<div><div className="mb-2 text-xs uppercase tracking-[0.18em] text-[var(--gold)] rep-gold">Firdaria periods</div><ul className="space-y-1 text-[#d8d3e6]">{t.firdaria.map((f, i) => <li key={i}>{f}</li>)}</ul></div>)}
          {t.profections.length > 0 && (<div><div className="mb-2 text-xs uppercase tracking-[0.18em] text-[var(--gold)] rep-gold">Profection years</div><ul className="space-y-1 text-[#d8d3e6]">{t.profections.map((f, i) => <li key={i}>{f}</li>)}</ul></div>)}
        </div>
      )}
      {!t.hasTime && <p className="mt-4 text-xs text-[#6b6680]">Birth time unknown, so house-based and firdaria timing is left out and the windows are less precise.</p>}
    </section>
  );
}
