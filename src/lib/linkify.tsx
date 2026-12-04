import Link from "next/link";
import type { ReactNode } from "react";

// Contextual internal links: the first mention of a topic on a page links to its page.
const RULES: { re: RegExp; href: string }[] = [
  { re: /dream(?:s|ing)? (?:about|of) (?:your|an|a) ex\b|dreaming about your ex/i, href: "/dreams/dream-about-your-ex" },
  { re: /dreams? (?:about|of) being chased|chase dreams?|dreaming (?:about|of) being chased/i, href: "/dreams/dream-about-being-chased" },
  { re: /teeth dreams?|dreams? (?:about|of) teeth falling out|dreaming (?:about|of) your teeth/i, href: "/dreams/dream-about-teeth-falling-out" },
  { re: /dream(?:s|ing)? (?:about|of) someone who (?:has )?died|dream(?:s|ing)? (?:about|of) a (?:dead|deceased) (?:loved one|relative)/i, href: "/dreams/dream-about-someone-who-died" },
  { re: /cheating dreams?|dream(?:s|ing)? (?:about|of) cheating/i, href: "/dreams/dream-about-cheating" },
  { re: /recurring dreams?|recurring nightmares?/i, href: "/dreams/recurring-dreams-meaning" },
  { re: /pregnancy dreams?|dream(?:s|ing)? (?:about|of) being pregnant/i, href: "/dreams/dream-about-being-pregnant" },
  { re: /dream(?:s|ing)? (?:about|of) (?:your|a|an old) crush|crush dreams?/i, href: "/dreams/dream-about-your-crush" },
  { re: /someone you haven't seen in years|dream(?:s|ing)? (?:about|of) someone from your past/i, href: "/dreams/dream-about-someone-you-havent-seen-in-years" },
  { re: /free (?:AskOrb )?dream interpreter/i, href: "/dream" },
  { re: /free (?:online )?birth chart(?: tool| calculator)?|birth chart (?:tool|calculator)|natal chart calculator/i, href: "/birth-chart" },
  { re: /big (?:3|three)\b/i, href: "/big-3" },
  { re: /rising sign|ascendant/i, href: "/rising-sign" },
  { re: /moon sign/i, href: "/moon-sign" },
  { re: /saturn return/i, href: "/guides/saturn-return-astrology" },
  { re: /north node/i, href: "/guides/north-node-astrology-soul-purpose" },
  { re: /will my ex come back/i, href: "/guides/will-my-ex-come-back-astrology" },
];

export function linkify(text: string, selfHref: string, used: Set<string>): ReactNode[] {
  const out: ReactNode[] = [];
  let rest = text;
  let key = 0;
  for (let guard = 0; guard < 3; guard++) {
    let best: { idx: number; len: number; href: string } | null = null;
    for (const r of RULES) {
      if (r.href === selfHref || used.has(r.href)) continue;
      const m = r.re.exec(rest);
      if (m && (!best || m.index < best.idx)) best = { idx: m.index, len: m[0].length, href: r.href };
    }
    if (!best) break;
    used.add(best.href);
    if (best.idx > 0) out.push(rest.slice(0, best.idx));
    out.push(
      <Link key={key++} href={best.href} className="text-[var(--gold)] underline decoration-dotted underline-offset-4 hover:text-white">
        {rest.slice(best.idx, best.idx + best.len)}
      </Link>
    );
    rest = rest.slice(best.idx + best.len);
  }
  out.push(rest);
  return out;
}
