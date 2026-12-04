import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ZODIAC, bySlug } from "@/lib/zodiac";

export function generateStaticParams() {
  return ZODIAC.map((z) => ({ sign: z.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ sign: string }> }): Promise<Metadata> {
  const { sign } = await params;
  const z = bySlug(sign);
  if (!z) return {};
  return {
    title: `${z.name} zodiac sign: traits, love and career | AskOrb`,
    description: `${z.name} (${z.dates}): personality, love, career and growth edges of the ${z.element.toLowerCase()} sign ruled by ${z.ruler}.`,
  };
}

export default async function SignPage({ params }: { params: Promise<{ sign: string }> }) {
  const { sign } = await params;
  const z = bySlug(sign);
  if (!z) notFound();
  const facts = [["Dates", z.dates], ["Element", z.element], ["Modality", z.modality], ["Ruler", z.ruler]];

  return (
    <div className="mx-auto max-w-3xl px-6 pt-36 pb-10">
      <Link href="/astrology" className="text-sm text-[var(--muted)] hover:text-white">← Western astrology</Link>
      <div className="mt-8 text-7xl text-[var(--gold)]">{z.glyph}</div>
      <h1 className="font-display mt-4 text-5xl sm:text-7xl text-gradient">{z.name}</h1>
      <div className="mt-5 flex gap-2 flex-wrap">
        {z.keywords.map((k) => <span key={k} className="rounded-full border border-[var(--line)] bg-white/5 px-3.5 py-1 text-xs tracking-wide text-[var(--violet-soft)]">{k}</span>)}
      </div>
      <p className="mt-8 text-lg leading-[1.8] text-[#d8d3e6]">{z.overview}</p>
      <div className="glass mt-10 grid grid-cols-2 gap-px overflow-hidden bg-[var(--line)] sm:grid-cols-4">
        {facts.map(([k, v]) => (
          <div key={k} className="bg-[var(--bg)] p-5"><div className="eyebrow">{k}</div><div className="mt-2 text-[15px]">{v}</div></div>
        ))}
      </div>
      <p className="mt-3 text-xs text-[#6b6680]">Tropical zodiac. Sign dates can shift by a day from year to year, so if you were born on the edge, your birth chart gives your exact Sun sign.</p>
      <div className="mt-8 grid gap-5">
        {[["In love", z.love], ["At work", z.career], ["Growth edge", z.shadow]].map(([h, t]) => (
          <section key={h} className="glass p-8"><div className="eyebrow">{h}</div><p className="mt-3 leading-[1.8] text-[#d8d3e6]">{t}</p></section>
        ))}
      </div>
      <div className="glass mt-12 p-8 text-center">
        <p className="font-display text-2xl">Your Sun is only one part of the story.</p>
        <p className="mt-2 text-[var(--muted)]">Find your Moon, rising sign and planets with a free birth chart.</p>
        <Link href="/birth-chart" className="btn btn-primary mt-6">Calculate my chart</Link>
        <p className="mt-4 text-sm text-[var(--muted)]">Or find just one: <Link className="underline underline-offset-4" href="/big-3">Big 3</Link> · <Link className="underline underline-offset-4" href="/moon-sign">Moon sign</Link> · <Link className="underline underline-offset-4" href="/rising-sign">Rising sign</Link></p>
      </div>
    </div>
  );
}
