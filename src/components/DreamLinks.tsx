import Link from "next/link";
import { guidesIn, guidePath } from "@/lib/guides";

// Compact hub block that links to every dream-meaning page. Used on pages outside the dreams section.
export default function DreamLinks({ title = "Dream meanings, explained" }: { title?: string }) {
  const items = guidesIn("dreams");
  return (
    <section className="mx-auto mt-16 max-w-3xl px-6">
      <div className="eyebrow">Browse</div>
      <h2 className="font-display mt-3 text-2xl sm:text-3xl">{title}</h2>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {items.map((d) => (
          <li key={d.slug}>
            <Link href={guidePath(d)} className="glass block p-4 text-sm leading-snug text-[#d8d3e6] transition-all hover:border-white/25 hover:text-white">
              {d.title.split(":")[0]}
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/dreams" className="mt-5 inline-block text-sm text-[var(--violet-soft)] hover:text-white">All dream meanings →</Link>
    </section>
  );
}
