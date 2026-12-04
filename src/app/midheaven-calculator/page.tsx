import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

const t = TOOLS["/midheaven-calculator"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/midheaven-calculator" },
  openGraph: { title: t.title, description: t.description, url: "/midheaven-calculator", type: "website" },
};
export default function Page() { return <ToolPage path="/midheaven-calculator" />; }
