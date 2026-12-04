import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

const t = TOOLS["/birth-chart"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/birth-chart" },
  openGraph: { title: t.title, description: t.description, url: "/birth-chart", type: "website" },
};
export default function Page() { return <ToolPage path="/birth-chart" />; }
