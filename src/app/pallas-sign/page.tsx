import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

const t = TOOLS["/pallas-sign"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/pallas-sign" },
  openGraph: { title: t.title, description: t.description, url: "/pallas-sign", type: "website" },
};
export default function Page() { return <ToolPage path="/pallas-sign" />; }
