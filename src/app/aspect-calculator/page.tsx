import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

const t = TOOLS["/aspect-calculator"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/aspect-calculator" },
  openGraph: { title: t.title, description: t.description, url: "/aspect-calculator", type: "website" },
};
export default function Page() { return <ToolPage path="/aspect-calculator" />; }
