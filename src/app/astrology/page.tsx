import Link from "next/link";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import ReportCTA from "@/components/ReportCTA";
import { ZODIAC } from "@/lib/zodiac";
import { SITE } from "@/lib/site";
import { TOOL_PATHS, TOOL_NAMES, TOOL_BLURB } from "@/lib/chartTools";

export const metadata: Metadata = {
  title: { absolute: "Western Astrology: Free Birth Chart, Signs & Guides | AskOrb" },
  description: "Free Western astrology tools and guides: birth chart calculator, Big 3, rising sign and Moon sign, plus meanings of all twelve zodiac signs.",
  alternates: { canonical: "/astrology" },
};

export default function AstrologyPage() {
  const ld = { "@context": "https://schema.org", "@type": "CollectionPage", name: "Western astrology", url: `${SITE.url}/astrology`, hasPart: TOOL_PATHS.map((p) => ({ "@type": "WebApplication", name: TOOL_NAMES[p], url: `${SITE.url}${p}` })) };
  return (
    <div className="mx-auto max-w-5xl px-6 pt-36 pb-10">
      <JsonLd data={ld} />
      <div className="eyebrow">Western astrology</div>
      <h1 className="font-display mt-4 text-4xl sm:text-6xl">Free <span className="text-gradient">astrology</span> tools</h1>
      <p className="mt-5 max-w-xl leading-relaxed text-[var(--muted)]">Calculated from the real sky at the moment and place you were born, using the Swiss Ephemeris. Tropical zodiac. Free, no sign-up.</p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {TOOL_PATHS.map((p, i) => (
          <Link key={p} href={p} className={`glass block p-6 transition-all hover:-translate-y-1 hover:border-white/25 ${i === 0 ? "sm:col-span-2" : ""}`}>
            <div className="font-display text-2xl">{TOOL_NAMES[p]}</div>
            <p className="mt-2 text-sm text-[var(--muted)]">{TOOL_BLURB[p]}</p>
            <span className="mt-4 inline-block text-sm text-[var(--gold)]">Open the tool →</span>
          </Link>
        ))}
      </div>

      <h2 className="font-display mt-16 text-3xl">The twelve zodiac signs</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ZODIAC.map((z) => (
          <Link key={z.slug} href={`/astrology/${z.slug}`} className="glass p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white/20">
            <div className="text-4xl text-[var(--gold)]" aria-hidden>{z.glyph}</div>
            <div className="font-display mt-2 text-2xl">{z.name}</div>
            <div className="text-xs text-[var(--muted)]">{z.dates} · {z.element} · {z.modality}</div>
          </Link>
        ))}
      </div>

      <p className="mt-10 text-sm text-[var(--muted)]">Keep learning: <Link className="underline underline-offset-4" href="/guides">astrology guides</Link> · <Link className="underline underline-offset-4" href="/ask?mode=astro">ask the orb about your chart</Link> · <Link className="underline underline-offset-4" href="/reports">full reports</Link></p>
      <ReportCTA kinds={["soulmate", "marriage", "pastlife"]} title="Go deeper with your chart" />
    </div>
  );
}
