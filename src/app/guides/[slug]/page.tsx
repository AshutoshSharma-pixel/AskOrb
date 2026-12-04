import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { GUIDES, bySlugGuide, guideWords } from "@/lib/guides";
import JsonLd from "@/components/JsonLd";
import ReportCTA from "@/components/ReportCTA";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = bySlugGuide(slug);
  if (!g) return {};
  return {
    title: g.title,
    description: g.description,
    keywords: g.keywords,
    alternates: { canonical: `/guides/${g.slug}` },
    openGraph: { type: "article", title: g.title, description: g.description, publishedTime: g.date, modifiedTime: g.updated },
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = bySlugGuide(slug);
  if (!g) notFound();
  const url = `${SITE.url}/guides/${g.slug}`;
  const more = GUIDES.filter((x) => x.slug !== g.slug).slice(0, 2);

  return (
    <article className="mx-auto max-w-2xl px-6 pt-36 pb-10">
      <JsonLd data={[
        { "@context": "https://schema.org", "@type": "Article", headline: g.title, description: g.description, datePublished: g.date, dateModified: g.updated, wordCount: guideWords(g), inLanguage: "en", mainEntityOfPage: url, author: { "@type": "Organization", name: "AskOrb" }, publisher: { "@type": "Organization", name: "AskOrb", url: SITE.url } },
        { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: g.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
        { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE.url }, { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE.url}/guides` }, { "@type": "ListItem", position: 3, name: g.title, item: url }] },
      ]} />
      <Link href="/guides" className="text-sm text-[var(--muted)] hover:text-white">← All guides</Link>
      <div className="eyebrow mt-10">{g.tag} · {g.read}</div>
      <h1 className="font-display mt-4 text-4xl sm:text-5xl leading-tight">{g.title}</h1>
      <p className="mt-3 text-xs text-[var(--muted)]">Updated {g.updated}</p>
      <div className="mt-8 space-y-5">
        {g.intro.map((t, i) => (
          <p key={i} className={i === 0 ? "text-lg leading-relaxed text-[var(--muted)]" : "text-[17px] leading-[1.9] text-[#d8d3e6]"}>{t}</p>
        ))}
      </div>

      <nav aria-label="Contents" className="glass mt-10 p-6">
        <div className="eyebrow">In this guide</div>
        <ol className="mt-4 space-y-2 text-sm">
          {g.sections.map((s) => (
            <li key={s.id}><a href={`#${s.id}`} className="text-[#d8d3e6] hover:text-[var(--gold)]">{s.h}</a></li>
          ))}
          <li><a href="#faq" className="text-[#d8d3e6] hover:text-[var(--gold)]">Frequently asked questions</a></li>
        </ol>
      </nav>

      {g.sections.map((s) => (
        <section key={s.id} id={s.id} className="mt-12 scroll-mt-28">
          <h2 className="font-display text-2xl sm:text-3xl text-[var(--gold)]">{s.h}</h2>
          <div className="mt-5 space-y-5">
            {s.p.map((t, i) => (
              <p key={i} className="text-[17px] leading-[1.9] text-[#d8d3e6]">{t}</p>
            ))}
          </div>
        </section>
      ))}

      <ReportCTA kinds={g.cta} title={g.ctaTitle} sub={g.ctaSub} />

      <section id="faq" className="mt-16 scroll-mt-28">
        <h2 className="font-display text-2xl sm:text-3xl text-[var(--gold)]">Frequently asked questions</h2>
        <div className="mt-6 space-y-3">
          {g.faq.map((f) => (
            <details key={f.q} className="glass group p-5">
              <summary className="cursor-pointer font-display text-lg leading-snug">{f.q}</summary>
              <p className="mt-3 text-[16px] leading-[1.85] text-[#d8d3e6]">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <p className="mt-12 text-xs leading-relaxed text-[var(--muted)]">
        AskOrb readings are for reflection and entertainment. They are not medical, legal, financial or mental health advice and cannot predict another person's choices.
      </p>

      <div className="mt-12 flex flex-wrap gap-3 text-sm">
        {g.related.map((r) => (
          <Link key={r} href={r} className="glass px-4 py-2 hover:border-white/25">{r.replace("/", "").replace("reports/", "").replace(/-/g, " ") || "home"}</Link>
        ))}
      </div>

      {more.length > 0 && (
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {more.map((o) => (
            <Link key={o.slug} href={`/guides/${o.slug}`} className="glass p-6 transition-all hover:border-white/20">
              <div className="eyebrow">{o.tag}</div>
              <div className="font-display mt-3 text-lg leading-snug">{o.title}</div>
            </Link>
          ))}
        </div>
      )}
    </article>
  );
}
