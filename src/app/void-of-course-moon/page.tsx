import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

export const revalidate = 3600; // live sky data: rebuild hourly
const t = TOOLS["/void-of-course-moon"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/void-of-course-moon" },
  openGraph: { title: t.title, description: t.description, url: "/void-of-course-moon", type: "website" },
};
export default function Page() { return <ToolPage path="/void-of-course-moon" />; }
