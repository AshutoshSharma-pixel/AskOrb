import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

export const revalidate = 3600; // live sky data: rebuild hourly
const t = TOOLS["/todays-sky"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/todays-sky" },
  openGraph: { title: t.title, description: t.description, url: "/todays-sky", type: "website" },
};
export default function Page() { return <ToolPage path="/todays-sky" />; }
