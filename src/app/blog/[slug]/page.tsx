import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { POSTS, bySlugPost } from "@/lib/blog";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/lib/site";
import ReportCTA from "@/components/ReportCTA";
import type { ReportKind } from "@/lib/reports";
import { linkify } from "@/lib/linkify";
import DreamLinks from "@/components/DreamLinks";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = bySlugPost(slug);
  if (!p) return {};
  return { title: p.title, description: p.description, alternates: { canonical: `/blog/${p.slug}` }, openGraph: { type: "article", title: p.title, description: p.description, publishedTime: p.date } };
}

const POST_CTA: Record<string, { kinds: ReportKind[]; title: string; sub: string }> = {
  Astrology: { kinds: ["soulmate", "marriage", "pastlife"], title: "Turn your Big 3 into a full reading", sub: "Your Sun, Moon and Rising are the start. A report reads your whole chart as one story." },
  Dreams: { kinds: ["pastlife", "soulmate"], title: "Dreams often echo the deeper chart", sub: "See what your birth chart says about the themes that keep returning." },
  Tarot: { kinds: ["soulmate", "marriage"], title: "Cards show the moment. Your chart shows the pattern.", sub: "Go from a single draw to a full reading of your love life." },
  "Angel numbers": { kinds: ["soulmate", "pastlife"], title: "Repeating numbers, deeper meaning", sub: "Read what your chart says about the path these signs point to." },
};

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = bySlugPost(slug);
  if (!p) notFound();
  const others = POSTS.filter((x) => x.slug !== p.slug).slice(0, 2);

  const used = new Set<string>();
  return (
    <>
    <article className="mx-auto max-w-2xl px-6 pt-36 pb-10">
      <JsonLd data={[
        { "@context": "https://schema.org", "@type": "Article", headline: p.title, description: p.description, datePublished: p.date, dateModified: p.date, mainEntityOfPage: `${SITE.url}/blog/${p.slug}`, author: { "@type": "Organization", name: "AskOrb" }, publisher: { "@type": "Organization", name: "AskOrb" } },
        { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE.url }, { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE.url}/blog` }, { "@type": "ListItem", position: 3, name: p.title, item: `${SITE.url}/blog/${p.slug}` }] },
      ]} />
      <Link href="/blog" className="text-sm text-[var(--muted)] hover:text-white">← All articles</Link>
      <div className="eyebrow mt-10">{p.tag} · {p.read}</div>
      <h1 className="font-display mt-4 text-4xl sm:text-5xl leading-tight">{p.title}</h1>
      <p className="mt-5 text-lg text-[var(--muted)] leading-relaxed">{p.description}</p>
      <div className="mt-12 space-y-5">
        {p.body.map((b, i) =>
          b.startsWith("## ") ? (
            <h2 key={i} className="font-display pt-6 text-2xl text-[var(--gold)]">{b.slice(3)}</h2>
          ) : (
            <p key={i} className="text-[17px] leading-[1.9] text-[#d8d3e6]">{linkify(b, `/blog/${p.slug}`, used)}</p>
          )
        )}
      </div>
      {p.tag === "Astrology" ? (
        <div className="glass mt-14 p-8 text-center">
          <p className="font-display text-2xl">See your own chart</p>
          <p className="mt-2 text-sm text-[var(--muted)]">Free, no sign-up. Calculated with the Swiss Ephemeris.</p>
          <Link href="/birth-chart" className="btn btn-primary mt-6">Calculate my birth chart</Link>
          <p className="mt-4 text-sm text-[var(--muted)]"><Link className="underline underline-offset-4" href="/big-3">Big 3 calculator</Link> · <Link className="underline underline-offset-4" href="/rising-sign">Rising sign</Link> · <Link className="underline underline-offset-4" href="/moon-sign">Moon sign</Link> · <Link className="underline underline-offset-4" href="/astrology">All signs</Link></p>
        </div>
      ) : (
        <div className="glass mt-14 p-8 text-center">
          <p className="font-display text-2xl">Curious what your own dream means?</p>
          <Link href="/dream" className="btn btn-primary mt-6">Interpret my dream</Link>
          <p className="mt-4 text-sm text-[var(--muted)]">Or try your free <Link className="underline underline-offset-4" href="/birth-chart">birth chart</Link> or <Link className="underline underline-offset-4" href="/tarot">tarot reading</Link>.</p>
        </div>
      )}
      {POST_CTA[p.tag] && <ReportCTA kinds={POST_CTA[p.tag].kinds} title={POST_CTA[p.tag].title} sub={POST_CTA[p.tag].sub} />}
      <div className="mt-14 grid gap-4 sm:grid-cols-2">
        {others.map((o) => (
          <Link key={o.slug} href={`/blog/${o.slug}`} className="glass p-6 transition-all hover:border-white/20">
            <div className="eyebrow">{o.tag}</div>
            <div className="font-display mt-3 text-lg leading-snug">{o.title}</div>
          </Link>
        ))}
      </div>
    </article>
      {p.tag === "Dreams" && <DreamLinks />}
    </>
  );
}
