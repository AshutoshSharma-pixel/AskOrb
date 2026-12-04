import type { Metadata } from "next";
import ToolPage from "@/components/ToolPage";
import { TOOLS } from "@/lib/chartTools";

const t = TOOLS["/ceres-sign"];
export const metadata: Metadata = {
  title: { absolute: t.title },
  description: t.description,
  alternates: { canonical: "/ceres-sign" },
  openGraph: { title: t.title, description: t.description, url: "/ceres-sign", type: "website" },
};
export default function Page() { return <ToolPage path="/ceres-sign" />; }
