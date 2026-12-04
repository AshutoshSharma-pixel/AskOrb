import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

const t = TOOLS["/big-3"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/big-3" },
  openGraph: { title: t.title, description: t.description, url: "/big-3", type: "website" },
};
export default function Page() { return <ToolPage path="/big-3" />; }
