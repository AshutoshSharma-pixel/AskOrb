import type { Metadata } from "next";
import Link from "next/link";
import { Doc, S, UL, Mail } from "@/components/Legal";

export const metadata: Metadata = { title: "Privacy Policy | AskOrb", description: "What AskOrb collects, why, who processes it, and how you can access or delete your data." };

export default function Page() {
  return (
    <Doc eyebrow="Legal" title="Privacy Policy" intro="Your dreams and birth details are personal. This page explains in plain language what we collect, why, and the choices you have.">
      <S title="What we collect">
        <UL items={[
          "Account details: your name, email address and profile picture from Google, and a unique account ID, when you sign in with Firebase Authentication.",
          "What you enter: dreams, questions, tarot topics, and birth date, time and place when you ask for chart-based features.",
          "What you save: journal entries you choose to save, and your acceptance of our Terms.",
          "Payments: Razorpay or PayPal handle payment. We receive confirmation and order details, not your card number.",
          "Technical data: basic logs, device and browser information, and cookies described below.",
        ]} />
      </S>
      <S title="How we use it">
        <UL items={[
          "To write your readings, calculate your chart and deliver reports.",
          "To keep your journal and account working, and to apply daily limits.",
          "To process payments, prevent abuse and fix problems.",
          "To reply when you contact support.",
        ]} />
        <p>We do not sell your personal data, and we do not use your dreams or birth details for advertising.</p>
      </S>
      <S title="Who processes your data">
        <p>We use trusted providers to run AskOrb. They receive only what is needed for their job.</p>
        <UL items={[
          "Google Firebase Authentication, for sign-in.",
          "AI model providers (Google Gemini and Anthropic Claude), which receive the text of your question or dream and the calculated chart facts needed to write your reading.",
          "Razorpay and PayPal, for payments.",
          "Open-Meteo, to suggest birth cities as you type.",
          "Our hosting provider, to serve the site.",
        ]} />
        <p>These providers may process data in countries other than your own.</p>
      </S>
      <S title="Cookies and local storage">
        <p>We use a small number of essential cookies to keep you signed in and to count your daily free readings. We also keep a short list of what you explored in your browser, so we can suggest relevant reports. That list stays on your device unless you ask for a Life Report. We do not use advertising cookies.</p>
      </S>
      <S title="How long we keep it">
        <p>Journal entries, reports you buy while signed in, and your account record stay until you delete them. Readings you do not save are not stored in your journal. Payment records are kept as long as the law requires.</p>
      </S>
      <S title="Your choices and rights">
        <UL items={[
          "Delete your journal and account record at any time with the button on your journal page, or ask us to.",
          "Ask for a copy of your data, or to correct it.",
          "Withdraw consent and stop using AskOrb whenever you like.",
          "If you live in the EU, UK, India or another region with data protection law, you may have extra rights, including to complain to your local regulator.",
        ]} />
        <p>Write to us at <Mail /> and we will respond within a reasonable time.</p>
      </S>
      <S title="Security">
        <p>We use encrypted connections and signed, HTTP-only session cookies, and we limit who can access data. No system is perfectly secure, so please avoid putting things in your journal that you could not bear to be seen.</p>
      </S>
      <S title="Children">
        <p>AskOrb is for adults aged 18 and over. We do not knowingly collect data from anyone younger. If you believe a child has used AskOrb, contact us and we will delete the data.</p>
      </S>
      <S title="Changes">
        <p>If we change this policy in an important way, we will update the date above and may ask you to accept it again. See also our <Link href="/terms" className="underline">Terms of Service</Link>.</p>
      </S>
    </Doc>
  );
}
