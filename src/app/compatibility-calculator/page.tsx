import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

const t = TOOLS["/compatibility-calculator"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/compatibility-calculator" },
  openGraph: { title: t.title, description: t.description, url: "/compatibility-calculator", type: "website" },
};
export default function Page() { return <ToolPage path="/compatibility-calculator" />; }
