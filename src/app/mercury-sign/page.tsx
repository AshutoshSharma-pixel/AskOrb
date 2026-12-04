import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

const t = TOOLS["/mercury-sign"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/mercury-sign" },
  openGraph: { title: t.title, description: t.description, url: "/mercury-sign", type: "website" },
};
export default function Page() { return <ToolPage path="/mercury-sign" />; }
