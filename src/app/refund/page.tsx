import type { Metadata } from "next";
import Link from "next/link";
import { Doc, S, UL, Mail } from "@/components/Legal";

export const metadata: Metadata = { title: "Refund Policy | AskOrb", description: "When AskOrb refunds a paid report, and how to ask for one." };

export default function Page() {
  return (
    <Doc eyebrow="Legal" title="Refund Policy" intro="Paid reports are written for you and delivered instantly, so refunds work a little differently from physical goods. We want you to feel treated fairly, so here is exactly how it works.">
      <S title="When we refund in full">
        <UL items={[
          "Your payment went through but the report did not generate or could not be opened.",
          "You were charged more than once for the same report.",
          "The report is clearly wrong because of a fault on our side, for example it was written for different birth details than you entered, and we cannot fix it for you.",
        ]} />
      </S>
      <S title="When we cannot refund">
        <UL items={[
          "The report was delivered correctly and you simply changed your mind.",
          "You disagree with the interpretation or it did not match what you hoped to hear. Readings are for reflection, and no outcome is guaranteed.",
          "You entered the wrong birth date, time or place. Contact us quickly and we will try to regenerate it once at no charge.",
        ]} />
      </S>
      <S title="How to ask">
        <p>Email <Mail /> within 7 days of your purchase. Please include the email on your AskOrb account, the report name and the date, and a short description of what went wrong. Our <Link href="/support" className="underline">support page</Link> has a quick form.</p>
      </S>
      <S title="How refunds are paid">
        <p>Approved refunds go back to your original payment method through Razorpay or PayPal. Your bank may take 5 to 10 business days to show it. We reply to requests within 2 business days.</p>
      </S>
      <S title="Your legal rights">
        <p>This policy does not affect any rights you have under consumer protection law where you live.</p>
      </S>
    </Doc>
  );
}
