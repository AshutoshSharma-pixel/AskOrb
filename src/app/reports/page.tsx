import type { Metadata } from "next";
import ReportHub from "@/components/ReportHub";
import ReadMore from "@/components/ReadMore";

export const metadata: Metadata = {
  title: "Marriage, Past Life, Soulmate and Compatibility Reports - AskOrb",
  description: "Western astrology reports from your real birth chart: marriage, past life, soulmate and two-chart compatibility, with exact orbs.",
};

export default function Page() {
  return (
    <>
      <ReportHub />
      <ReadMore slugs={["when-will-i-get-lucky-astrology", "will-my-ex-come-back-astrology", "north-node-astrology-soul-purpose", "saturn-return-astrology"]} title="Astrology guides" />
    </>
  );
}
