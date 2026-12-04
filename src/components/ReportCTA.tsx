import Link from "next/link";
import ReportArt from "@/components/ReportArt";
import { REPORTS, type ReportKind } from "@/lib/reports";

/** A row of report cards with picture, hook and button. Drop it anywhere. */
export default function ReportCTA({ kinds, title = "Go deeper with your chart", sub }: { kinds: ReportKind[]; title?: string; sub?: string }) {
  return (
    <section className="no-print mt-12">
      <div className="eyebrow">Reports</div>
      <h3 className="font-display mt-3 text-2xl sm:text-3xl">{title}</h3>
      {sub && <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--muted)]">{sub}</p>}
      <div className={`mt-6 grid gap-4 ${kinds.length > 2 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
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
