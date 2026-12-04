import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ReportFlow from "@/components/ReportFlow";
import ReadMore from "@/components/ReadMore";
import { KINDS, REPORTS, type ReportKind } from "@/lib/reports";

const READ: Record<ReportKind, string[]> = {
  marriage: ["when-will-i-get-lucky-astrology", "saturn-return-astrology", "dream-about-cheating"],
  compat: ["will-my-ex-come-back-astrology", "dream-about-cheating", "dream-about-your-crush"],
  soulmate: ["north-node-astrology-soul-purpose", "dream-about-your-crush", "dream-about-someone-you-havent-seen-in-years"],
  pastlife: ["north-node-astrology-soul-purpose", "recurring-dreams-meaning", "dream-about-someone-who-died"],
};

export function generateStaticParams() {
  return KINDS.map((kind) => ({ kind }));
}

export async function generateMetadata({ params }: { params: Promise<{ kind: string }> }): Promise<Metadata> {
  const { kind } = await params;
  const def = REPORTS[kind as ReportKind];
  if (!def) return {};
  return { title: `${def.name} - AskOrb`, description: def.seo };
}

export default async function Page({ params }: { params: Promise<{ kind: string }> }) {
  const { kind } = await params;
  if (!KINDS.includes(kind as ReportKind)) notFound();
  return (
    <>
      <ReportFlow kind={kind as ReportKind} />
      <ReadMore slugs={READ[kind as ReportKind]} title="Read while you wait" />
    </>
  );
}
