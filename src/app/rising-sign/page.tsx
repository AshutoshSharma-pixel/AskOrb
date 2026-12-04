import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

const t = TOOLS["/rising-sign"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/rising-sign" },
  openGraph: { title: t.title, description: t.description, url: "/rising-sign", type: "website" },
};
export default function Page() { return <ToolPage path="/rising-sign" />; }
