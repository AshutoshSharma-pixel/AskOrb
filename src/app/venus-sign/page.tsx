import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

const t = TOOLS["/venus-sign"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/venus-sign" },
  openGraph: { title: t.title, description: t.description, url: "/venus-sign", type: "website" },
};
export default function Page() { return <ToolPage path="/venus-sign" />; }
