import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

const t = TOOLS["/sun-sign-calculator"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/sun-sign-calculator" },
  openGraph: { title: t.title, description: t.description, url: "/sun-sign-calculator", type: "website" },
};
export default function Page() { return <ToolPage path="/sun-sign-calculator" />; }
