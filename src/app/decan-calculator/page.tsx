import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

const t = TOOLS["/decan-calculator"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/decan-calculator" },
  openGraph: { title: t.title, description: t.description, url: "/decan-calculator", type: "website" },
};
export default function Page() { return <ToolPage path="/decan-calculator" />; }
