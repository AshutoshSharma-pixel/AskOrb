import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

const t = TOOLS["/juno-sign"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/juno-sign" },
  openGraph: { title: t.title, description: t.description, url: "/juno-sign", type: "website" },
};
export default function Page() { return <ToolPage path="/juno-sign" />; }
