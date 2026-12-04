import type { Metadata } from "next";
import JournalClient from "@/components/JournalClient";

export const metadata: Metadata = { title: "My journal | AskOrb", robots: { index: false } };

export default function Page() { return <JournalClient />; }
