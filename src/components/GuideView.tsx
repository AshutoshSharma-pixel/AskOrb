import Link from "next/link";
import { notFound } from "next/navigation";
import { bySlugGuide, guideWords, guidePath, guidesIn } from "@/lib/guides";
import JsonLd from "@/components/JsonLd";
import ReportCTA from "@/components/ReportCTA";
import { SITE } from "@/lib/site";
import ReadMore from "@/components/ReadMore";
import { linkify } from "@/lib/linkify";
import type { ReportKind } from "@/lib/reports";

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
    "11th-house-astrology": ["dream-about-someone-you-havent-seen-in-years", "dream-about-someone"],
    "moon-in-scorpio": ["recurring-dreams-meaning", "dream-about-your-ex", "dream-about-cheating"],
    "8th-house-astrology": ["dream-about-someone-who-died", "snake-dream-meaning"],
    "2nd-house-astrology": ["dream-about-teeth-falling-out", "recurring-dreams-meaning"],
    "spider-dream-meaning": ["moon-in-scorpio", "8th-house-astrology"],
    "stellium-astrology": ["recurring-dreams-meaning"],
    "12th-house-astrology": ["recurring-dreams-meaning", "spider-dream-meaning", "dream-about-someone-who-died"],
    "10th-house-astrology": ["dream-about-being-chased", "dream-about-teeth-falling-out"],
    "5th-house-astrology": ["dream-about-your-crush", "dream-about-being-pregnant"],
    "4th-house-astrology": ["dream-about-someone-who-died", "dream-about-tornadoes"],
    "dream-about-tornadoes": ["4th-house-astrology", "saturn-return-astrology"],
    "6th-house-astrology": ["recurring-dreams-meaning", "dream-about-teeth-falling-out", "dream-about-being-chased"],
    "7th-house-astrology": ["dream-about-your-ex", "dream-about-your-crush", "dream-about-cheating"],
    "saturn-return-astrology": ["recurring-dreams-meaning", "dream-about-being-chased"],
    "snake-dream-meaning": ["saturn-return-astrology", "north-node-astrology-soul-purpose"],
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
  // Astrology reports shown next to the Dream Report on each dream page.
  const DREAM_REPORTS: Record<string, ReportKind[]> = {
    "dream-about-tornadoes": ["pastlife", "soulmate"],
    "spider-dream-meaning": ["pastlife", "soulmate"],
    "snake-dream-meaning": ["pastlife", "soulmate"],
    "dream-about-someone": ["soulmate", "compat"],
    "dream-about-your-ex": ["soulmate", "compat"],
    "dream-about-your-crush": ["soulmate", "compat"],
    "dream-about-cheating": ["marriage", "compat"],
    "dream-about-being-pregnant": ["marriage", "pastlife"],
    "dream-about-someone-you-havent-seen-in-years": ["soulmate", "pastlife"],
    "recurring-dreams-meaning": ["pastlife", "soulmate"],
    "dream-about-someone-who-died": ["pastlife"],
    "dream-about-teeth-falling-out": ["pastlife"],
    "dream-about-being-chased": ["pastlife"],
  };
  // Tool box shown after the intro of each astrology guide.
  const GUIDE_BOX: Record<string, { title: string; text: string; href: string; label: string }> = {
    "11th-house-astrology": { title: "What is in your 11th house?", text: "Calculate it free, or ask the chart chat one question about it.", href: "/house-calculator", label: "Find my 11th house" },
    "moon-in-scorpio": { title: "Is your Moon in Scorpio?", text: "Check it free with your birth date, or ask the chart chat one question.", href: "/moon-sign", label: "Check my Moon sign" },
    "8th-house-astrology": { title: "What is in your 8th house?", text: "Calculate it free, or ask the chart chat one question about it.", href: "/house-calculator", label: "Find my 8th house" },
    "2nd-house-astrology": { title: "What is in your 2nd house?", text: "Calculate it free, or ask the chart chat one question about money.", href: "/house-calculator", label: "Find my 2nd house" },
    "stellium-astrology": { title: "Do you have a stellium?", text: "Get your free chart and count the planets in each sign and house, or ask the chart chat to do it.", href: "/birth-chart", label: "Check my chart" },
    "12th-house-astrology": { title: "What is in your 12th house?", text: "Calculate it free, or ask the chart chat one question about it.", href: "/house-calculator", label: "Find my 12th house" },
    "10th-house-astrology": { title: "What is in your 10th house?", text: "Calculate it free, or ask the chart chat one question about your career.", href: "/house-calculator", label: "Find my 10th house" },
    "5th-house-astrology": { title: "What is in your 5th house?", text: "Calculate it free, or ask the chart chat one question about love.", href: "/house-calculator", label: "Find my 5th house" },
    "4th-house-astrology": { title: "What is in your 4th house?", text: "Calculate it free, or ask the chart chat one question about home and family.", href: "/house-calculator", label: "Find my 4th house" },
    "6th-house-astrology": { title: "What is in your 6th house?", text: "Calculate it free, or ask the chart chat one question about it.", href: "/house-calculator", label: "Find my 6th house" },
    "7th-house-astrology": { title: "What is in your 7th house?", text: "Calculate it free, or ask the chart chat one question about it.", href: "/house-calculator", label: "Find my 7th house" },
  };
  const box = GUIDE_BOX[g.slug] || { title: "See this in your own chart", text: "Calculate your chart free, or ask the chart chat one question.", href: "/birth-chart", label: "Get my birth chart" };
  const more = guidesIn(section).filter((x) => x.slug !== g.slug);

  return (
    <article className="mx-auto max-w-4xl px-6 pt-36 pb-10">
      <JsonLd data={[
        { "@context": "https://schema.org", "@type": "Article", headline: g.title, description: g.description, datePublished: g.date, dateModified: g.updated, wordCount: guideWords(g), inLanguage: "en", mainEntityOfPage: url, keywords: g.keywords.join(", "), ...(g.sources ? { citation: g.sources.map((x) => ({ "@type": "CreativeWork", name: x.title, ...(x.href ? { url: x.href } : {}) })) } : {}), author: { "@type": "Organization", name: "AskOrb" }, publisher: { "@type": "Organization", name: "AskOrb", url: SITE.url } },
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

      {section === "dreams" && (
        <aside aria-label="Dream tools" className="no-print glass mt-10 flex flex-wrap items-center justify-between gap-4 p-5">
          <p className="min-w-0 flex-1 basis-64 text-sm leading-relaxed text-[#d8d3e6]"><span className="font-display text-lg text-white">Had this dream?</span><br />Get a free reading, or ask the dream chat one question.</p>
          <div className="flex flex-wrap gap-2">
            <Link href="/dream" className="btn btn-primary !px-5 !py-2.5 text-sm">Interpret my dream</Link>
            <Link href="/ask?mode=dream" className="btn btn-ghost !px-5 !py-2.5 text-sm">Open dream chat</Link>
          </div>
        </aside>
      )}

      {section === "guides" && (
        <aside aria-label="Chart tools" className="no-print glass mt-10 flex flex-wrap items-center justify-between gap-4 p-5">
          <p className="min-w-0 flex-1 basis-64 text-sm leading-relaxed text-[#d8d3e6]"><span className="font-display text-lg text-white">{box.title}</span><br />{box.text}</p>
          <div className="flex flex-wrap gap-2">
            <Link href={box.href} className="btn btn-primary !px-5 !py-2.5 text-sm">{box.label}</Link>
            <Link href="/ask?mode=astro" className="btn btn-ghost !px-5 !py-2.5 text-sm">Open chart chat</Link>
          </div>
        </aside>
      )}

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
        <ReportCTA dream kinds={DREAM_REPORTS[g.slug] || ["soulmate", "pastlife"]} title={g.ctaTitle} sub={g.ctaSub} />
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
        <section id="sources" className="mt-14">
          <div className="eyebrow">Sources</div>
          <h2 className="font-display mt-2 text-xl">Research behind this guide</h2>
          <ol className="mt-5 grid gap-3 sm:grid-cols-2">
            {g.sources.map((x, i) => {
              const body = (
                <>
                  <span className="font-display text-sm text-[var(--gold)]">{i + 1}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm leading-snug text-[#d8d3e6]">{x.title}</span>
                    <span className="mt-1 block text-xs leading-relaxed text-[var(--muted)]">{x.by}</span>
                  </span>
                  {x.href && <span aria-hidden="true" className="text-sm text-[var(--violet-soft)]">↗</span>}
                </>
              );
              const cls = "glass flex h-full items-start gap-3 !rounded-2xl p-4";
              return (
                <li key={x.title}>
                  {x.href ? <a href={x.href} target="_blank" rel="noopener" className={`${cls} transition-all hover:border-white/25`}>{body}</a> : <div className={cls}>{body}</div>}
                </li>
              );
            })}
          </ol>
        </section>
      )}

      <nav aria-label="Contents" className="no-print mt-12">
        <div className="eyebrow">Jump to a section</div>
        <ul className="mt-4 flex flex-wrap gap-2">
          {g.sections.map((s) => (
            <li key={s.id}><a href={`#${s.id}`} className="block rounded-2xl border border-[var(--line)] bg-white/[0.03] px-3 py-1 text-xs text-[var(--muted)] transition-colors hover:border-white/25 hover:text-white">{s.short || s.h}</a></li>
          ))}
        </ul>
      </nav>

      <p className="mt-12 text-xs leading-relaxed text-[var(--muted)]">
        AskOrb readings are for reflection and entertainment. They are not medical, legal, financial or mental health advice and cannot predict another person's choices.
      </p>

      <div className="mt-12 flex flex-wrap gap-3 text-sm">
        {g.related.map((r) => (
          <Link key={r} href={r} className="glass px-4 py-2 hover:border-white/25">{r.replace("/", "").replace("reports/", "").replace("dreams/", "").replace("guides/", "").replace(/-/g, " ") || "home"}</Link>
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
      <div className="-mx-6"><ReadMore wide slugs={CROSS[g.slug] || []} title={section === "dreams" ? "Related astrology guides" : "Related dream meanings"} /></div>
    </article>
  );
}
