import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

const t = TOOLS["/part-of-fortune-calculator"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/part-of-fortune-calculator" },
  openGraph: { title: t.title, description: t.description, url: "/part-of-fortune-calculator", type: "website" },
};
export default function Page() { return <ToolPage path="/part-of-fortune-calculator" />; }
