import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

const t = TOOLS["/astrocartography-calculator"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/astrocartography-calculator" },
  openGraph: { title: t.title, description: t.description, url: "/astrocartography-calculator", type: "website" },
};
export default function Page() { return <ToolPage path="/astrocartography-calculator" />; }
