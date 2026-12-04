import type { Metadata } from "next";
import Link from "next/link";
import { Doc, S, UL, Mail } from "@/components/Legal";

export const metadata: Metadata = { title: "Terms of Service | AskOrb", description: "The rules for using AskOrb, including eligibility, payments, acceptable use and our entertainment disclaimer." };

export default function Page() {
  return (
    <Doc eyebrow="Legal" title="Terms of Service" intro="These terms are an agreement between you and AskOrb. By creating an account or using the site you accept them. If you do not agree, please do not use AskOrb.">
      <S title="1. Who can use AskOrb">
        <p>You must be at least 18 years old. By using AskOrb you confirm that you are, and that you can form a binding agreement where you live.</p>
      </S>
      <S title="2. Entertainment and reflection only">
        <p>Dream interpretations, tarot readings, astrology readings, oracle cards and reports are for reflection and entertainment. They are not predictions, and they are not medical, psychological, legal, financial or other professional advice. Do not make important decisions based only on a reading. If you are in distress or in danger, contact local emergency services or a qualified professional.</p>
      </S>
      <S title="3. AI-generated content">
        <p>Readings are written with the help of AI models and calculated astrology data. They can contain mistakes and may be similar to what others receive. We do not guarantee accuracy, completeness or that a reading will suit your situation.</p>
      </S>
      <S title="4. Your account">
        <p>You sign in with Google through Firebase Authentication. You are responsible for activity on your account. Tell us at <Mail /> if you think someone else has access to it. You can delete your account data at any time from your journal page or by contacting us.</p>
      </S>
      <S title="5. Paid reports and payments">
        <p>Some features, such as full reports, are paid. The price is shown before you pay, in your local currency where available. Payments are processed by Razorpay (India) or PayPal (elsewhere). We do not see or store your card details. Reports are digital products delivered on screen, and refunds are covered in our <Link href="/refund" className="underline">Refund Policy</Link>.</p>
      </S>
      <S title="6. Free usage limits">
        <p>Free features have daily limits that reset every day. We may change the limits, or the free and paid features, at any time.</p>
      </S>
      <S title="7. Acceptable use">
        <UL items={[
          "Do not use AskOrb to break the law or to harm, harass or deceive anyone.",
          "Do not try to disrupt, scrape, overload or reverse-engineer the service, or bypass usage limits or payment.",
          "Do not enter other people's private information without their permission.",
          "Do not resell or republish reports commercially without our written permission.",
        ]} />
      </S>
      <S title="8. Your content">
        <p>You own the dreams, questions and details you enter. You give us permission to process them to provide your readings and to store them in your journal if you save them. We do not use your content to advertise to you or sell it to anyone.</p>
      </S>
      <S title="9. Our content">
        <p>The AskOrb name, design, text, images and software belong to us or our licensors. You may use your own reports for personal use, including saving or printing them.</p>
      </S>
      <S title="10. Availability and changes">
        <p>We try to keep AskOrb available, but we do not promise it will always work or be error-free. We may update, pause or end any feature. We may update these terms, and if the change is important we will ask you to accept the new version.</p>
      </S>
      <S title="11. Limits of liability">
        <p>To the fullest extent the law allows, AskOrb is provided "as is", and we are not liable for indirect or consequential loss, or for decisions you make based on a reading. Our total liability for any claim is limited to the amount you paid us in the three months before the claim. Nothing here limits rights you have under consumer law that cannot be waived.</p>
      </S>
      <S title="12. Ending your account">
        <p>You can stop using AskOrb and delete your data at any time. We may suspend or close accounts that break these terms.</p>
      </S>
      <S title="13. Governing law">
        <p>These terms are governed by the laws of India, and the courts of India have jurisdiction, unless your local consumer law gives you the right to bring a claim where you live.</p>
      </S>
      <S title="14. Contact">
        <p>Questions about these terms: <Mail />. See also our <Link href="/privacy" className="underline">Privacy Policy</Link>.</p>
      </S>
    </Doc>
  );
}
