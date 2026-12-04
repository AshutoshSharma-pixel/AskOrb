import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

const t = TOOLS["/north-node-return-calculator"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/north-node-return-calculator" },
  openGraph: { title: t.title, description: t.description, url: "/north-node-return-calculator", type: "website" },
};
export default function Page() { return <ToolPage path="/north-node-return-calculator" />; }
