import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

const t = TOOLS["/vertex-calculator"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/vertex-calculator" },
  openGraph: { title: t.title, description: t.description, url: "/vertex-calculator", type: "website" },
};
export default function Page() { return <ToolPage path="/vertex-calculator" />; }
