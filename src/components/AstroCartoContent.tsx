import Link from "next/link";
import { AC } from "@/lib/astroCartoData";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const A = "underline underline-offset-4";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const pct = (v: number) => v.toFixed(1) + "%";
const KM_MIN = (lat: number) => 0.25068 * 111.32 * Math.cos((lat * Math.PI) / 180);
const CITIES = AC.cities as unknown as Record<string, { avg300: number; avg500: number; avg700: number; any300: number; none700: number }>;
const BEN = AC.benefic as unknown as Record<string, { vj300: number; vj500: number; sm300: number; venus500: number }>;
const DMAX = AC.dmax as unknown as Record<string, number>;

const ANGLES: [string, string, string][] = [
  ["Ascendant (ASC)", "Where the planet was rising on the eastern horizon", "Identity, body, first impressions and how you come across"],
  ["Descendant (DSC)", "Where the planet was setting on the western horizon", "Partners, close relationships, clients and the people you attract"],
  ["Midheaven (MC)", "Where the planet was at its highest point overhead", "Career, reputation, ambition and public life"],
  ["Imum Coeli (IC)", "Where the planet was directly underfoot", "Home, family, roots, property and private life"],
];
const BODIES: [string, string, string][] = [
  ["Sun", "Vitality, confidence, being seen", "Supportive"],
  ["Moon", "Belonging, comfort, moods, family", "Supportive"],
  ["Mercury", "Talking, learning, writing, trade", "Supportive"],
  ["Venus", "Love, beauty, pleasure, money", "Supportive"],
  ["Mars", "Drive, courage, competition, friction", "Challenging"],
  ["Jupiter", "Luck, growth, generosity, teaching", "Supportive"],
  ["Saturn", "Duty, structure, hard work, pressure", "Challenging"],
  ["Uranus", "Change, freedom, surprises", "Mixed"],
  ["Neptune", "Dreams, spirituality, art, confusion", "Mixed"],
  ["Pluto", "Intensity, power, transformation", "Challenging"],
  ["North Node", "Direction, growth, sense of purpose", "Supportive"],
  ["Chiron", "Old wounds, healing, helping others", "Mixed"],
];
const LATS = [0, 20, 30, 40, 50, 60];

export default function AstroCartoContent() {
  const cov = AC.cov as unknown as Record<string, number>;
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "What it is"], ["key-facts", "Key facts"], ["lines", "How lines are drawn"], ["angles", "The four angles"], ["planets", "Planet lines"], ["orb", "How close is close"],
          ["cities", "Lines near big cities"], ["love", "Venus and Jupiter odds"], ["birth-time", "Birth time"], ["poles", "High latitudes"], ["crossings", "Crossings and parans"],
          ["vs", "vs relocation chart"], ["read", "How to read your map"], ["history", "History and limits"], ["method", "Method"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>What a Western astrocartography calculator shows</h2>
        <p className={P}>
          Astrocartography, also called an astro map or astrology map, takes the moment you were born and asks a simple question for every place on Earth: which planets were rising, setting, overhead or underfoot there at that instant? Each answer becomes a line on a world map. This calculator draws 48 lines, four for each of the Sun, Moon, Mercury, Venus, Mars, Jupiter, Saturn, Uranus, Neptune, Pluto, the North Node and Chiron, then lists every city in its set within 700 km of a line and ranks places for love, career, home, growth and challenge.
        </p>
        <p className={P}>
          Positions come from the Swiss Ephemeris in the Western tropical tradition, and the lines are worked out from each planet&apos;s right ascension and declination, the same sky coordinates astronomers use. Most astrocartography pages stop at definitions. We also ran {AC.N.toLocaleString("en-US")} random birth charts through the same geometry to answer the questions people actually ask: how many lines a typical city sits under, how likely a Venus or Jupiter line near London or New York is, and how far a wrong birth time moves everything.
        </p>
      </section>

      <section id="key-facts">
        <h2 className={H2}>Key facts from {AC.N.toLocaleString("en-US")} charts</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]">
          <li>With a 700 km orb, {pct(cov["700"])} of the globe between 60°S and 60°N sits near at least one line. At 300 km it is still {pct(cov["300"])}. Almost everywhere is near something, so the orb you choose changes the reading more than people expect.</li>
          <li>A typical London chart has {CITIES.London.avg300.toFixed(1)} lines within 300 km of the city and {CITIES.London.avg700.toFixed(1)} within 700 km. For New York the figures are {CITIES["New York"].avg300.toFixed(1)} and {CITIES["New York"].avg700.toFixed(1)}.</li>
          <li>The chance of a Venus or Jupiter line within 500 km of London is {pct(BEN.London.vj500)}; for Los Angeles it is {pct(BEN["Los Angeles"].vj500)}.</li>
          <li>Every minute of birth-time error shifts all your lines about {KM_MIN(0).toFixed(1)} km at the equator and {KM_MIN(50).toFixed(1)} km at 50° north, the latitude of London.</li>
          <li>Rising and setting lines stop where a planet never rises or sets. With the Moon&apos;s declination reaching {DMAX.Moon.toFixed(1)}° in our sample, its lines can end near {(90 - DMAX.Moon).toFixed(1)}° latitude.</li>
          <li>Within 60° of the equator, rising and setting lines cross Midheaven and IC lines about {Math.round(AC.crossPerChart)} times in an average chart.</li>
        </ul>
      </section>

      <section id="lines">
        <h2 className={H2}>How the lines are drawn</h2>
        <p className={P}>
          Every planet has a position on the sky&apos;s grid: right ascension, measured along the celestial equator, and declination, its distance north or south of it. At your birth moment, the Earth&apos;s rotation put one meridian directly under each planet. Along that meridian the planet sat on the Midheaven, so the MC line is a straight north to south line on a flat map. The IC line is the meridian exactly opposite, 180° away.
        </p>
        <p className={P}>
          The Ascendant and Descendant lines curve. Whether a planet is on the horizon depends on latitude: a planet north of the celestial equator rises earlier in the northern hemisphere and later in the southern. The rising longitude at each latitude follows a standard formula using the tangent of the latitude and the tangent of the planet&apos;s declination, so the ASC and DSC lines bend away from the MC line as they move toward the poles. Near the equator all four lines of one planet sit roughly 90° apart. Far north or south they can swing close together, which is why maps of Scandinavia or Patagonia often look crowded.
        </p>
        <p className={P}>
          A planet close to the celestial equator gives almost straight horizon lines. The Sun at a solstice, or the Moon at a high declination, gives the most strongly curved ones.
        </p>
      </section>

      <section id="angles">
        <h2 className={H2}>The four angles and what each line means</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[620px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Line</th><th className={TH}>Where it runs</th><th className={TH}>Life area in a reading</th></tr></thead>
            <tbody>{ANGLES.map(([a, w, m]) => <tr key={a} className="border-t border-white/10"><td className={TD}>{a}</td><td className={TD}>{w}</td><td className={TD}>{m}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          These match the four angles of your <Link href="/birth-chart" className={A}>birth chart</Link>. If you moved to a place on your Venus ASC line, Venus would sit on your relocated Ascendant there. That is the bridge between a map line and the chart you would read for that city.
        </p>
      </section>

      <section id="planets">
        <h2 className={H2}>Planet lines: themes and tone</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Planet</th><th className={TH}>Theme</th><th className={TH}>Usual tone</th></tr></thead>
            <tbody>{BODIES.map(([b, t, n]) => <tr key={b} className="border-t border-white/10"><td className={TD}>{b}</td><td className={TD}>{t}</td><td className={TD}>{n}</td></tr>)}</tbody>
          </table>
        </div>
        <h3 className={H3}>Popular lines</h3>
        <p className={P}>
          <strong>Venus DSC</strong> is the classic love line: partners, charm and social ease. <strong>Venus ASC</strong> is read as being liked and feeling attractive. <strong>Jupiter MC</strong> is the best known career line, linked to recognition and opportunity. <strong>Jupiter IC</strong> is read as a generous home base. <strong>Sun MC</strong> suits visibility and leadership. <strong>Moon IC</strong> is read as a place that feels like home.
        </p>
        <p className={P}>
          <strong>Saturn</strong> lines tend to bring work, responsibility and slow results; some people build their careers on a Saturn MC line. <strong>Mars</strong> lines are energetic and competitive, good for sport and drive but prone to friction. <strong>Pluto</strong> lines are intense and transforming. <strong>Neptune</strong> lines suit art and spiritual retreat but can blur boundaries. A demanding line is not a no-go zone. It describes the kind of growth a place asks of you.
        </p>
      </section>

      <section id="orb">
        <h2 className={H2}>How close to a line do you need to be?</h2>
        <p className={P}>
          There is no fixed rule. Published orbs range from a few hundred kilometres to about 700 or more, and most astrologers agree that the effect is strongest within the first couple of hundred kilometres and fades with distance. This calculator lists lines within 700 km and shows the exact distance, so you can apply a tighter orb yourself.
        </p>
        <p className={P}>
          The orb matters more than it looks. With 48 lines on the map, we measured the share of the inhabited band of the globe, 60°S to 60°N weighted by area, that sits within each distance of at least one line, averaged over {AC.coverN} charts:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Orb (east to west)</th><th className={TH}>Share of the globe near a line</th></tr></thead>
            <tbody>{(["300", "500", "700"] as const).map((k) => <tr key={k} className="border-t border-white/10"><td className={TD}>{k} km</td><td className={TD}>{pct(cov[k])}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          At 700 km almost nine places in ten are &quot;on a line&quot;, which makes the label nearly meaningless. Our advice: treat lines within about 200 to 300 km as strong, 300 to 500 km as noticeable, and anything further as background.
        </p>
      </section>

      <section id="cities">
        <h2 className={H2}>How many lines sit near major cities?</h2>
        <p className={P}>
          For each of {AC.N.toLocaleString("en-US")} random births between {AC.years}, we counted the lines passing within 300, 500 and 700 km of twelve cities, measured east to west along the city&apos;s parallel as the calculator does.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>City</th><th className={TH}>Avg lines within 300 km</th><th className={TH}>Within 700 km</th><th className={TH}>At least one line within 300 km</th><th className={TH}>No line within 700 km</th></tr></thead>
            <tbody>{Object.entries(CITIES).map(([c, v]) => <tr key={c} className="border-t border-white/10"><td className={TD}>{c}</td><td className={TD}>{v.avg300.toFixed(2)}</td><td className={TD}>{v.avg700.toFixed(2)}</td><td className={TD}>{pct(v.any300)}</td><td className={TD}>{pct(v.none700)}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Northern cities collect more lines for two reasons. A degree of longitude is shorter there, so the same distance spans more of the map, and rising and setting lines bend and bunch at high latitudes. Reykjavik, at 64°N, has at least one line within 300 km in {pct(CITIES.Reykjavik.any300)} of charts, against {pct(CITIES["Mexico City"].any300)} for Mexico City. That is geometry, not a sign that the north is more fated.
        </p>
      </section>

      <section id="love">
        <h2 className={H2}>How likely is a Venus or Jupiter line near you?</h2>
        <p className={P}>
          People often open an astro map hoping to find a Venus or Jupiter line near home. Here is how often that happens by chance, by city:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[620px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>City</th><th className={TH}>Venus line within 500 km</th><th className={TH}>Venus or Jupiter within 300 km</th><th className={TH}>Venus or Jupiter within 500 km</th><th className={TH}>Saturn or Mars within 300 km</th></tr></thead>
            <tbody>{Object.entries(BEN).map(([c, v]) => <tr key={c} className="border-t border-white/10"><td className={TD}>{c}</td><td className={TD}>{pct(v.venus500)}</td><td className={TD}>{pct(v.vj300)}</td><td className={TD}>{pct(v.vj500)}</td><td className={TD}>{pct(v.sm300)}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Roughly one person in five to one in three has a Venus or Jupiter line within 500 km of each of these cities, and a similar share has Saturn or Mars close by. Finding no beneficial line near where you live is normal. Look at the nearest line of any kind and at your whole chart before deciding anything about a place.
        </p>
      </section>

      <section id="birth-time">
        <h2 className={H2}>How birth time changes your map</h2>
        <p className={P}>
          Because the Earth turns about 15 degrees an hour, every line moves west by about a quarter of a degree of longitude for each minute your recorded time is late. Four minutes moves the whole map one degree. In kilometres the shift depends on latitude:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Latitude</th><th className={TH}>Shift per minute</th><th className={TH}>Per 15 minutes</th><th className={TH}>Per hour</th></tr></thead>
            <tbody>{LATS.map((l) => <tr key={l} className="border-t border-white/10"><td className={TD}>{l}°</td><td className={TD}>{KM_MIN(l).toFixed(1)} km</td><td className={TD}>{Math.round(KM_MIN(l) * 15)} km</td><td className={TD}>{Math.round(KM_MIN(l) * 60).toLocaleString("en-US")} km</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          A birth time rounded to the nearest quarter hour can be off by seven or eight minutes, about 200 km at the equator. If you only know the time to within an hour, lines can be more than 1,000 km out, and individual city readings are not reliable. The Moon moves slightly against the background during that time, so its lines shift a little less than the others, but the difference is small. Check your time on a birth certificate or hospital record where you can.
        </p>
      </section>

      <section id="poles">
        <h2 className={H2}>Why some lines stop at high latitudes</h2>
        <p className={P}>
          A planet whose declination is high enough never sets in the far north, or never rises, so its ASC and DSC lines cannot exist there. The cut-off latitude is 90° minus the planet&apos;s declination. In our sample, the largest declinations were:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Body</th><th className={TH}>Largest declination seen</th><th className={TH}>Lines can end near</th></tr></thead>
            <tbody>{["Moon", "Mars", "Venus", "Mercury", "Pluto", "Sun", "Chiron"].map((b) => <tr key={b} className="border-t border-white/10"><td className={TD}>{b}</td><td className={TD}>{DMAX[b].toFixed(1)}°</td><td className={TD}>{(90 - DMAX[b]).toFixed(1)}° N or S</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          North of about 61° the Moon&apos;s rising and setting lines may break off and join its MC or IC line, which is why maps can look strange over Iceland, northern Norway, Alaska and Antarctica. The calculator handles this automatically and simply leaves out a line where the planet does not cross the horizon.
        </p>
      </section>

      <section id="crossings">
        <h2 className={H2}>Line crossings and parans</h2>
        <p className={P}>
          Where a rising or setting line meets another planet&apos;s MC or IC line, both planets were on angles at the same moment for that spot. In our charts this happened about {Math.round(AC.crossPerChart)} times between 60°S and 60°N, so crossings are common. Astrologers read a crossing as the two planets working together, and many extend that pairing east and west along the crossing&apos;s latitude. Those latitude bands are called parans.
        </p>
        <p className={P}>
          This tool draws the classic lines and their distances. It does not yet plot paran latitudes. If you see two lines meeting close to a city you care about, read both planets together.
        </p>
      </section>

      <section id="vs">
        <h2 className={H2}>Astrocartography vs relocation chart vs local space</h2>
        <p className={P}>
          <strong>Astrocartography</strong> shows the whole world at once, with lines only where a planet is exactly on an angle. <strong>A relocation chart</strong> recasts your birth chart for one city, using your birth moment but the new coordinates. Your planets keep their signs and aspects, but the Ascendant, Midheaven and houses change, so it shows everything about that place, not only the planets that happen to be angular. <strong>Local space</strong> draws lines from your birthplace in the compass direction of each planet and is used for directions and rooms in a house as much as for travel.
        </p>
        <p className={P}>
          A practical routine is to use the map to shortlist places, then read a relocated chart for the shortlist. Your <Link href="/house-calculator" className={A}>house placements</Link> and <Link href="/rising-sign" className={A}>rising sign</Link> show what would change. A <Link href="/solar-return-calculator" className={A}>solar return</Link> works on the same idea for a single year: some people travel for their birthday so the return chart is cast for a chosen place.
        </p>
      </section>

      <section id="read">
        <h2 className={H2}>How to read your map in six steps</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]">
          <li><strong>Check your birth time.</strong> Use the table above to see how far your lines could be off.</li>
          <li><strong>Start with places you know.</strong> Use the place check for where you live, grew up or spent a memorable year, and compare the lines with your experience.</li>
          <li><strong>Read planet plus angle.</strong> The planet says what, the angle says where in life: Jupiter on the MC is luck in work, Jupiter on the IC is luck at home.</li>
          <li><strong>Weight by distance.</strong> Within about 300 km is strong; beyond 500 km is background.</li>
          <li><strong>Check the natal planet.</strong> A Venus line works differently if your natal Venus is under hard aspects. Look it up with the <Link href="/aspect-calculator" className={A}>aspect calculator</Link>.</li>
          <li><strong>Add timing.</strong> A line is permanent, but <Link href="/transit-calculator" className={A}>transits</Link> to the same planet can switch it on, which is why a place can feel different on a second visit.</li>
        </ol>
      </section>

      <section id="history">
        <h2 className={H2}>History and limits</h2>
        <p className={P}>
          Astrocartography was developed and popularised by the American astrologer Jim Lewis from the late 1970s, building on earlier work that mapped where planets were angular. It is now widely used for travel and relocation questions.
        </p>
        <p className={P}>
          It is a symbolic technique. No controlled study has shown that people do better near their Venus or Jupiter lines, and our own numbers show how easy it is to find a line near any place. Use it for reflection and planning, alongside practical things like work, cost of living and the people you know. It is not a reason to make a major move on its own.
        </p>
      </section>

      <section id="method">
        <h2 className={H2}>Method and sample size</h2>
        <p className={P}>
          We drew {AC.N.toLocaleString("en-US")} random birth moments between {AC.years} and computed right ascension and declination for twelve bodies with the Swiss Ephemeris, including the true North Node and Chiron, with Greenwich apparent sidereal time for the birth moment. Lines use the standard horizon formula without refraction. City distances are measured east to west along each city&apos;s parallel, as the calculator does. Globe coverage and line crossings use the first {AC.coverN} charts on a 2° grid from 60°S to 60°N, weighted by area. These figures describe the geometry of the method; they make no claim that astrocartography predicts outcomes.
        </p>
      </section>
    </div>
  );
}
