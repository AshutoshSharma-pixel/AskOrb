import type { Metadata } from "next";
import ReportHub from "@/components/ReportHub";

export const metadata: Metadata = {
  title: "Marriage, Past Life, Soulmate and Compatibility Reports - AskOrb",
  description: "Western astrology reports from your real birth chart: marriage, past life, soulmate and two-chart compatibility, with exact orbs.",
};

export default function Page() {
  return <ReportHub />;
}
