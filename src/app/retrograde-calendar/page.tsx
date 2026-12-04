import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

export const revalidate = 3600; // live sky data: rebuild hourly
const t = TOOLS["/retrograde-calendar"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/retrograde-calendar" },
  openGraph: { title: t.title, description: t.description, url: "/retrograde-calendar", type: "website" },
};
export default function Page() { return <ToolPage path="/retrograde-calendar" />; }
