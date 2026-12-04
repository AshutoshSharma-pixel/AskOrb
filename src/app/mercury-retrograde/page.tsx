import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

export const revalidate = 3600; // live sky data: rebuild hourly
const t = TOOLS["/mercury-retrograde"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/mercury-retrograde" },
  openGraph: { title: t.title, description: t.description, url: "/mercury-retrograde", type: "website" },
};
export default function Page() { return <ToolPage path="/mercury-retrograde" />; }
