import Link from "next/link";
import { GUIDES, guidePath } from "@/lib/guides";

// "Read next" block that links to guide and dream-meaning pages by slug.
export default function ReadMore({ slugs, title = "Read next" }: { slugs: string[]; title?: string }) {
  const items = slugs.map((s) => GUIDES.find((g) => g.slug === s)).filter((g): g is NonNullable<typeof g> => !!g);
  if (!items.length) return null;
  return (
    <section className="mx-auto mt-16 max-w-3xl px-6 pb-4">
      <div className="eyebrow">{title}</div>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {items.map((g) => (
          <li key={g.slug}>
            <Link href={guidePath(g)} className="glass block p-4 transition-all hover:border-white/25">
              <div className="text-[11px] uppercase tracking-[0.16em] text-[var(--gold)]">{g.section === "dreams" ? "Dream meaning" : "Guide"}</div>
              <div className="font-display mt-1.5 text-base leading-snug">{g.title.split(":")[0]}</div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
