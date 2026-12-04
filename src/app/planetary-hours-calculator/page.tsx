import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

const t = TOOLS["/planetary-hours-calculator"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/planetary-hours-calculator" },
  openGraph: { title: t.title, description: t.description, url: "/planetary-hours-calculator", type: "website" },
};
export default function Page() { return <ToolPage path="/planetary-hours-calculator" />; }
