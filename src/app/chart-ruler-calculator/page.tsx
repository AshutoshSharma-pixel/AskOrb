import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

const t = TOOLS["/chart-ruler-calculator"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/chart-ruler-calculator" },
  openGraph: { title: t.title, description: t.description, url: "/chart-ruler-calculator", type: "website" },
};
export default function Page() { return <ToolPage path="/chart-ruler-calculator" />; }
