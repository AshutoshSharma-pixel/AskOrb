import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { bySlugGuide, guidesIn } from "@/lib/guides";
import GuideView from "@/components/GuideView";

export function generateStaticParams() {
  return guidesIn("guides").map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = bySlugGuide(slug, "guides");
  if (!g) return {};
  return { title: g.title, description: g.description, keywords: g.keywords, alternates: { canonical: `/guides/${g.slug}` }, openGraph: { type: "article", title: g.title, description: g.description, publishedTime: g.date, modifiedTime: g.updated } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!bySlugGuide(slug, "guides")) notFound();
  return <GuideView slug={slug} section="guides" />;
}
