import Link from "next/link";
import { notFound } from "next/navigation";
import { bySlugGuide, guideWords, guidePath, guidesIn } from "@/lib/guides";
import JsonLd from "@/components/JsonLd";
import ReportCTA from "@/components/ReportCTA";
import { SITE } from "@/lib/site";
import ReadMore from "@/components/ReadMore";
import { linkify } from "@/lib/linkify";

export default function GuideView({ slug, section }: { slug: string; section: "guides" | "dreams" }) {
  const g = bySlugGuide(slug, section);
  if (!g) notFound();
  const url = `${SITE.url}${guidePath(g)}`;
  const hub = section === "dreams" ? { name: "Dream meanings", href: "/dreams" } : { name: "Guides", href: "/guides" };
  const self = guidePath(g);
  const used = new Set<string>();
  const CROSS: Record<string, string[]> = {
    "will-my-ex-come-back-astrology": ["dream-about-your-ex", "dream-about-cheating", "dream-about-your-crush"],
    "when-will-i-get-lucky-astrology": ["dream-about-your-crush", "dream-about-someone-you-havent-seen-in-years"],
    "north-node-astrology-soul-purpose": ["recurring-dreams-meaning", "dream-about-someone-you-havent-seen-in-years"],
    "saturn-return-astrology": ["recurring-dreams-meaning", "dream-about-being-chased"],
    "dream-about-someone": ["will-my-ex-come-back-astrology", "north-node-astrology-soul-purpose"],
    "dream-about-your-ex": ["will-my-ex-come-back-astrology"],
    "dream-about-cheating": ["will-my-ex-come-back-astrology"],
    "dream-about-your-crush": ["when-will-i-get-lucky-astrology"],
    "dream-about-someone-you-havent-seen-in-years": ["north-node-astrology-soul-purpose"],
    "dream-about-someone-who-died": ["north-node-astrology-soul-purpose"],
    "recurring-dreams-meaning": ["saturn-return-astrology"],
    "dream-about-being-chased": ["saturn-return-astrology"],
    "dream-about-teeth-falling-out": ["saturn-return-astrology"],
    "dream-about-being-pregnant": ["when-will-i-get-lucky-astrology"],
  };
  const more = guidesIn(section).filter((x) => x.slug !== g.slug);

  return (
    <article className="mx-auto max-w-2xl px-6 pt-36 pb-10">
      <JsonLd data={[
        { "@context": "https://schema.org", "@type": "Article", headline: g.title, description: g.description, datePublished: g.date, dateModified: g.updated, wordCount: guideWords(g), inLanguage: "en", mainEntityOfPage: url, author: { "@type": "Organization", name: "AskOrb" }, publisher: { "@type": "Organization", name: "AskOrb", url: SITE.url } },
        { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: g.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
        { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE.url }, { "@type": "ListItem", position: 2, name: hub.name, item: `${SITE.url}${hub.href}` }, { "@type": "ListItem", position: 3, name: g.title, item: url }] },
      ]} />
      <Link href={hub.href} className="text-sm text-[var(--muted)] hover:text-white">← All {hub.name.toLowerCase()}</Link>
      <div className="eyebrow mt-10">{g.tag} · {g.read}</div>
      <h1 className="font-display mt-4 text-4xl sm:text-5xl leading-tight">{g.title}</h1>
      <p className="mt-3 text-xs text-[var(--muted)]">Updated {g.updated}</p>
      <div className="mt-8 space-y-5">
        {g.intro.map((t, i) => (
          <p key={i} className={i === 0 ? "text-lg leading-relaxed text-[var(--muted)]" : "text-[17px] leading-[1.9] text-[#d8d3e6]"}>{linkify(t, self, used)}</p>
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
              <p key={i} className="text-[17px] leading-[1.9] text-[#d8d3e6]">{linkify(t, self, used)}</p>
            ))}
          </div>
          {s.table && (
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[540px] text-sm leading-relaxed text-[#d8d3e6]">
                <caption className="sr-only">{s.table.caption}</caption>
                <thead><tr className="text-left text-[var(--muted)]">{s.table.head.map((h) => <th key={h} scope="col" className="py-2 pr-4 font-normal">{h}</th>)}</tr></thead>
                <tbody>
                  {s.table.rows.map((r) => (
                    <tr key={r[0]} className="border-t border-white/10 align-top">
                      <th scope="row" className="py-3 pr-4 text-left font-medium">{r[0]}</th>
                      {r.slice(1).map((c, i) => <td key={i} className="py-3 pr-4">{c}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ))}

      {g.cta.length > 0 ? (
        <>
        {section !== "dreams" && (
          <p className="no-print mt-10 text-sm text-[var(--muted)]">Free tools: <Link className="underline underline-offset-4" href="/birth-chart">birth chart calculator</Link> · <Link className="underline underline-offset-4" href="/big-3">Big 3</Link> · <Link className="underline underline-offset-4" href="/rising-sign">rising sign</Link> · <Link className="underline underline-offset-4" href="/moon-sign">Moon sign</Link></p>
        )}
        <ReportCTA kinds={g.cta} title={g.ctaTitle} sub={g.ctaSub} />
        </>
      ) : (
        <section className="glass mt-12 p-8 text-center">
          <div className="eyebrow">Free dream interpreter</div>
          <h3 className="font-display mt-3 text-2xl sm:text-3xl">{g.ctaTitle}</h3>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[var(--muted)]">{g.ctaSub}</p>
          <Link href="/dream" className="btn btn-primary mt-6">Interpret my dream free</Link>
        </section>
      )}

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

      {g.sources && (
        <section id="sources" className="mt-12">
          <h2 className="font-display text-xl">Research mentioned in this guide</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--muted)]">
            {g.sources.map((x) => (
              <li key={x.label}>{x.href ? <a href={x.href} target="_blank" rel="noopener" className="underline underline-offset-4 hover:text-white">{x.label}</a> : x.label}</li>
            ))}
          </ul>
        </section>
      )}

      <p className="mt-12 text-xs leading-relaxed text-[var(--muted)]">
        AskOrb readings are for reflection and entertainment. They are not medical, legal, financial or mental health advice and cannot predict another person's choices.
      </p>

      <div className="mt-12 flex flex-wrap gap-3 text-sm">
        {g.related.map((r) => (
          <Link key={r} href={r} className="glass px-4 py-2 hover:border-white/25">{r.replace("/", "").replace("reports/", "").replace("dreams/", "").replace(/-/g, " ") || "home"}</Link>
        ))}
      </div>

      {more.length > 0 && (
        <section className="mt-14">
          <div className="eyebrow">{section === "dreams" ? "More dream meanings" : "More guides"}</div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {more.map((o) => (
              <Link key={o.slug} href={guidePath(o)} className="glass p-5 transition-all hover:border-white/20">
                <div className="font-display text-base leading-snug">{o.title.split(":")[0]}</div>
                <div className="mt-2 text-xs leading-relaxed text-[var(--muted)]">{o.description.length > 110 ? o.description.slice(0, 107).trimEnd() + "..." : o.description}</div>
              </Link>
            ))}
          </div>
          <Link href={hub.href} className="mt-5 inline-block text-sm text-[var(--violet-soft)] hover:text-white">All {hub.name.toLowerCase()} →</Link>
        </section>
      )}
      <div className="-mx-6"><ReadMore slugs={CROSS[g.slug] || []} title={section === "dreams" ? "Related astrology guides" : "Related dream meanings"} /></div>
    </article>
  );
}
