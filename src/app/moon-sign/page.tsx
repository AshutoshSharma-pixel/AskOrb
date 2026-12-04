import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

const t = TOOLS["/moon-sign"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/moon-sign" },
  openGraph: { title: t.title, description: t.description, url: "/moon-sign", type: "website" },
};
export default function Page() { return <ToolPage path="/moon-sign" />; }
