import Link from "next/link";
import BirthChartTool from "@/components/BirthChartTool";
import ReportCTA from "@/components/ReportCTA";
import JsonLd from "@/components/JsonLd";
import { ZODIAC } from "@/lib/zodiac";
import { SITE } from "@/lib/site";
import { TOOLS, TOOL_NAMES, TOOL_BLURB, METHOD_NOTE } from "@/lib/chartTools";

export default function ToolPage({ path }: { path: string }) {
  const t = TOOLS[path];
  const url = `${SITE.url}${path}`;
  const ld = [
    { "@context": "https://schema.org", "@type": "WebApplication", name: t.h1, url, description: t.description, applicationCategory: "LifestyleApplication", operatingSystem: "Any", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@type": "Organization", name: SITE.name, url: SITE.url } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [{ q: t.short.q, a: t.short.a }, ...t.faq.map((f) => ({ q: f.q, a: f.a }))].map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Astrology", item: `${SITE.url}/astrology` },
      { "@type": "ListItem", position: 3, name: TOOL_NAMES[path], item: url } ] },
  ];
  return (
    <div className="mx-auto max-w-4xl px-6 pt-36 pb-10">
      <JsonLd data={ld} />
      <nav aria-label="Breadcrumb" className="no-print text-sm text-[var(--muted)]">
        <Link href="/" className="hover:text-white">Home</Link> / <Link href="/astrology" className="hover:text-white">Astrology</Link> / <span>{TOOL_NAMES[path]}</span>
      </nav>
      <div className="eyebrow mt-6">{t.eyebrow}</div>
      <h1 className="font-display mt-3 text-4xl sm:text-5xl">{t.h1}</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-[var(--muted)]">{t.lead}</p>

      <div className="mt-8"><BirthChartTool mode={t.mode} /></div>

      <section className="glass mt-14 p-6" aria-label="Short answer">
        <h2 className="font-display text-2xl">{t.short.q}</h2>
        <p className="mt-2 leading-relaxed">{t.short.a}</p>
      </section>

      {t.sections.map((s) => (
        <section key={s.h} className="mt-12">
          <h2 className="font-display text-2xl sm:text-3xl">{s.h}</h2>
          {s.p.map((p, i) => <p key={i} className="mt-3 leading-[1.8] text-[#d8d3e6]">{p}</p>)}
        </section>
      ))}

      <section className="mt-12" aria-label="Free versus paid">
        <h2 className="font-display text-2xl sm:text-3xl">Free chart or paid report?</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="glass p-5"><div className="eyebrow">Free, here</div><p className="mt-2 text-sm leading-relaxed">Your placements, houses, aspects and a short reading of each, instantly and without an account.</p></div>
          <div className="glass p-5"><div className="eyebrow">Reports</div><p className="mt-2 text-sm leading-relaxed">A long, personal written reading that connects your placements into one story, such as <Link className="underline underline-offset-4" href="/reports/soulmate">your soulmate</Link>, <Link className="underline underline-offset-4" href="/reports/marriage">marriage</Link> or <Link className="underline underline-offset-4" href="/reports/pastlife">past life</Link>.</p></div>
        </div>
      </section>

      <section className="mt-12" aria-label="Frequently asked questions">
        <h2 className="font-display text-2xl sm:text-3xl">Frequently asked questions</h2>
        <div className="mt-4 space-y-3">
          {t.faq.map((f) => (
            <details key={f.q} className="glass p-5"><summary className="cursor-pointer font-medium">{f.q}</summary><p className="mt-3 text-sm leading-relaxed text-[#d8d3e6]">{f.a}</p></details>
          ))}
        </div>
      </section>

      <section className="mt-12" aria-label="More free tools">
        <h2 className="font-display text-2xl sm:text-3xl">More free astrology tools</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {t.related.map((r) => (
            <Link key={r} href={r} className="glass block p-5 transition hover:border-white/25"><div className="font-display text-lg">{TOOL_NAMES[r]}</div><p className="mt-1 text-sm text-[var(--muted)]">{TOOL_BLURB[r]}</p></Link>
          ))}
        </div>
        <h3 className="font-display mt-8 text-xl">Learn the twelve signs</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {ZODIAC.map((z) => <li key={z.slug}><Link href={`/astrology/${z.slug}`} className="inline-block rounded-full border border-[var(--line)] bg-white/5 px-3.5 py-1 text-sm hover:border-white/30"><span aria-hidden>{z.glyph}</span> {z.name}</Link></li>)}
        </ul>
        <p className="mt-4 text-sm"><Link className="underline underline-offset-4" href="/guides">Astrology guides</Link> · <Link className="underline underline-offset-4" href="/ask?mode=astro">Ask the orb</Link> · <Link className="underline underline-offset-4" href="/astrology">All astrology</Link></p>
      </section>

      <ReportCTA kinds={["soulmate", "marriage", "pastlife"]} title="Turn your chart into a full reading" />

      <section className="mt-12 text-xs leading-relaxed text-[var(--muted)]" aria-label="How this is calculated">
        <h2 className="font-display text-lg text-[var(--text)]">How this is calculated</h2>
        <p className="mt-2">{METHOD_NOTE}</p>
        <p className="mt-2">Last updated {SITE.updated}.</p>
      </section>
    </div>
  );
}
