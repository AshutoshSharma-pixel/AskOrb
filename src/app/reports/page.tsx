import type { Metadata } from "next";
import ReportHub from "@/components/ReportHub";
import ReadMore from "@/components/ReadMore";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Marriage, Past Life, Soulmate and Compatibility Reports - AskOrb",
  description: "Western astrology reports from your real birth chart: marriage, past life, soulmate and two-chart compatibility, with exact orbs.",
};

export default function Page() {
  return (
    <>
      <ReportHub />
      <p className="mx-auto max-w-4xl px-6 pb-4 text-center text-sm text-[var(--muted)]">Already bought a report? <Link href="/my-reports" className="underline">Open My reports</Link></p>
      <ReadMore slugs={["when-will-i-get-lucky-astrology", "will-my-ex-come-back-astrology", "north-node-astrology-soul-purpose", "saturn-return-astrology"]} title="Astrology guides" />
    </>
  );
}
