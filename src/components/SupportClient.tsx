"use client";

import { useState } from "react";
import Link from "next/link";
import { Doc, S } from "@/components/Legal";
import { SITE } from "@/lib/site";
import { useUser } from "@/lib/useUser";

const FAQ = [
  ["My payment went through but I did not get my report.", "Open the report page again from the same browser. If it still does not appear, send us the details below and we will fix it or refund you."],
  ["Can I change my birth details after ordering?", "Contact us soon after ordering. We will try to regenerate the report once at no charge."],
  ["How do I delete my data?", "Sign in, open your journal and choose Delete my account data. You can also ask us to do it."],
  ["Why can't I send more questions today?", "Free features have daily limits. They reset every 24 hours, and the page shows how long is left."],
  ["Are the readings predictions?", "No. They are for reflection and entertainment, and we never predict specific events."],
];
const TOPICS = ["Payment or refund", "Report problem", "Account or sign-in", "Delete my data", "Feedback or idea", "Something else"];

export default function SupportClient() {
  const { user } = useUser();
  const [topic, setTopic] = useState(TOPICS[0]);
  const [msg, setMsg] = useState("");
  const [email, setEmail] = useState("");

  const to = (user?.email || email).trim();
  const href = `mailto:${SITE.email}?subject=${encodeURIComponent(`[${topic}] AskOrb support`)}&body=${encodeURIComponent(`${msg}\n\n---\nAccount email: ${to || "(not given)"}`)}`;

  return (
    <Doc eyebrow="Support" title="How can we help?" updated={false} intro="We read every message and usually reply within 2 business days.">
      <section className="glass p-7">
        <div className="eyebrow">Write to us</div>
        <div className="mt-4 flex flex-wrap gap-2">
          {TOPICS.map((t) => (
            <button key={t} onClick={() => setTopic(t)} className={`rounded-full border px-4 py-1.5 text-sm ${topic === t ? "border-[var(--violet-soft)] bg-white/10 text-white" : "border-[var(--line)] text-[var(--muted)] hover:text-white"}`}>{t}</button>
          ))}
        </div>
        {!user && <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Your email" className="mt-4 w-full rounded-xl border border-[var(--line)] bg-[rgba(10,8,20,0.6)] px-4 py-3 text-white outline-none focus:border-[var(--violet-soft)]" />}
        <textarea value={msg} onChange={(e) => setMsg(e.target.value)} rows={5} placeholder="Tell us what happened. For payments, add the report name and the date." className="mt-4 w-full resize-y rounded-xl border border-[var(--line)] bg-[rgba(10,8,20,0.6)] px-4 py-3 text-white outline-none focus:border-[var(--violet-soft)]" />
        <a href={href} className={`btn btn-primary mt-4 ${msg.trim() ? "" : "pointer-events-none opacity-50"}`}>Open in my email app</a>
        <p className="mt-3 text-xs text-[#6b6680]">This opens your email app with the message ready to send to {SITE.email}. You can also write to us directly.</p>
      </section>

      <S title="Common questions">
        <div className="space-y-5">
          {FAQ.map(([q, a]) => (
            <div key={q}><div className="font-display text-lg text-white">{q}</div><p className="mt-1">{a}</p></div>
          ))}
        </div>
      </S>
      <S title="Policies">
        <p><Link href="/refund" className="underline">Refund Policy</Link> · <Link href="/privacy" className="underline">Privacy Policy</Link> · <Link href="/terms" className="underline">Terms of Service</Link></p>
      </S>
    </Doc>
  );
}
