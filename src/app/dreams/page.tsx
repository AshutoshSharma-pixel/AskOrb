import Link from "next/link";
import type { Metadata } from "next";
import { guidesIn, guidePath } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Dream Meanings: What Your Dreams Are Telling You",
  description: "Plain-language dream meaning guides: what common dreams may reflect, what to ask yourself, and when a dream is worth a closer look.",
  alternates: { canonical: "/dreams" },
};

export default function DreamsIndex() {
  return (
    <main className="mx-auto max-w-3xl px-6 pt-36 pb-16">
      <div className="eyebrow">Dream meanings</div>
      <h1 className="font-display mt-4 text-4xl sm:text-5xl leading-tight">Dream meanings</h1>
      <p className="mt-5 text-lg text-[var(--muted)] leading-relaxed">Long, honest guides to the dreams people ask about most. Psychology, symbolism and cultural meaning, plus questions to help you read your own.</p>
      <div className="mt-10 grid gap-4">
        {guidesIn("dreams").map((g) => (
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
