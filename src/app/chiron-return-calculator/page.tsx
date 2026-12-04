import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

const t = TOOLS["/chiron-return-calculator"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/chiron-return-calculator" },
  openGraph: { title: t.title, description: t.description, url: "/chiron-return-calculator", type: "website" },
};
export default function Page() { return <ToolPage path="/chiron-return-calculator" />; }
