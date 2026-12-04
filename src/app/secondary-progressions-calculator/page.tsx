import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

const t = TOOLS["/secondary-progressions-calculator"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/secondary-progressions-calculator" },
  openGraph: { title: t.title, description: t.description, url: "/secondary-progressions-calculator", type: "website" },
};
export default function Page() { return <ToolPage path="/secondary-progressions-calculator" />; }
