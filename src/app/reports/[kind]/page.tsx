import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ReportFlow from "@/components/ReportFlow";
import { KINDS, REPORTS, type ReportKind } from "@/lib/reports";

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
  return <ReportFlow kind={kind as ReportKind} />;
}
