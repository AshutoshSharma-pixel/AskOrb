import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

const t = TOOLS["/jupiter-return-calculator"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/jupiter-return-calculator" },
  openGraph: { title: t.title, description: t.description, url: "/jupiter-return-calculator", type: "website" },
};
export default function Page() { return <ToolPage path="/jupiter-return-calculator" />; }
