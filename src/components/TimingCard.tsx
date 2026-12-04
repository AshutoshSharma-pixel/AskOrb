"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

type Win = { start: number; end: number; score: number; drivers: string[] };
type Birth = { utc: string; lat: number; lon: number; hasTime: boolean; place: string };
const M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const f = (ms: number) => { const d = new Date(ms); return `${M[d.getUTCMonth()]} ${d.getUTCFullYear()}`; };

export default function TimingCard({ birth }: { birth: Birth }) {
  const [data, setData] = useState<{ windows: Win[]; firdaria: string[]; profections: string[] } | null | "none">(null as any);
  useEffect(() => {
    let alive = true;
    fetch("/api/timing", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ birth }) })
      .then((r) => r.json()).then((j) => alive && setData(j.windows ? j : "none")).catch(() => alive && setData("none"));
    return () => { alive = false; };
  }, [birth]);
  const d = data as { windows: Win[]; firdaria: string[]; profections: string[] } | null | "none";
  if (d === "none") return null;
  const max = d ? Math.max(1, ...d.windows.map((w) => w.score)) : 1;
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-8 rounded-2xl border border-[rgba(233,207,152,0.3)] bg-[rgba(233,207,152,0.05)] p-6">
      <div className="eyebrow">Your partnership timing, next 7 years</div>
      {d === null ? (
        <div className="mt-4 space-y-2.5">{[100, 80, 60].map((w) => <div key={w} className="h-3 animate-pulse rounded-full bg-white/10" style={{ width: `${w}%` }} />)}</div>
      ) : d.windows.length === 0 ? (
        <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">No strong overlaps of timing techniques in the next 7 years. That usually means a steady period, with partnership themes growing from your own choices.</p>
      ) : (
        <ol className="mt-4 space-y-4">
          {d.windows.map((w, i) => (
            <li key={w.start}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-display text-lg">{i === 0 ? "Most promising: " : ""}{f(w.start)}{f(w.start) === f(w.end) ? "" : ` to ${f(w.end)}`}</span>
                <span className="text-xs text-[var(--muted)]">strength {w.score}</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-[var(--gold)]" style={{ width: `${Math.round((w.score / max) * 100)}%` }} /></div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">{w.drivers.slice(0, 3).join(" · ")}</p>
            </li>
          ))}
        </ol>
      )}
      {d && d.firdaria[0] && <p className="mt-4 text-xs text-[#6b6680]">Current planetary period: {d.firdaria[0]}.</p>}
      <p className="mt-3 text-xs leading-relaxed text-[#6b6680]">These are periods when partnership themes are strongest in your chart, calculated from real planetary positions. They are not a promise of an event or a date.</p>
      <Link href="/reports/marriage" className="btn btn-ghost mt-4 !py-2 text-sm">See my full Marriage Report</Link>
    </motion.div>
  );
}
