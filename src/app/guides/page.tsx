import Link from "next/link";
import type { Metadata } from "next";
import { guidesIn, guidePath } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Western Astrology Guides: Love, Timing and Meaning",
  description: "In-depth western astrology guides on love, exes, timing and meaning, written honestly and grounded in real chart work.",
  alternates: { canonical: "/guides" },
};

export default function GuidesIndex() {
  return (
    <main className="mx-auto max-w-3xl px-6 pt-36 pb-16">
      <div className="eyebrow">Guides</div>
      <h1 className="font-display mt-4 text-4xl sm:text-5xl leading-tight">Western astrology guides</h1>
      <p className="mt-5 text-lg text-[var(--muted)] leading-relaxed">Long, honest guides to the questions people actually ask about love, timing and meaning. Western (tropical) astrology only, built on accurate planetary positions.</p>
      <div className="mt-10 grid gap-4">
        {guidesIn("guides").map((g) => (
          <Link key={g.slug} href={`${guidePath(g)}`} className="glass p-6 transition-all hover:border-white/20">
            <div className="eyebrow">{g.tag} · {g.read}</div>
            <h2 className="font-display mt-3 text-2xl leading-snug">{g.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{g.description}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
