import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

const t = TOOLS["/draconic-chart-calculator"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/draconic-chart-calculator" },
  openGraph: { title: t.title, description: t.description, url: "/draconic-chart-calculator", type: "website" },
};
export default function Page() { return <ToolPage path="/draconic-chart-calculator" />; }
