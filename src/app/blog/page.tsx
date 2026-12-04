import Link from "next/link";
import type { Metadata } from "next";
import { POSTS } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog - Dreams, tarot, angel numbers and astrology | AskOrb",
  description: "Guides to dream meanings, tarot for beginners, angel numbers and your birth chart.",
};

export default function BlogIndex() {
  return (
    <div className="mx-auto max-w-5xl px-6 pt-36 pb-10">
      <div className="eyebrow">The journal</div>
      <h1 className="font-display mt-4 text-4xl sm:text-6xl">Guides for the <span className="text-gradient">curious mind.</span></h1>
      <p className="mt-5 max-w-xl text-[var(--muted)] leading-relaxed">Plain-spoken guides to dreams, tarot, angel numbers and astrology.</p>
      <div className="mt-14 grid gap-5 md:grid-cols-2">
        {POSTS.map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="glass group block p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-white/20">
            <div className="flex items-center justify-between"><span className="eyebrow">{p.tag}</span><span className="text-xs text-[#6b6680]">{p.read}</span></div>
            <h2 className="font-display mt-8 text-2xl leading-snug">{p.title}</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--muted)]">{p.description}</p>
            <div className="mt-8 text-sm text-[var(--violet-soft)] group-hover:text-white transition-colors">Read <span className="inline-block transition-transform group-hover:translate-x-1">→</span></div>
          </Link>
        ))}
      </div>
    </div>
  );
}
