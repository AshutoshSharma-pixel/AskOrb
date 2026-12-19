import type { Metadata } from "next";
import JournalClient from "@/components/JournalClient";

export const metadata: Metadata = { title: "My journal", robots: { index: false } };

export default function Page() { return <JournalClient />; }
