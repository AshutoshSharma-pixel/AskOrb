import { SITE } from "@/lib/site";
import { TOOL_PATHS, TOOL_NAMES, TOOL_BLURB } from "@/lib/chartTools";

export const dynamic = "force-static";
export function GET() {
  const body = `# AskOrb

> Western (tropical) astrology, tarot, dream interpretation and angel numbers. Free birth chart tools plus personal written reports. For entertainment and self-reflection.

## Free tools
${TOOL_PATHS.map((p) => `- [${TOOL_NAMES[p]}](${SITE.url}${p}): ${TOOL_BLURB[p]}`).join("\n")}

## Learn
- [Zodiac signs](${SITE.url}/astrology): meanings of all twelve signs
- [Guides](${SITE.url}/guides)
- [Dream meanings](${SITE.url}/dreams)
- [Angel numbers](${SITE.url}/angel-numbers)

## Method
Planet positions use the Swiss Ephemeris. Tropical zodiac, Placidus houses (Whole Sign optional).
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
