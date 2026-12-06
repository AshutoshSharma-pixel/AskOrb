import type { LoveViz, PersonView, ReportData } from "@/lib/reports";
import { ZODIAC } from "@/lib/zodiac";

const GLYPH: Record<string, string> = {
  Sun: "☉", Moon: "☽", Mercury: "☿", Venus: "♀", Mars: "♂", Jupiter: "♃", Saturn: "♄", Uranus: "♅", Neptune: "♆", Pluto: "♇", "North Node": "☊", "South Node": "☋", Chiron: "⚷", Lilith: "⚸", Juno: "⚵",
};
const ASPECTS: { name: string; angle: number; orb: number; dash?: string; cls: string }[] = [
  { name: "trine", angle: 120, orb: 6, cls: "var(--rv-green)" },
  { name: "sextile", angle: 60, orb: 4, dash: "3 3", cls: "var(--rv-green)" },
  { name: "square", angle: 90, orb: 6, cls: "var(--rv-rose)" },
  { name: "opposition", angle: 180, orb: 7, cls: "var(--rv-rose)" },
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
    <svg viewBox="-24 0 524 500" className="mx-auto w-full max-w-[520px] text-[#ece8f5]" role="img" aria-label={`${person.name}'s birth chart wheel`}>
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
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeOpacity="0.8" strokeWidth="1.2" strokeDasharray={ASPECTS[l.k].dash} style={{ stroke: ASPECTS[l.k].cls }} />;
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
          return <rect key={m} x={i * bw + 0.6} y={H - h} width={Math.max(1, bw - 1.2)} height={h} rx="1.5" fillOpacity={win ? 1 : 0.4} style={{ fill: win ? "var(--rv-gold)" : "var(--rv-violet)" }} />;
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

const TONES: Record<string, string> = { gold: "var(--rv-gold)", rose: "var(--rv-rose)", violet: "var(--rv-violet)", green: "var(--rv-green)", blue: "var(--rv-blue)" };
const EL_COL: Record<string, string> = { Fire: "var(--rv-fire)", Earth: "var(--rv-earth)", Air: "var(--rv-air)", Water: "var(--rv-water)" };
const TONE_LINE: Record<string, string> = { fusion: "var(--rv-gold)", harmonious: "var(--rv-green)", tense: "var(--rv-rose)" };
const SIGN_GLYPH = (n: string) => ZODIAC.find((z) => z.name === n)?.glyph ?? "";
const ordn = (n?: number) => (!n ? "" : n === 1 ? "1st" : n === 2 ? "2nd" : n === 3 ? "3rd" : `${n}th`);

/** Snapshot cards: the key facts of a love chart at a glance. */
export function LoveSnapshot({ love }: { love: LoveViz }) {
  const cards = [...love.cards, ...(love.keyWindow ? [{ label: "Strongest window", value: love.keyWindow, sub: "partnership emphasis", tone: "gold" as const }] : [])];
  return (
    <section className="glass rep-card p-7 sm:p-9">
      <div className="eyebrow">{love.kind === "pastlife" ? "Your karmic snapshot" : "Your love snapshot"}</div>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {cards.map((c) => (
          <div key={c.label} className="rounded-2xl p-4" style={{ background: `color-mix(in srgb, ${TONES[c.tone]} 12%, transparent)`, border: `1px solid color-mix(in srgb, ${TONES[c.tone]} 45%, transparent)` }}>
            <div className="rv-c text-[10px] font-semibold uppercase tracking-[0.2em]" style={{ color: TONES[c.tone] }}>{c.label}</div>
            <div className="font-display mt-1.5 text-xl leading-tight">{SIGN_GLYPH(c.value)} {c.value}</div>
            <div className="mt-1 text-xs text-[var(--muted)]">{c.sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/** The six love planets on a ring, joined by the aspects between them. */
export function LoveWeb({ love }: { love: LoveViz }) {
  const n = love.planets.length;
  if (n < 3) return null;
  const cx = 160, cy = 160, R = 108;
  const pos = (i: number) => { const a = (-90 + (360 / n) * i) * (Math.PI / 180); return [cx + R * Math.cos(a), cy + R * Math.sin(a)] as const; };
  const idx = (k: string) => love.planets.findIndex((p) => p.key === k);
  return (
    <section className="glass rep-card p-7 sm:p-9">
      <div className="eyebrow">{love.kind === "pastlife" ? "How your karmic planets talk to each other" : "How your love planets talk to each other"}</div>
      <div className="mt-5 grid items-center gap-8 sm:grid-cols-[320px_1fr]">
        <svg viewBox="0 0 320 320" className="mx-auto w-full max-w-[320px]" role="img" aria-label="Aspects between your love planets">
          <circle cx={cx} cy={cy} r={R} fill="none" strokeOpacity="0.4" strokeDasharray="2 5" style={{ stroke: "var(--rv-dim)" }} />
          {love.links.map((l, i) => {
            const a = idx(l.a), b = idx(l.b);
            if (a < 0 || b < 0) return null;
            const [x1, y1] = pos(a), [x2, y2] = pos(b);
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={l.orb < 2 ? 2.8 : 1.8} strokeOpacity="0.9" style={{ stroke: TONE_LINE[l.tone] }} />;
          })}
          {love.planets.map((p, i) => {
            const [x, y] = pos(i);
            return (
              <g key={p.key}>
                <circle cx={x} cy={y} r={26} strokeWidth="2" style={{ fill: "var(--rv-node)", stroke: EL_COL[p.element] ?? "var(--rv-dim)" }} />
                <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="central" fontSize="22" className="rv-c" style={{ fill: EL_COL[p.element] ?? "var(--rv-dim)" }}>{GLYPH[p.key] ?? "•"}</text>
                <text x={x} y={y + 41} textAnchor="middle" fontSize="11" className="rv-c" style={{ fill: "var(--rv-dim)" }}>{p.sign}</text>
              </g>
            );
          })}
        </svg>
        <div>
          <ul className="space-y-2 text-sm">
            {love.planets.map((p) => (
              <li key={p.key} className="flex items-baseline justify-between gap-3 border-b border-[var(--line)] pb-2">
                <span><i className="mr-2 inline-block h-2 w-2 rounded-full" style={{ background: EL_COL[p.element] }} />{p.key}{p.key === love.seventh?.ruler && love.seventh ? " (rules your 7th house)" : ""}</span>
                <span className="text-[var(--muted)]">{p.sign} {p.deg}{p.house ? `, ${ordn(p.house)} house` : ""}</span>
              </li>
            ))}
          </ul>
          {love.links.length > 0 ? (
            <ul className="mt-4 space-y-1.5 text-sm text-[#d8d3e6]">
              {love.links.map((l, i) => (
                <li key={i} className="flex items-center gap-2"><i className="h-0.5 w-5 flex-none" style={{ background: TONE_LINE[l.tone] }} />{l.a} {l.aspect} {l.b}, orb {l.orb}°</li>
              ))}
            </ul>
          ) : <p className="mt-4 text-sm text-[var(--muted)]">No close aspects join these planets, so each one acts on its own.</p>}
          <p className="mt-4 text-xs text-[#6b6680]">Ring colour shows the element: fire amber, earth green, air blue, water violet. Line colour: gold fusion, green flowing, pink tense. Thicker lines are within 2 degrees.</p>
        </div>
      </div>
    </section>
  );
}

/** Element balance of the core love chart, 7th house qualities and the elements that flow with Venus and Moon. */
export function LoveBalance({ love }: { love: LoveViz }) {
  const max = Math.max(1, ...love.elements.map((e) => e.count));
  const total = love.elements.reduce((a, e) => a + e.count, 0);
  return (
    <section className="glass rep-card p-7 sm:p-9">
      <div className="eyebrow">Your elements and the partner your chart describes</div>
      <div className="mt-5 grid gap-10 sm:grid-cols-2">
        <div>
          <h4 className="font-display text-lg">Element balance</h4>
          <p className="mt-1 text-xs text-[var(--muted)]">Sun, Moon, Venus, Mars{total > 4 ? " and rising sign" : ""}.</p>
          <div className="mt-4 space-y-3">
            {love.elements.map((e) => (
              <div key={e.name} className="flex items-center gap-3 text-sm">
                <span className="w-12 text-[var(--muted)]">{e.name}</span>
                <div className="h-3 flex-1 overflow-hidden rounded-full" style={{ background: "var(--rv-track)" }}><div className="h-full rounded-full" style={{ width: `${(e.count / max) * 100}%`, background: EL_COL[e.name] }} /></div>
                <span className="w-4 text-right">{e.count}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-display text-lg">{love.seventh ? `7th house in ${love.seventh.sign}` : "Your 7th house"}</h4>
          {love.seventh ? (
            <>
              <p className="mt-1 text-sm text-[var(--muted)]">Ruled by {love.seventh.ruler} in {love.seventh.rulerAt}. {love.seventh.occupants.length ? `Planets here: ${love.seventh.occupants.join(", ")}.` : "No planets here, so the sign and its ruler tell the story."}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {love.seventh.qualities.map((q) => <span key={q} className="rounded-full border border-[var(--line)] px-3 py-1 text-xs text-[#d8d3e6]">{q}</span>)}
              </div>
              <p className="mt-2 text-xs text-[#6b6680]">Qualities this sign tends to bring to a partnership. Themes, not a description of one person.</p>
            </>
          ) : <p className="mt-1 text-sm text-[var(--muted)]">The 7th house needs your birth time. Venus and Mars still describe how you love.</p>}
        </div>
      </div>
      {love.flow.length > 0 && (
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {love.flow.map((f) => (
            <div key={f.who} className="rounded-2xl border border-[var(--line)] p-4 text-sm">
              <div className="font-display text-base">{f.who} in {f.sign} ({f.element})</div>
              <div className="mt-2 text-[#d8d3e6]"><span className="rv-c font-semibold" style={{ color: "var(--rv-green)" }}>Flows with:</span> {f.flows.join(" and ")} partners</div>
              <div className="mt-1 text-[#d8d3e6]"><span className="rv-c font-semibold" style={{ color: "var(--rv-rose)" }}>Asks for patience with:</span> {f.tests.join(" and ")} partners</div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

/** Soulmate: the nodal axis (where the soul comes from and is heading) and the 5th house beside the 7th. */
export function SoulCompass({ love }: { love: LoveViz }) {
  if (!love.nodes && !love.fifth && !love.twelfth) return null;
  const karma = love.kind === "pastlife";
  const n = love.nodes;
  return (
    <section className="glass rep-card p-7 sm:p-9">
      <div className="eyebrow">{love.kind === "pastlife" ? "Your soul journey" : "Your soul compass"}</div>
      {n && (
        <div className="mt-5">
          <svg viewBox="0 0 640 120" className="w-full" role="img" aria-label="Your lunar nodes axis">
            <line x1="100" y1="60" x2="320" y2="60" strokeWidth="3" style={{ stroke: "var(--rv-violet)" }} />
            <line x1="320" y1="60" x2="552" y2="60" strokeWidth="3" style={{ stroke: "var(--rv-green)" }} />
            <polygon points="550,50 572,60 550,70" style={{ fill: "var(--rv-green)" }} />
            <circle cx="70" cy="60" r="30" strokeWidth="2" style={{ fill: "var(--rv-node)", stroke: "var(--rv-violet)" }} />
            <text x="70" y="61" textAnchor="middle" dominantBaseline="central" fontSize="24" className="rv-c" style={{ fill: "var(--rv-violet)" }}>☋</text>
            <circle cx="600" cy="60" r="30" strokeWidth="2" style={{ fill: "var(--rv-node)", stroke: "var(--rv-green)" }} />
            <text x="600" y="61" textAnchor="middle" dominantBaseline="central" fontSize="24" className="rv-c" style={{ fill: "var(--rv-green)" }}>☊</text>
            <text x="320" y="44" textAnchor="middle" fontSize="13" className="rv-c" style={{ fill: "var(--rv-dim)" }}>what feels familiar  →  what helps you grow</text>
          </svg>
          <div className="mt-2 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl p-4" style={{ background: "color-mix(in srgb, var(--rv-violet) 10%, transparent)", border: "1px solid color-mix(in srgb, var(--rv-violet) 40%, transparent)" }}>
              <div className="rv-c text-[10px] font-semibold uppercase tracking-[0.2em]" style={{ color: "var(--rv-violet)" }}>South Node</div>
              <div className="font-display mt-1 text-xl">{SIGN_GLYPH(n.south.sign)} {n.south.sign}{n.south.house ? `, ${ordn(n.south.house)} house` : ""}</div>
              <p className="mt-1 text-xs text-[var(--muted)]">{karma ? "Your soul\u2019s starting point: gifts you carry and habits you repeat." : "The familiar pattern you fall back on, in love as everywhere."}</p>
            </div>
            <div className="rounded-2xl p-4" style={{ background: "color-mix(in srgb, var(--rv-green) 10%, transparent)", border: "1px solid color-mix(in srgb, var(--rv-green) 40%, transparent)" }}>
              <div className="rv-c text-[10px] font-semibold uppercase tracking-[0.2em]" style={{ color: "var(--rv-green)" }}>North Node</div>
              <div className="font-display mt-1 text-xl">{SIGN_GLYPH(n.north.sign)} {n.north.sign}{n.north.house ? `, ${ordn(n.north.house)} house` : ""}</div>
              <p className="mt-1 text-xs text-[var(--muted)]">{karma ? "What you came to learn in this life. Growth feels unfamiliar at first." : "The direction of growth. A bond that pulls you here tends to feel meaningful."}</p>
            </div>
          </div>
          <p className="mt-3 text-sm text-[#d8d3e6]">{n.near.length ? `Planets on your nodes: ${n.near.join(", ")}.` : "No planets sit within 8 degrees of your nodes, so the axis works through its signs and houses."}</p>
        </div>
      )}
      {love.fifth && (
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {[{ t: "5th house: how love begins", h: love.fifth }, love.seventh ? { t: "7th house: how love commits", h: love.seventh } : null].filter(Boolean).map((x) => {
            const { t, h } = x as { t: string; h: NonNullable<LoveViz["fifth"]> };
            return (
              <div key={t} className="rounded-2xl border border-[var(--line)] p-4">
                <div className="eyebrow !text-[10px]">{t}</div>
                <div className="font-display mt-1 text-xl">{SIGN_GLYPH(h.sign)} {h.sign}</div>
                <p className="mt-1 text-sm text-[var(--muted)]">Ruled by {h.ruler} in {h.rulerAt}. {h.occupants.length ? `Planets here: ${h.occupants.join(", ")}.` : "No planets here."}</p>
                <div className="mt-3 flex flex-wrap gap-2">{h.qualities.map((q) => <span key={q} className="rounded-full border border-[var(--line)] px-3 py-1 text-xs text-[#d8d3e6]">{q}</span>)}</div>
              </div>
            );
          })}
        </div>
      )}
      {karma && (
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {love.twelfth && (
            <div className="rounded-2xl border border-[var(--line)] p-4">
              <div className="eyebrow !text-[10px]">12th house: what is hidden</div>
              <div className="font-display mt-1 text-xl">{SIGN_GLYPH(love.twelfth.sign)} {love.twelfth.sign}</div>
              <p className="mt-1 text-sm text-[var(--muted)]">Ruled by {love.twelfth.ruler} in {love.twelfth.rulerAt}. {love.twelfth.occupants.length ? `Planets here: ${love.twelfth.occupants.join(", ")}.` : "No planets here."}</p>
            </div>
          )}
          <div className="rounded-2xl border border-[var(--line)] p-4">
            <div className="eyebrow !text-[10px]">Retrograde planets: unfinished business</div>
            <div className="mt-2 flex flex-wrap gap-2">
              {(love.retro ?? []).length ? love.retro!.map((r) => <span key={r} className="rounded-full border border-[var(--line)] px-3 py-1 text-sm text-[#d8d3e6]"><span className="rv-c" style={{ color: "var(--rv-violet)" }}>{GLYPH[r] ?? ""}</span> {r} ℞</span>) : <span className="text-sm text-[var(--muted)]">None at birth, so old themes tend to resolve directly.</span>}
            </div>
            <p className="mt-2 text-xs text-[var(--muted)]">Astrologers read retrograde planets as themes revisited inwardly before they work outwardly.</p>
          </div>
        </div>
      )}
      {!karma && <p className="mt-4 text-xs text-[#6b6680]">The 5th house describes flirting, romance and falling for someone. The 7th describes the partner you choose to build a life with. Themes, not a description of one person.</p>}
      {karma && <p className="mt-4 text-xs text-[#6b6680]">Past lives are a symbolic lens on patterns in this life, not a proven fact.</p>}
    </section>
  );
}

/** Two charts side by side: key placements, element balance and the lines between them. */
export function DuoView({ duo }: { duo: NonNullable<ReportData["duo"]> }) {
  const [A, B] = duo.people;
  if (!A || !B) return null;
  const ORDER = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn"];
  const yOf = (k: string) => 40 + ORDER.indexOf(k) * 44;
  const H = 40 + ORDER.length * 44;
  return (
    <section className="glass rep-card p-7 sm:p-9">
      <div className="eyebrow">How your two charts meet</div>
      <svg viewBox={`-50 0 620 ${H}`} className="mx-auto mt-5 w-full max-w-[620px]" role="img" aria-label="Aspects between the two charts">
        <text x="110" y="16" textAnchor="middle" fontSize="13" className="rv-c" style={{ fill: "var(--rv-gold)" }}>{A.name}</text>
        <text x="450" y="16" textAnchor="middle" fontSize="13" className="rv-c" style={{ fill: "var(--rv-gold)" }}>{B.name}</text>
        {duo.links.map((l, i) => (
          <line key={i} x1="134" y1={yOf(l.a)} x2="426" y2={yOf(l.b)} strokeWidth={l.orb < 2 ? 2.6 : 1.5} strokeOpacity="0.85" style={{ stroke: TONE_LINE[l.tone] }} />
        ))}
        {ORDER.map((k) => {
          const ra = A.rows.find((r) => r.key === k), rb = B.rows.find((r) => r.key === k);
          return (
            <g key={k}>
              <circle cx="110" cy={yOf(k)} r="18" strokeWidth="2" style={{ fill: "var(--rv-node)", stroke: EL_COL[ra?.element ?? ""] ?? "var(--rv-dim)" }} />
              <text x="110" y={yOf(k) + 1} textAnchor="middle" dominantBaseline="central" fontSize="16" className="rv-c" style={{ fill: EL_COL[ra?.element ?? ""] ?? "var(--rv-dim)" }}>{GLYPH[k]}</text>
              <text x="80" y={yOf(k) + 1} textAnchor="end" dominantBaseline="central" fontSize="11" className="rv-c" style={{ fill: "var(--rv-dim)" }}>{k} in {ra?.sign}</text>
              <circle cx="450" cy={yOf(k)} r="18" strokeWidth="2" style={{ fill: "var(--rv-node)", stroke: EL_COL[rb?.element ?? ""] ?? "var(--rv-dim)" }} />
              <text x="450" y={yOf(k) + 1} textAnchor="middle" dominantBaseline="central" fontSize="16" className="rv-c" style={{ fill: EL_COL[rb?.element ?? ""] ?? "var(--rv-dim)" }}>{GLYPH[k]}</text>
              <text x="480" y={yOf(k) + 1} dominantBaseline="central" fontSize="11" className="rv-c" style={{ fill: "var(--rv-dim)" }}>{rb?.sign}</text>
            </g>
          );
        })}
      </svg>
      <p className="mt-2 text-center text-xs text-[#6b6680]">Each line is an aspect between your charts. Gold fusion, green flowing, pink tense; thicker lines are within 2 degrees.</p>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {[A, B].map((p) => {
          const max = Math.max(1, ...p.elements.map((e) => e.count));
          return (
            <div key={p.name}>
              <h4 className="font-display text-lg">{p.name}&apos;s elements</h4>
              <div className="mt-3 space-y-2.5">
                {p.elements.map((e) => (
                  <div key={e.name} className="flex items-center gap-3 text-sm">
                    <span className="w-12 text-[var(--muted)]">{e.name}</span>
                    <div className="h-3 flex-1 overflow-hidden rounded-full" style={{ background: "var(--rv-track)" }}><div className="h-full rounded-full" style={{ width: `${(e.count / max) * 100}%`, background: EL_COL[e.name] }} /></div>
                    <span className="w-4 text-right">{e.count}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
