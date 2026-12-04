import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

const t = TOOLS["/composite-chart-calculator"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/composite-chart-calculator" },
  openGraph: { title: t.title, description: t.description, url: "/composite-chart-calculator", type: "website" },
};
export default function Page() { return <ToolPage path="/composite-chart-calculator" />; }
