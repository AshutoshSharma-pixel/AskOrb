import Link from "next/link";
import ReportArt from "@/components/ReportArt";
import { REPORTS, type ReportKind } from "@/lib/reports";

function DreamArt() {
  const stars = [[40, 50, 1.2], [90, 28, 0.9], [130, 80, 1.4], [70, 120, 0.8], [300, 40, 1.3], [340, 90, 1], [270, 100, 0.8], [365, 35, 0.9], [160, 30, 0.8], [230, 25, 1.1]];
  return (
    <svg viewBox="0 0 400 200" className="block h-full w-full transition-transform duration-700 group-hover:scale-105" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Dream report artwork">
      <defs>
        <radialGradient id="dream-bg" cx="50%" cy="35%" r="80%"><stop offset="0%" stopColor="#2b2166" /><stop offset="100%" stopColor="#07060d" /></radialGradient>
        <linearGradient id="dream-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#f6e7bf" /><stop offset="100%" stopColor="#c9a45c" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#dream-bg)" />
      {stars.map(([x, y, r]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#fff" opacity="0.7" />)}
      <circle cx="200" cy="82" r="58" fill="#8b6cf6" opacity="0.16" />
      <path d="M214 40a44 44 0 1 0 28 66 36 36 0 0 1-28-66z" fill="url(#dream-gold)" />
      <path d="M0 158q50-22 100 0t100 0 100 0 100 0v42H0z" fill="#8b6cf6" opacity="0.28" />
      <path d="M0 174q50-18 100 0t100 0 100 0 100 0v26H0z" fill="#b9a6ff" opacity="0.22" />
    </svg>
  );
}

/** A row of report cards with picture, hook and button. Drop it anywhere. */
export default function ReportCTA({ kinds, title = "Go deeper with your chart", sub, dream = false }: { kinds: ReportKind[]; title?: string; sub?: string; dream?: boolean }) {
  return (
    <section className="no-print mt-12">
      <div className="eyebrow">Reports</div>
      <h3 className="font-display mt-3 text-2xl sm:text-3xl">{title}</h3>
      {sub && <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--muted)]">{sub}</p>}
      <div className={`mt-6 grid gap-4 ${kinds.length + (dream ? 1 : 0) > 2 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
        {dream && (
          <Link href="/dream" className="glass group block overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:border-white/25">
            <div className="relative h-36 overflow-hidden">
              <DreamArt />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(7,6,13,0.85)] to-transparent" />
            </div>
            <div className="p-5">
              <div className="font-display text-xl">Dream Report</div>
              <p className="mt-1 text-sm text-[var(--muted)]">What is your dream asking of you?</p>
              <span className="btn btn-primary mt-4 !py-2.5 text-sm">Start with a free reading</span>
            </div>
          </Link>
        )}
        {kinds.map((k) => (
          <Link key={k} href={`/reports/${k}`} className="glass group block overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:border-white/25">
            <div className="relative h-36 overflow-hidden">
              <ReportArt kind={k} className="h-full transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(7,6,13,0.85)] to-transparent" />
            </div>
            <div className="p-5">
              <div className="font-display text-xl">{REPORTS[k].name}</div>
              <p className="mt-1 text-sm text-[var(--muted)]">{REPORTS[k].hook}</p>
              <span className="btn btn-primary mt-4 !py-2.5 text-sm">{REPORTS[k].cta}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
