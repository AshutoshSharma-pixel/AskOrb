import Link from "next/link";
import type { ReactNode } from "react";
import BirthChartTool from "@/components/BirthChartTool";
import SynastryTool from "@/components/SynastryTool";
import SaturnReturnTool from "@/components/SaturnReturnTool";
import SolarReturnTool from "@/components/SolarReturnTool";
import TransitsTool from "@/components/TransitsTool";
import { MercuryRetroWidget, RetroCalendarWidget, SkyWidget, MoonPhasesWidget, VocWidget, EclipseWidget } from "@/components/SkyWidgets";
import SunSignTool from "@/components/SunSignTool";
import PlanetaryHoursTool from "@/components/PlanetaryHoursTool";
import LunarReturnTool from "@/components/LunarReturnTool";
import ProgressionsTool from "@/components/ProgressionsTool";
import AstroMapTool from "@/components/AstroMapTool";
import { linkify } from "@/lib/linkify";
import ReportCTA from "@/components/ReportCTA";
import SaturnReturnContent from "@/components/SaturnReturnContent";
import ChironContent from "@/components/ChironContent";
import LilithContent from "@/components/LilithContent";
import RisingSignContent from "@/components/RisingSignContent";
import MoonSignContent from "@/components/MoonSignContent";
import SunSignContent from "@/components/SunSignContent";
import SolarReturnContent from "@/components/SolarReturnContent";
import TransitContent from "@/components/TransitContent";
import LunarReturnContent from "@/components/LunarReturnContent";
import ProgressionsContent from "@/components/ProgressionsContent";
import AstroCartoContent from "@/components/AstroCartoContent";
import MidheavenContent from "@/components/MidheavenContent";
import FortuneContent from "@/components/FortuneContent";
import VertexContent from "@/components/VertexContent";
import DecanContent from "@/components/DecanContent";
import ElementBalanceContent from "@/components/ElementBalanceContent";
import NatalRetroContent from "@/components/NatalRetroContent";
import JupiterReturnContent from "@/components/JupiterReturnContent";
import ChironReturnContent from "@/components/ChironReturnContent";
import NodalReturnContent from "@/components/NodalReturnContent";
import DraconicContent from "@/components/DraconicContent";
import CompatibilityContent from "@/components/CompatibilityContent";
import CompositeContent from "@/components/CompositeContent";
import MercuryRetroContent from "@/components/MercuryRetroContent";
import RetroCalendarContent from "@/components/RetroCalendarContent";
import MoonPhaseContent from "@/components/MoonPhaseContent";
import EclipseContent from "@/components/EclipseContent";
import VocContent from "@/components/VocContent";
import TodaysSkyContent from "@/components/TodaysSkyContent";
import PlanetaryHoursContent from "@/components/PlanetaryHoursContent";
import VenusSignContent from "@/components/VenusSignContent";
import MarsSignContent from "@/components/MarsSignContent";
import MercurySignContent from "@/components/MercurySignContent";
import CeresSignContent from "@/components/CeresSignContent";
import JunoSignContent from "@/components/JunoSignContent";
import PallasSignContent from "@/components/PallasSignContent";
import VestaSignContent from "@/components/VestaSignContent";
import BirthChartContent from "@/components/BirthChartContent";
import AspectCalcContent from "@/components/AspectCalcContent";
import HouseCalcContent from "@/components/HouseCalcContent";
import ChartRulerContent from "@/components/ChartRulerContent";
import BigThreeContent from "@/components/BigThreeContent";
import NorthNodeContent from "@/components/NorthNodeContent";
import JsonLd from "@/components/JsonLd";
import { SIGNS } from "@/lib/chart";
import { ZODIAC } from "@/lib/zodiac";
import { SITE } from "@/lib/site";
import { TOOLS, TOOL_NAMES, TOOL_BLURB, METHOD_NOTE, RISE_MINUTES, TOOL_PATHS } from "@/lib/chartTools";

const EXTRA: Record<string, () => ReactNode> = { "/saturn-return-calculator": () => <SaturnReturnContent />,
  "/chiron-calculator": () => <ChironContent />,
  "/lilith-calculator": () => <LilithContent />,
  "/north-node-calculator": () => <NorthNodeContent />,
  "/rising-sign": () => <RisingSignContent />,
  "/moon-sign": () => <MoonSignContent />,
  "/sun-sign-calculator": () => <SunSignContent />,
  "/chart-ruler-calculator": () => <ChartRulerContent />,
  "/house-calculator": () => <HouseCalcContent />,
  "/aspect-calculator": () => <AspectCalcContent />,
  "/solar-return-calculator": () => <SolarReturnContent />,
  "/transit-calculator": () => <TransitContent />,
  "/lunar-return-calculator": () => <LunarReturnContent />,
  "/secondary-progressions-calculator": () => <ProgressionsContent />,
  "/astrocartography-calculator": () => <AstroCartoContent />,
  "/midheaven-calculator": () => <MidheavenContent />,
  "/part-of-fortune-calculator": () => <FortuneContent />,
  "/vertex-calculator": () => <VertexContent />,
  "/decan-calculator": () => <DecanContent />,
  "/element-balance-calculator": () => <ElementBalanceContent />,
  "/natal-retrograde-calculator": () => <NatalRetroContent />,
  "/jupiter-return-calculator": () => <JupiterReturnContent />,
  "/chiron-return-calculator": () => <ChironReturnContent />,
  "/north-node-return-calculator": () => <NodalReturnContent />,
  "/draconic-chart-calculator": () => <DraconicContent />,
  "/compatibility-calculator": () => <CompatibilityContent />,
  "/composite-chart-calculator": () => <CompositeContent />,
  "/mercury-retrograde": () => <MercuryRetroContent />,
  "/retrograde-calendar": () => <RetroCalendarContent />,
  "/moon-phase-calendar": () => <MoonPhaseContent />,
  "/eclipse-calendar": () => <EclipseContent />,
  "/void-of-course-moon": () => <VocContent />,
  "/todays-sky": () => <TodaysSkyContent />,
  "/planetary-hours-calculator": () => <PlanetaryHoursContent />,
  "/venus-sign": () => <VenusSignContent />,
  "/mars-sign": () => <MarsSignContent />,
  "/mercury-sign": () => <MercurySignContent />,
  "/ceres-sign": () => <CeresSignContent />,
  "/juno-sign": () => <JunoSignContent />,
  "/pallas-sign": () => <PallasSignContent />,
  "/vesta-sign": () => <VestaSignContent />,
  "/birth-chart": () => <BirthChartContent />,
  "/big-3": () => <BigThreeContent /> };

// Every calculator, grouped, linked from every calculator page so each one gets internal links from the whole set.
const GROUPS: [string, string[]][] = [
  ["Birth chart and signs", ["/birth-chart", "/big-3", "/sun-sign-calculator", "/moon-sign", "/rising-sign", "/mercury-sign", "/venus-sign", "/mars-sign", "/decan-calculator", "/element-balance-calculator", "/natal-retrograde-calculator", "/aspect-calculator", "/house-calculator", "/chart-ruler-calculator"]],
  ["Points and asteroids", ["/midheaven-calculator", "/north-node-calculator", "/lilith-calculator", "/chiron-calculator", "/vertex-calculator", "/part-of-fortune-calculator", "/ceres-sign", "/pallas-sign", "/juno-sign", "/vesta-sign", "/draconic-chart-calculator"]],
  ["Timing and returns", ["/transit-calculator", "/secondary-progressions-calculator", "/solar-return-calculator", "/lunar-return-calculator", "/saturn-return-calculator", "/jupiter-return-calculator", "/chiron-return-calculator", "/north-node-return-calculator"]],
  ["Sky calendars", ["/todays-sky", "/mercury-retrograde", "/retrograde-calendar", "/moon-phase-calendar", "/eclipse-calendar", "/void-of-course-moon", "/planetary-hours-calculator"]],
  ["Relationships and places", ["/compatibility-calculator", "/composite-chart-calculator", "/astrocartography-calculator"]],
];

export default function ToolPage({ path }: { path: string }) {
  const t = TOOLS[path];
  const url = `${SITE.url}${path}`;
  const used = new Set<string>();
  const ld = [
    { "@context": "https://schema.org", "@type": "WebApplication", name: t.h1, url, description: t.description, applicationCategory: "LifestyleApplication", operatingSystem: "Any", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@type": "Organization", name: SITE.name, url: SITE.url } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [{ q: t.short.q, a: t.short.a }, ...t.faq.map((f) => ({ q: f.q, a: f.a }))].map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Astrology", item: `${SITE.url}/astrology` },
      { "@type": "ListItem", position: 3, name: TOOL_NAMES[path], item: url } ] },
  ];
  return (
    <div className="mx-auto max-w-4xl px-6 pt-36 pb-10">
      <JsonLd data={ld} />
      <nav aria-label="Breadcrumb" className="no-print text-sm text-[var(--muted)]">
        <Link href="/" className="hover:text-white">Home</Link> / <Link href="/astrology" className="hover:text-white">Astrology</Link> / <span>{TOOL_NAMES[path]}</span>
      </nav>
      <div className="eyebrow mt-6">{t.eyebrow}</div>
      <h1 className="font-display mt-3 text-4xl sm:text-5xl">{t.h1}</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-[var(--muted)]">{t.lead}</p>

      <div className="mt-8">
        {t.widget === "synastry" ? <SynastryTool /> : t.widget === "saturn" ? <SaturnReturnTool /> : t.widget === "solar" ? <SolarReturnTool /> : t.widget === "transits" ? <TransitsTool />
          : t.widget === "sunsign" ? <SunSignTool /> : t.widget === "hours" ? <PlanetaryHoursTool /> : t.widget === "moonphases" ? <MoonPhasesWidget /> : t.widget === "voc" ? <VocWidget /> : t.widget === "eclipses" ? <EclipseWidget />
          : t.widget === "lunar" ? <LunarReturnTool /> : t.widget === "progress" ? <ProgressionsTool /> : t.widget === "astromap" ? <AstroMapTool />
          : t.widget === "return-jupiter" ? <SaturnReturnTool planet="Jupiter" /> : t.widget === "return-chiron" ? <SaturnReturnTool planet="Chiron" /> : t.widget === "return-node" ? <SaturnReturnTool planet="North Node" />
          : t.widget === "retro-mercury" ? <MercuryRetroWidget /> : t.widget === "retro-all" ? <RetroCalendarWidget /> : t.widget === "sky" ? <SkyWidget />
          : t.mode !== "none" ? <BirthChartTool mode={t.mode} focus={t.focus} /> : null}
      </div>

      <ReportCTA kinds={["soulmate", "marriage", "pastlife"]} title="Turn your chart into a full reading" />

      <section className="glass mt-14 p-6" aria-label="Short answer">
        <h2 className="font-display text-2xl">{t.short.q}</h2>
        <p className="mt-2 leading-relaxed">{t.short.a}</p>
      </section>

      {t.sections.map((s) => (
        <section key={s.h} className="mt-12">
          <h2 className="font-display text-2xl sm:text-3xl">{s.h}</h2>
          {s.p.map((p, i) => <p key={i} className="mt-3 leading-[1.8] text-[#d8d3e6]">{linkify(p, path, used)}</p>)}
        </section>
      ))}

      {EXTRA[path]?.()}

      {t.riseTable && (
        <section className="mt-12" aria-label="How long each sign rises">
          <h2 className="font-display text-2xl sm:text-3xl">How long does each rising sign last?</h2>
          <p className="mt-3 leading-[1.8] text-[#d8d3e6]">Not equally. Signs near the equinox points rise quickly at high latitudes and slowly near the equator, and the pattern flips in the southern hemisphere. These average durations, in minutes, come from our own Ascendant calculation for four cities.</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[520px] text-sm">
              <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Sign</th>{Object.keys(RISE_MINUTES).map((c) => <th key={c} className="pr-3 font-normal">{c}</th>)}</tr></thead>
              <tbody>{SIGNS.map((sg, i) => <tr key={sg} className="border-t border-white/10"><td className="py-1.5 pr-3">{sg}</td>{Object.values(RISE_MINUTES).map((v, j) => <td key={j} className="pr-3">{Math.floor(v[i] / 60)} h {String(v[i] % 60).padStart(2, "0")} min</td>)}</tr>)}</tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-[var(--muted)]">In London, Aries and Pisces rise in under an hour, while Leo to Scorpio take about two hours and fifty minutes each. Because durations are this uneven, a few minutes of error in your birth time can change your Rising sign.</p>
        </section>
      )}

      <section className="mt-12" aria-label="Free versus paid">
        <h2 className="font-display text-2xl sm:text-3xl">Free chart or paid report?</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="glass p-5"><div className="eyebrow">Free, here</div><p className="mt-2 text-sm leading-relaxed">Your placements, houses, aspects and a short reading of each, instantly and without an account.</p></div>
          <div className="glass p-5"><div className="eyebrow">Reports</div><p className="mt-2 text-sm leading-relaxed">A long, personal written reading that connects your placements into one story, such as <Link className="underline underline-offset-4" href="/reports/soulmate">your soulmate</Link>, <Link className="underline underline-offset-4" href="/reports/marriage">marriage</Link> or <Link className="underline underline-offset-4" href="/reports/pastlife">past life</Link>.</p></div>
        </div>
      </section>

      <section className="mt-12" aria-label="Frequently asked questions">
        <h2 className="font-display text-2xl sm:text-3xl">Frequently asked questions</h2>
        <div className="mt-4 space-y-3">
          {t.faq.map((f) => (
            <details key={f.q} className="glass p-5"><summary className="cursor-pointer font-medium">{f.q}</summary><p className="mt-3 text-sm leading-relaxed text-[#d8d3e6]">{f.a}</p></details>
          ))}
        </div>
      </section>

      <section className="mt-12" aria-label="More free tools">
        <h2 className="font-display text-2xl sm:text-3xl">More free astrology tools</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {t.related.map((r) => (
            <Link key={r} href={r} className="glass block p-5 transition hover:border-white/25"><div className="font-display text-lg">{TOOL_NAMES[r]}</div><p className="mt-1 text-sm text-[var(--muted)]">{TOOL_BLURB[r]}</p></Link>
          ))}
        </div>
        <h3 className="font-display mt-8 text-xl">All Western astrology calculators</h3>
        <div className="mt-3 grid gap-5 text-sm sm:grid-cols-2">
          {GROUPS.map(([g, paths]) => (
            <div key={g}>
              <div className="text-xs uppercase tracking-wider text-[var(--muted)]">{g}</div>
              <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
                {paths.filter((q) => q !== path && TOOL_PATHS.includes(q)).map((q) => <li key={q}><Link href={q} className="underline-offset-4 hover:underline">{TOOL_NAMES[q]}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
        <h3 className="font-display mt-8 text-xl">Learn the twelve signs</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {ZODIAC.map((z) => <li key={z.slug}><Link href={`/astrology/${z.slug}`} className="inline-block rounded-full border border-[var(--line)] bg-white/5 px-3.5 py-1 text-sm hover:border-white/30"><span aria-hidden>{z.glyph}</span> {z.name}</Link></li>)}
        </ul>
        <p className="mt-4 text-sm"><Link className="underline underline-offset-4" href="/guides">Astrology guides</Link> · <Link className="underline underline-offset-4" href="/ask?mode=astro">Ask the orb</Link> · <Link className="underline underline-offset-4" href="/astrology">All astrology</Link></p>
      </section>

      <section className="mt-12 text-xs leading-relaxed text-[var(--muted)]" aria-label="How this is calculated">
        <h2 className="font-display text-lg text-[var(--text)]">How this is calculated</h2>
        <p className="mt-2">{METHOD_NOTE}</p>
        <p className="mt-2">Last updated {SITE.updated}.</p>
      </section>
    </div>
  );
}
