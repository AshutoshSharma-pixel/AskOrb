import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

const t = TOOLS["/chiron-calculator"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/chiron-calculator" },
  openGraph: { title: t.title, description: t.description, url: "/chiron-calculator", type: "website" },
};
export default function Page() { return <ToolPage path="/chiron-calculator" />; }
