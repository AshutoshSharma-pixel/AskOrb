import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

const t = TOOLS["/transit-calculator"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/transit-calculator" },
  openGraph: { title: t.title, description: t.description, url: "/transit-calculator", type: "website" },
};
export default function Page() { return <ToolPage path="/transit-calculator" />; }
