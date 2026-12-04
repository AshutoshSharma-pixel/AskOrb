import type { Metadata } from "next";
import OracleClient from "@/components/OracleClient";

export const metadata: Metadata = {
  title: "Daily Oracle - your card, the Moon and a question for tonight | AskOrb",
  description: "Draw your personal card of the day, read it with today's Moon, and keep a private journal of your reflections. Free, new every day.",
};

export default function Page() { return <OracleClient />; }
