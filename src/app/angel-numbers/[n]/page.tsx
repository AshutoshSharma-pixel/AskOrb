import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ANGEL_NUMBERS, byNumber } from "@/lib/angel";

export function generateStaticParams() {
  return ANGEL_NUMBERS.map((a) => ({ n: a.n }));
}

export async function generateMetadata({ params }: { params: Promise<{ n: string }> }): Promise<Metadata> {
  const { n } = await params;
  const a = byNumber(n);
  if (!a) return {};
  return {
    title: `${a.n} angel number meaning - ${a.title} | AskOrb`,
    description: `What does ${a.n} mean? ${a.short} Meaning in love, work and your daily life.`,
    // Short pages: kept out of Google's index until they are expanded, so they don't weigh on the site's quality.
    robots: { index: false, follow: true },
  };
}

export default async function AngelNumberPage({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params;
  const a = byNumber(n);
  if (!a) notFound();

  return (
    <div className="mx-auto max-w-3xl px-6 pt-36 pb-10">
      <Link href="/angel-numbers" className="text-sm text-[var(--muted)] hover:text-white">← All angel numbers</Link>
      <div className="mt-8 font-display text-8xl sm:text-9xl text-gradient">{a.n}</div>
      <h1 className="font-display mt-4 text-3xl sm:text-5xl">{a.title}</h1>
      <p className="mt-5 text-lg text-[var(--muted)] leading-relaxed">{a.short}</p>

      <div className="mt-12 grid gap-5">
        <section className="glass p-8"><div className="eyebrow">In love</div><p className="mt-3 leading-[1.8] text-[#d8d3e6]">{a.love}</p></section>
        <section className="glass p-8"><div className="eyebrow">In work and goals</div><p className="mt-3 leading-[1.8] text-[#d8d3e6]">{a.work}</p></section>
        <section className="glass p-8"><div className="eyebrow">The message</div><p className="mt-3 font-display text-2xl leading-snug">{a.message}</p></section>
      </div>
      <p className="mt-8 text-xs text-[#6b6680]">Angel number meanings are traditional interpretations offered for reflection and entertainment.</p>

      <div className="glass mt-12 p-8 text-center">
        <p className="font-display text-2xl">Seeing {a.n} after a strange dream?</p>
        <Link href="/dream" className="btn btn-primary mt-6">Interpret my dream</Link>
      </div>
    </div>
  );
}
