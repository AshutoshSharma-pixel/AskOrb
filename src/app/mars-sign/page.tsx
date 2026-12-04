import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

const t = TOOLS["/mars-sign"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/mars-sign" },
  openGraph: { title: t.title, description: t.description, url: "/mars-sign", type: "website" },
};
export default function Page() { return <ToolPage path="/mars-sign" />; }
