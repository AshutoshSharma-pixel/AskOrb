"use client";
import { useMemo, useState } from "react";
import { GLYPH, nameOf } from "@/lib/chartReading";
// Local copy: importing lib/chart here would pull the server-only ephemeris (sweph) into the browser bundle.
const SIGNS = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"] as const;
import type { AspectOut, ChartResult } from "@/lib/birthChartTypes";

const SIGN_GLYPH = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"].map((g) => g + "︎");
const ELEM_COLOR = ["#e0795a", "#8bb26b", "#d8c36a", "#6aa4d8"]; // fire earth air water
const C = 320;
const norm = (d: number) => ((d % 360) + 360) % 360;
const WHEEL_PTS = new Set(["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto", "North Node", "Chiron"]);
const ASPECT_STYLE: Record<string, { color: string; dash?: string }> = {
  conjunction: { color: "#c9a85c" }, opposition: { color: "#e0795a" }, square: { color: "#e0795a", dash: "6 3" },
  trine: { color: "#6aa4d8" }, sextile: { color: "#8bb26b", dash: "2 3" },
};

/** Push glyphs apart so they never overlap (circular, minimum gap in degrees). */
function spread(lons: number[], gap = 9): number[] {
  const n = lons.length;
  const idx = lons.map((_, i) => i).sort((a, b) => lons[a] - lons[b]);
  const pos = idx.map((i) => lons[i]);
  for (let it = 0; it < 60; it++) {
    let moved = false;
    for (let k = 0; k < n; k++) {
      const j = (k + 1) % n;
      let d = pos[j] - pos[k];
      if (j === 0) d += 360;
      if (d < gap && n > 1) {
        const push = (gap - d) / 2;
        pos[k] -= push; pos[j] += push; moved = true;
      }
    }
    if (!moved) break;
  }
  const out = new Array<number>(n);
  idx.forEach((i, k) => (out[i] = norm(pos[k])));
  return out;
}

export default function BirthChartWheel({ chart, system }: { chart: ChartResult; system: "placidus" | "whole" }) {
  const [tip, setTip] = useState<string>("");
  const hasHouses = !!chart.cusps;
  const cusps = hasHouses ? (system === "placidus" && chart.cusps!.placidus ? chart.cusps!.placidus : chart.cusps!.whole) : null;
  const asc = chart.points.find((p) => p.key === "Ascendant")?.lon;
  const rot = hasHouses && asc !== undefined ? asc : 0; // Ascendant sits at 9 o'clock; no time: 0 Aries at 9 o'clock
  const ang = (lon: number) => ((180 - (norm(lon) - rot)) * Math.PI) / 180; // counter-clockwise zodiac
  const pt = (lon: number, r: number) => [C + r * Math.cos(ang(lon)), C - r * Math.sin(ang(lon))] as const;

  const pts = useMemo(() => chart.points.filter((p) => WHEEL_PTS.has(p.key)), [chart, hasHouses]);
  const spreadLons = useMemo(() => spread(pts.map((p) => p.lon)), [pts]);
  const lonOf = new Map(pts.map((p, i) => [p.key, p.lon]));
  const aspects: AspectOut[] = chart.aspects.filter((a) => !a.approx && lonOf.has(a.a) && lonOf.has(a.b) && a.aspect !== "conjunction");

  return (
    <figure className="m-0">
      <svg viewBox="0 0 640 640" role="img" aria-labelledby="bcw-t bcw-d" className="mx-auto h-auto w-full max-w-[640px] text-[var(--text)]">
        <title id="bcw-t">Birth chart wheel</title>
        <desc id="bcw-d">
          {pts.map((p) => `${nameOf(p.key)} ${p.deg} degrees ${p.sign}`).join(", ")}. {hasHouses ? `Houses: ${system === "placidus" ? "Placidus" : "Whole Sign"}.` : "Birth time unknown, so no houses are drawn."}
        </desc>
        <circle cx={C} cy={C} r={300} fill="none" stroke="currentColor" strokeOpacity=".35" />
        <circle cx={C} cy={C} r={250} fill="none" stroke="currentColor" strokeOpacity=".3" />
        <circle cx={C} cy={C} r={112} fill="none" stroke="currentColor" strokeOpacity=".25" />
        {SIGNS.map((s, i) => {
          const a = i * 30, [x1, y1] = pt(a, 250), [x2, y2] = pt(a, 300), [gx, gy] = pt(a + 15, 275);
          return (
            <g key={s}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeOpacity=".35" />
              <text x={gx} y={gy} fill={ELEM_COLOR[i % 4]} fontSize="22" textAnchor="middle" dominantBaseline="central"><title>{s}</title>{SIGN_GLYPH[i]}</text>
            </g>
          );
        })}
        {cusps?.map((c, i) => {
          const angle = i === 0 || i === 6 || i === 9 || i === 3;
          const [x1, y1] = pt(c, 112), [x2, y2] = pt(c, 250);
          const next = cusps[(i + 1) % 12], mid = norm(c) + norm(next - c) / 2, [nx, ny] = pt(mid, 128);
          return (
            <g key={i}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeOpacity={angle ? 0.8 : 0.3} strokeWidth={angle ? 1.6 : 1} />
              <text x={nx} y={ny} fill="currentColor" fillOpacity=".55" fontSize="11" textAnchor="middle" dominantBaseline="central">{i + 1}</text>
            </g>
          );
        })}
        {aspects.map((a, i) => {
          const [x1, y1] = pt(lonOf.get(a.a)!, 108), [x2, y2] = pt(lonOf.get(a.b)!, 108);
          const st = ASPECT_STYLE[a.aspect];
          return (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={st.color} strokeDasharray={st.dash} strokeWidth="1.2" strokeOpacity=".75"
              onMouseEnter={() => setTip(`${nameOf(a.a)} ${a.aspect} ${nameOf(a.b)} (orb ${a.orb.toFixed(1)}°)`)} onMouseLeave={() => setTip("")} />
          );
        })}
        {pts.map((p, i) => {
          const [tx, ty] = pt(p.lon, 250), [tx2, ty2] = pt(p.lon, 238), [gx, gy] = pt(spreadLons[i], 213), [dx, dy] = pt(spreadLons[i], 177);
          const label = `${nameOf(p.key)} ${p.deg}°${String(p.min).padStart(2, "0")}′ ${p.sign}${p.retro ? " retrograde" : ""}`;
          return (
            <g key={p.key} tabIndex={0} onMouseEnter={() => setTip(label)} onFocus={() => setTip(label)} onMouseLeave={() => setTip("")} onBlur={() => setTip("")} onClick={() => setTip(label)} style={{ cursor: "pointer", outline: "none" }}>
              <line x1={tx} y1={ty} x2={tx2} y2={ty2} stroke="currentColor" strokeOpacity=".6" />
              <text x={gx} y={gy} fill="var(--gold, #c9a85c)" fontSize="20" textAnchor="middle" dominantBaseline="central">{GLYPH[p.key] ?? p.key[0]}</text>
              <text x={dx} y={dy} fill="currentColor" fillOpacity=".75" fontSize="10" textAnchor="middle" dominantBaseline="central">{p.deg}°{p.retro ? "℞" : ""}</text>
            </g>
          );
        })}
        {hasHouses && asc !== undefined && (
          <g fill="currentColor" fontSize="12" fontWeight="600">
            <text x="14" y={C - 8} dominantBaseline="central">AC</text>
            <text x="626" y={C - 8} textAnchor="end" dominantBaseline="central">DC</text>
            {(() => { const [x, y] = pt(chart.points.find((p) => p.key === "Midheaven")!.lon, 312); return <text x={x} y={y} textAnchor="middle" dominantBaseline="central">MC</text>; })()}
            {(() => { const [x, y] = pt(chart.points.find((p) => p.key === "Midheaven")!.lon + 180, 312); return <text x={x} y={y} textAnchor="middle" dominantBaseline="central">IC</text>; })()}
          </g>
        )}
      </svg>
      <figcaption className="mt-2 min-h-[1.5rem] text-center text-sm text-[var(--muted,#9aa)]" aria-live="polite">
        {tip || (hasHouses ? "Tap or hover a planet or aspect line for details." : "No birth time, so houses and angles are not drawn. Signs start at 0° Aries on the left.")}
      </figcaption>
    </figure>
  );
}
