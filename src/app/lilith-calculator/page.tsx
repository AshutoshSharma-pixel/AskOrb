import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

const t = TOOLS["/lilith-calculator"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/lilith-calculator" },
  openGraph: { title: t.title, description: t.description, url: "/lilith-calculator", type: "website" },
};
export default function Page() { return <ToolPage path="/lilith-calculator" />; }
