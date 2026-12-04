import type { Metadata } from "next";
import SupportClient from "@/components/SupportClient";

export const metadata: Metadata = { title: "Support | AskOrb", description: "Get help with payments, reports, your account or your data. We reply within 2 business days." };

export default function Page() { return <SupportClient />; }
