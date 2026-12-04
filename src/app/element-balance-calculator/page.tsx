import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

const t = TOOLS["/element-balance-calculator"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/element-balance-calculator" },
  openGraph: { title: t.title, description: t.description, url: "/element-balance-calculator", type: "website" },
};
export default function Page() { return <ToolPage path="/element-balance-calculator" />; }
