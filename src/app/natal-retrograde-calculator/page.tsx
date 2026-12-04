import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

const t = TOOLS["/natal-retrograde-calculator"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/natal-retrograde-calculator" },
  openGraph: { title: t.title, description: t.description, url: "/natal-retrograde-calculator", type: "website" },
};
export default function Page() { return <ToolPage path="/natal-retrograde-calculator" />; }
