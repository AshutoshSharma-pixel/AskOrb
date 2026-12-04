import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

const t = TOOLS["/house-calculator"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/house-calculator" },
  openGraph: { title: t.title, description: t.description, url: "/house-calculator", type: "website" },
};
export default function Page() { return <ToolPage path="/house-calculator" />; }
