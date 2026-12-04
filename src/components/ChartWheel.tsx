"use client";

import { motion } from "framer-motion";
import type { Chart } from "@/lib/chart";
import { ZODIAC } from "@/lib/zodiac";

const GLYPH: Record<string, string> = {
  Sun: "☉", Moon: "☽", Mercury: "☿", Venus: "♀", Mars: "♂", Jupiter: "♃", Saturn: "♄", Uranus: "♅", Neptune: "♆", Pluto: "♇",
};

export default function ChartWheel({ chart }: { chart: Chart }) {
  const cx = 250, cy = 250;
  const rot = chart.ascendant ? -chart.ascendant.lon : 0; // rising sign sits at the left (9 o clock) like a traditional wheel
  const pt = (lon: number, r: number) => {
    const a = ((lon + rot) * Math.PI) / 180;
    const round = (n: number) => Math.round(n * 100) / 100;
    return [round(cx - r * Math.cos(a)), round(cy + r * Math.sin(a))] as const; // counter-clockwise from the left
  };

  // Spread nearby planets a little so glyphs do not overlap.
  const sorted = [...chart.placements].sort((a, b) => a.lon - b.lon);
  const adj: Record<string, number> = {};
  let prev = -999;
  for (const p of sorted) {
    let l = p.lon;
    if (l - prev < 7) l = prev + 7;
    adj[p.body] = l;
    prev = l;
  }

  return (
    <svg viewBox="0 0 500 500" className="w-full max-w-[520px] mx-auto" role="img" aria-label="Birth chart wheel">
      <defs>
        <radialGradient id="wheelGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#6d4df0" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#6d4df0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={245} fill="url(#wheelGlow)" />
      <motion.g initial={{ opacity: 0, rotate: -20 }} animate={{ opacity: 1, rotate: 0 }} style={{ transformOrigin: "250px 250px" }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}>
        <circle cx={cx} cy={cy} r={228} fill="none" stroke="rgba(255,255,255,0.18)" />
        <circle cx={cx} cy={cy} r={182} fill="none" stroke="rgba(255,255,255,0.12)" />
        <circle cx={cx} cy={cy} r={70} fill="none" stroke="rgba(255,255,255,0.08)" />
        {ZODIAC.map((z, i) => {
          const [x1, y1] = pt(i * 30, 182);
          const [x2, y2] = pt(i * 30, 228);
          const [gx, gy] = pt(i * 30 + 15, 205);
          return (
            <g key={z.name}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,0.18)" />
              <text x={gx} y={gy} fill="#e9cf98" fontSize="18" textAnchor="middle" dominantBaseline="central">{z.glyph}</text>
            </g>
          );
        })}
        {chart.ascendant && (() => {
          const [ax, ay] = pt(chart.ascendant.lon, 70);
          const [bx, by] = pt(chart.ascendant.lon, 235);
          return (
            <g>
              <line x1={ax} y1={ay} x2={bx} y2={by} stroke="#e9cf98" strokeWidth="1.5" />
              <text x={bx - 2} y={by - 8} fill="#e9cf98" fontSize="11" textAnchor="end">ASC</text>
            </g>
          );
        })()}
        {chart.placements.map((p) => {
          const [x, y] = pt(adj[p.body], 150);
          const [tx, ty] = pt(p.lon, 182);
          const [ix, iy] = pt(p.lon, 176);
          return (
            <g key={p.body}>
              <line x1={ix} y1={iy} x2={tx} y2={ty} stroke="rgba(185,166,255,0.6)" />
              <circle cx={x} cy={y} r={13} fill="rgba(13,11,24,0.9)" stroke="rgba(185,166,255,0.5)" />
              <text x={x} y={y + 1} fill="#ece8f5" fontSize="15" textAnchor="middle" dominantBaseline="central">{GLYPH[p.body]}</text>
            </g>
          );
        })}
      </motion.g>
    </svg>
  );
}
