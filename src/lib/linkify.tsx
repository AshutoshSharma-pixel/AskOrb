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
  { re: /dream(?:s|ing)? about someone\b(?! (?:who|you|else|from|cheating))/i, href: "/dreams/dream-about-someone" },
  { re: /snake dreams?\b|dream(?:s|ing)? (?:about|of) (?:a )?snakes?\b/i, href: "/dreams/snake-dream-meaning" },
  { re: /\b(?:11th|eleventh) house\b/i, href: "/guides/11th-house-astrology" },
  { re: /moon in scorpio|scorpio moon/i, href: "/guides/moon-in-scorpio" },
  { re: /\b(?:8th|eighth) house\b/i, href: "/guides/8th-house-astrology" },
  { re: /\b(?:2nd|second) house\b/i, href: "/guides/2nd-house-astrology" },
  { re: /\bspider dreams?\b|dreams? (?:about|of) spiders|\bspiders? in (?:a |your )?dreams?\b/i, href: "/dreams/spider-dream-meaning" },
  { re: /\bstelliums?\b/i, href: "/guides/stellium-astrology" },
  { re: /\b(?:12th|twelfth) house\b/i, href: "/guides/12th-house-astrology" },
  { re: /\b(?:10th|tenth) house\b/i, href: "/guides/10th-house-astrology" },
  { re: /\b(?:5th|fifth) house\b/i, href: "/guides/5th-house-astrology" },
  { re: /\b(?:4th|fourth) house\b/i, href: "/guides/4th-house-astrology" },
  { re: /\btornado dreams?\b|dreams? (?:about|of) (?:a )?tornado(?:es)?/i, href: "/dreams/dream-about-tornadoes" },
  { re: /\b(?:6th|sixth) house\b/i, href: "/guides/6th-house-astrology" },
  { re: /\b(?:7th|seventh) house\b/i, href: "/guides/7th-house-astrology" },
  { re: /free (?:AskOrb )?dream interpreter/i, href: "/dream" },
  { re: /dream chat/i, href: "/ask?mode=dream" },
  { re: /free (?:online )?birth chart(?: tool| calculator)?|birth chart (?:tool|calculator)|natal chart calculator/i, href: "/birth-chart" },
  { re: /big (?:3|three)\b/i, href: "/big-3" },
  { re: /rising sign|ascendant/i, href: "/rising-sign" },
  { re: /moon sign/i, href: "/moon-sign" },
  { re: /void[- ]of[- ]course/i, href: "/void-of-course-moon" },
  { re: /planetary hours?/i, href: "/planetary-hours-calculator" },
  { re: /moon phase calendar/i, href: "/moon-phase-calendar" },
  { re: /eclipse calendar/i, href: "/eclipse-calendar" },
  { re: /astrocartography|astro map/i, href: "/astrocartography-calculator" },
  { re: /secondary progressions?|progressed (?:chart|moon|sun)/i, href: "/secondary-progressions-calculator" },
  { re: /lunar returns?/i, href: "/lunar-return-calculator" },
  { re: /aspect calculator|natal aspects|aspect grid/i, href: "/aspect-calculator" },
  { re: /house calculator|house systems?/i, href: "/house-calculator" },
  { re: /draconic/i, href: "/draconic-chart-calculator" },
  { re: /composite chart/i, href: "/composite-chart-calculator" },
  { re: /part of fortune|lot of fortune/i, href: "/part-of-fortune-calculator" },
  { re: /\bvertex\b/i, href: "/vertex-calculator" },
  { re: /chart ruler/i, href: "/chart-ruler-calculator" },
  { re: /\bdecans?\b/i, href: "/decan-calculator" },
  { re: /jupiter return/i, href: "/jupiter-return-calculator" },
  { re: /chiron return/i, href: "/chiron-return-calculator" },
  { re: /(?:nodal|north node) return/i, href: "/north-node-return-calculator" },
  { re: /saturn return calculator/i, href: "/saturn-return-calculator" },
  { re: /mercury retrograde/i, href: "/mercury-retrograde" },
  { re: /transit calculator/i, href: "/transit-calculator" },
  { re: /solar returns?\b/i, href: "/solar-return-calculator" },
  { re: /synastry/i, href: "/compatibility-calculator" },
  { re: /midheaven/i, href: "/midheaven-calculator" },
  { re: /black moon lilith|\blilith\b/i, href: "/lilith-calculator" },
  { re: /\bchiron\b/i, href: "/chiron-calculator" },
  { re: /today's sky/i, href: "/todays-sky" },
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
