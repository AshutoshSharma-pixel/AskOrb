import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

const t = TOOLS["/vesta-sign"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/vesta-sign" },
  openGraph: { title: t.title, description: t.description, url: "/vesta-sign", type: "website" },
};
export default function Page() { return <ToolPage path="/vesta-sign" />; }
