import type { Metadata } from "next";
import Link from "next/link";
import { Doc, S, UL } from "@/components/Legal";

export const metadata: Metadata = {
  title: "About AskOrb - dreams, tarot and western astrology",
  description: "AskOrb is a calm place to reflect on your dreams, cards and birth chart. Learn how our readings work and what they are, and are not.",
};

export default function Page() {
  return (
    <Doc eyebrow="About" title="A calm place to ask the big questions." updated={false} intro="AskOrb helps you reflect on your dreams, your cards and your birth chart. We built it because most mystic sites feel noisy, vague or pushy, and we wanted something quiet, precise and honest.">
      <S title="What you can do here">
        <UL items={[
          "Describe a dream and receive a personal interpretation, then ask follow-up questions.",
          "Draw tarot cards and read them as a mirror for what is on your mind.",
          "Open your daily oracle: one card, read with today's Moon.",
          "Ask the orb about your birth chart in plain language.",
          "Order in-depth western astrology reports: marriage, past life, soulmate and compatibility.",
          "Keep your readings in a private journal.",
        ]} />
      </S>
      <S title="How the readings are made">
        <p>Astrology readings start from real astronomy. Planet positions come from the Swiss Ephemeris, the same data used by professional astrology software, and houses use the Placidus system when your birth time is known. Every planet, house and aspect is calculated first.</p>
        <p>Then an AI model writes the reading around those facts. It is instructed to use only the positions we calculated, never to invent them, and never to predict specific events, dates, health or money outcomes.</p>
      </S>
      <S title="What AskOrb is, and is not">
        <p>AskOrb is for reflection and entertainment. Tarot, dream symbolism and astrology are traditions of meaning, not science, and nothing here is medical, legal, financial or psychological advice. If you are going through something heavy, please talk to someone you trust or a qualified professional.</p>
      </S>
      <S title="Your privacy">
        <p>Your dreams and birth details are personal. We use them to write your reading and nothing else. Read the details in our <Link href="/privacy" className="underline">Privacy Policy</Link>.</p>
      </S>
      <S title="Say hello">
        <p>Questions, feedback or ideas? Visit our <Link href="/support" className="underline">support page</Link>.</p>
      </S>
    </Doc>
  );
}
