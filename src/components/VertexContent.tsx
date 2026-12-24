import Link from "next/link";
import { VX } from "@/lib/vertexData";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const A = "underline underline-offset-4";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const pct = (v: number) => v.toFixed(1) + "%";
type City = { placidus: Record<string, number>; whole: Record<string, number>; meanDsc: number; maxDsc: number; within10: number; within30: number; change15: number };
const CITIES = VX.cities as unknown as Record<string, City>;
const SIGNF = VX.vxSign as unknown as Record<string, number>;
const LAT = VX.lat as unknown as { lat: number; signs: number; equinoxShare: number }[];
const ROWS = ["Quito", "Singapore", "Los Angeles", "New York", "London", "Stockholm"];
const LATN: Record<string, string> = { Quito: "0°", Singapore: "1°N", "Los Angeles": "34°N", "New York": "41°N", London: "52°N", Stockholm: "59°N", Sydney: "34°S" };
const hv = (c: string, h: number, k: "placidus" | "whole") => CITIES[c][k][String(h)] ?? 0;

const SIGNS: [string, string][] = [
  ["Aries", "Encounters that push you to act first, compete or stand up for yourself."],
  ["Taurus", "Meetings that bring security, money, the body or slow, lasting value."],
  ["Gemini", "Turning points through conversations, messages, siblings, study or short trips."],
  ["Cancer", "Fated-feeling ties around home, family, care and belonging."],
  ["Leo", "Encounters that ask you to be seen, create, play or lead."],
  ["Virgo", "Turning points through work, health, skills and being useful."],
  ["Libra", "Partnerships, agreements and people who mirror you back to yourself."],
  ["Scorpio", "Intense meetings involving intimacy, shared resources, power or crisis."],
  ["Sagittarius", "Teachers, travel, foreign places and beliefs that widen your world."],
  ["Capricorn", "Encounters tied to responsibility, career, authority and long-term goals."],
  ["Aquarius", "Friends, groups, causes and sudden changes of direction."],
  ["Pisces", "Encounters with art, spirituality, compassion or someone who blurs your boundaries."],
];
const HOUSES: [string, string][] = [
  ["4th", "Rare outside the tropics. Turning points through family, home and roots."],
  ["5th", "Romance, children, creative work and play; love that arrives suddenly."],
  ["6th", "Work, colleagues, health and routine; meeting someone through a job or service."],
  ["7th", "The classic partnership placement: a partner, collaborator or opponent who changes your direction."],
  ["8th", "Intimacy, shared money, inheritance and crisis; encounters that transform."],
  ["9th", "Rare outside the tropics in Placidus. Travel, study, publishing and belief."],
];

const PLANETS: [string, string][] = [
  ["Sun", "Meetings that change how you see yourself; people who recognise something in you."],
  ["Moon", "Encounters that feel like family at once, or that stir old feelings."],
  ["Mercury", "Turning points that arrive through a conversation, message, teacher or book."],
  ["Venus", "Love, friendship or art that seems to find you rather than the other way round."],
  ["Mars", "Sudden attraction, rivalry or conflict that pushes you to act."],
  ["Jupiter", "Lucky introductions, mentors and people who open doors."],
  ["Saturn", "Serious, lasting ties and people who teach through responsibility."],
  ["Uranus", "Abrupt meetings and exits; change you did not see coming."],
  ["Neptune", "Inspiring or idealised people; worth checking against the facts."],
  ["Pluto", "Intense bonds that alter you, for better or worse."],
];
// how often a slow planet comes within 1 degree of a fixed point, over 80 years
const TIMING: [string, string, string][] = [
  ["Sun", "Once a year", "About 2 days"],
  ["Jupiter", "About every 12 years", "About 24 days"],
  ["Saturn", "Two or three times in 80 years", "About 2 months"],
  ["Uranus", "Usually once in a lifetime", "About 5 to 6 months"],
];

export default function VertexContent() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "What it is"], ["key-facts", "Key facts"], ["what", "How it is defined"], ["houses", "Which houses"], ["latitude", "Latitude and signs"], ["descendant", "Vertex vs Descendant"],
          ["signs", "Vertex in each sign"], ["house-meaning", "Vertex in each house"], ["anti", "Anti-Vertex"], ["synastry", "Synastry"], ["planets", "Planets on the Vertex"], ["timing", "Transits and eclipses"], ["nodes", "Vertex vs North Node"], ["birth-time", "Birth time"], ["read", "How to read it"], ["myths", "Myths checked"], ["method", "Method"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>What a Western astrology Vertex calculator shows</h2>
        <p className={P}>
          This is the Vertex of astrology, not the vertex of a parabola. In a birth chart the Vertex is a calculated point on the western side of the chart, where the prime vertical (the great circle running due east and west through the point overhead) crosses the ecliptic. Astrologers read it as a point of encounters that feel fated: people, events and turning points that arrive from outside rather than by choice. The point opposite it is the Anti-Vertex.
        </p>
        <p className={P}>
          This calculator gives your Vertex sign and degree, its house in Placidus or Whole Sign, the Anti-Vertex, its distance from your Descendant and any planet on the axis, using the Swiss Ephemeris in the Western tropical zodiac. Most guides say the Vertex is always in the 5th to 8th house. We tested that and several other claims on {(VX.N * 7).toLocaleString("en-US")} random birth moments in seven cities, from the equator to Stockholm.
        </p>
      </section>

      <section id="key-facts">
        <h2 className={H2}>Key facts from our data</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]">
          <li>In Placidus houses, births in London, New York, Los Angeles and Sydney had the Vertex in the 5th to 8th house every time.</li>
          <li>Near the equator the rule breaks: in Quito and Singapore the Vertex fell in the 4th and 9th houses about one time in six each.</li>
          <li>Born within about 23° of the equator, some Vertex signs are impossible. At the equator it always sits near 0° Aries or 0° Libra.</li>
          <li>The Vertex is not a second Descendant: in London it averaged {CITIES.London.meanDsc.toFixed(0)}° from the Descendant and was within 10° only {pct(CITIES.London.within10)} of the time.</li>
          <li>About {pct(VX.syn5)} of random pairs of people have a Sun, Moon, Venus, Mars or Ascendant within 5° of the other&apos;s Vertex, so a Vertex contact alone is common.</li>
          <li>In London a Vertex sign lasted from {VX.londonSignMinutes.minMin} to {VX.londonSignMinutes.maxMin} minutes, and a 15-minute birth-time error changed the sign {pct(CITIES.London.change15)} of the time.</li>
        </ul>
      </section>

      <section id="what">
        <h2 className={H2}>How the Vertex is defined</h2>
        <p className={P}>
          Picture two great circles in the sky at your birth. The prime vertical runs from the east point on the horizon, up through the point directly overhead, down to the west point. The ecliptic is the Sun&apos;s yearly path. They cross at two places: the western crossing is the Vertex and the eastern one the Anti-Vertex. The idea came from 20th-century American astrology and is usually credited to L. Edward Johndro and Charles Jayne; it is a modern point, not a traditional one.
        </p>
        <p className={P}>
          Mathematically, the Vertex is the Descendant of a chart cast for the co-latitude, 90° minus your latitude, at the same moment. That is why astrologers call it an auxiliary Descendant, and why it behaves strangely near the equator, where the co-latitude is close to the pole.
        </p>
      </section>

      <section id="houses">
        <h2 className={H2}>Is the Vertex always in houses 5 to 8?</h2>
        <p className={P}>In Placidus houses at the latitudes where most of our readers were born, yes. Near the equator, no. Here is where it fell:</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Birthplace</th><th className={TH}>4th</th><th className={TH}>5th</th><th className={TH}>6th</th><th className={TH}>7th</th><th className={TH}>8th</th><th className={TH}>9th</th></tr></thead>
            <tbody>{ROWS.map((c) => <tr key={c} className="border-t border-white/10"><td className={TD}>{c} ({LATN[c]})</td>{[4, 5, 6, 7, 8, 9].map((h) => <td key={h} className={TD}>{pct(hv(c, h, "placidus"))}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          In Whole Sign houses it spreads further. At London&apos;s latitude it landed in the 9th sign from the rising sign {pct(hv("London", 9, "whole"))} of the time, and near the equator it reached the 4th and 10th. If you use Whole Sign houses and find your Vertex in the 9th, nothing is wrong. The calculator shows both systems.
        </p>
      </section>

      <section id="latitude">
        <h2 className={H2}>Why latitude limits your Vertex sign</h2>
        <p className={P}>
          Because the Vertex is a Descendant cast for the co-latitude, birthplaces in the tropics behave like charts near the poles: the point stalls in a few signs and jumps across the others. Over a full day, this is how many signs the Vertex can occupy:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[440px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Birth latitude</th><th className={TH}>Possible Vertex signs</th><th className={TH}>Time in Pisces, Aries, Virgo or Libra</th></tr></thead>
            <tbody>{LAT.filter((x) => [0, 5, 10, 15, 20, 25, 40, 60].includes(x.lat)).map((x) => <tr key={x.lat} className="border-t border-white/10"><td className={TD}>{x.lat}°</td><td className={TD}>{x.signs}</td><td className={TD}>{pct(x.equinoxShare)}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Born in Singapore, Lagos, Bogotá or Nairobi, your Vertex will be in Pisces, Aries, Virgo or Libra, close to an equinox degree. Only from about 23° north or south, roughly the line of the tropics, can every sign appear. Some astrologers treat equatorial Vertex placements with caution for this reason.
        </p>
      </section>

      <section id="descendant">
        <h2 className={H2}>The Vertex is not your Descendant</h2>
        <p className={P}>Charts often draw the Vertex near the 7th house cusp, but the gap can be large:</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Birthplace</th><th className={TH}>Average distance</th><th className={TH}>Within 10°</th><th className={TH}>Largest gap seen</th></tr></thead>
            <tbody>{ROWS.map((c) => <tr key={c} className="border-t border-white/10"><td className={TD}>{c}</td><td className={TD}>{CITIES[c].meanDsc.toFixed(0)}°</td><td className={TD}>{pct(CITIES[c].within10)}</td><td className={TD}>{CITIES[c].maxDsc.toFixed(0)}°</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Your Descendant describes the partners you look for; the Vertex is read as the people and events that find you. When the two fall close together, as for about one chart in ten, astrologers read the relationship themes as doubled.
        </p>
      </section>

      <section id="signs">
        <h2 className={H2}>The Vertex in each sign</h2>
        <p className={P}>The sign describes the flavour of the encounters that change your direction. Share of births is for mid-latitude cities.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Sign</th><th className={TH}>Theme</th><th className={TH}>Share of births</th></tr></thead>
            <tbody>{SIGNS.map(([s, t]) => <tr key={s} className="border-t border-white/10"><td className={TD}>{s}</td><td className={TD}>{t}</td><td className={TD}>{pct(SIGNF[s])}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>Leo and Scorpio Vertex placements are the most common, at about 9.7% each, and Pisces and Aries the rarest, at about 6%.</p>
      </section>

      <section id="house-meaning">
        <h2 className={H2}>The Vertex in each house</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>House</th><th className={TH}>Where fated encounters tend to come from</th></tr></thead>
            <tbody>{HOUSES.map(([h, t]) => <tr key={h} className="border-t border-white/10"><td className={TD}>{h}</td><td className={TD}>{t}</td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="anti">
        <h2 className={H2}>The Anti-Vertex</h2>
        <p className={P}>
          The Anti-Vertex is the exact opposite degree, on the eastern side of the chart, usually in the 11th, 12th, 1st or 2nd house. Where the Vertex is read as what comes to you, the Anti-Vertex is read as what you bring and how you respond: the resources you reach for when a fated encounter arrives. A planet on the Anti-Vertex also opposes the Vertex, so the calculator checks both ends of the axis.
        </p>
      </section>

      <section id="synastry">
        <h2 className={H2}>The Vertex in synastry</h2>
        <p className={P}>
          The Vertex is used most in relationship astrology. The classic contact is one person&apos;s Sun, Moon, Venus, Mars or Ascendant within about 3° of the other&apos;s Vertex, read as a meeting that feels destined or life-changing; the Vertex person is said to feel it most. Conjunctions count most, then oppositions (a planet on the Anti-Vertex).
        </p>
        <p className={P}>
          Keep the numbers in mind. When we paired random people, {pct(VX.syn3)} had at least one of those five points within 3° of the other&apos;s Vertex and {pct(VX.syn5)} within 5°. Across a lifetime of meetings, many ordinary acquaintances will have a Vertex contact. It is better read as one strand of a strong connection than as proof of a soulmate. Compare full charts with the <Link href="/compatibility-calculator" className={A}>compatibility calculator</Link>.
        </p>
      </section>

      <section id="planets">
        <h2 className={H2}>Planets conjunct your Vertex</h2>
        <p className={P}>
          A natal planet close to the Vertex is read as describing the kind of person or event that keeps turning up at the crossroads of your life. It is less rare than it sounds. In 6,000 random charts, 15.7% had one of the ten planets within 3° of the Vertex, and 28.4% had one within 3° of either end of the axis. The Sun itself sat that close in only 1.6%.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Planet on the Vertex</th><th className={TH}>Traditional reading</th></tr></thead>
            <tbody>{PLANETS.map(([p, t]) => <tr key={p} className="border-t border-white/10"><td className={TD}>{p}</td><td className={TD}>{t}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          If nothing sits on your axis, which is true for about seven people in ten, read the planet that rules your Vertex sign instead. For a Libra Vertex that is Venus, so the sign and house of Venus fill in the picture.
        </p>
      </section>

      <section id="timing">
        <h2 className={H2}>When is your Vertex activated? Transits and eclipses</h2>
        <p className={P}>
          Astrologers watch for moving planets that reach the degree of the natal Vertex, mainly by conjunction. The faster ones pass too often to mean much. The slower ones are rarer and stay longer. We measured how often each comes within 1° of a fixed point between 1950 and 2030, and how long it stays, retrograde passes included:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Planet</th><th className={TH}>How often it reaches your Vertex</th><th className={TH}>Time spent within 1°</th></tr></thead>
            <tbody>{TIMING.map(([p, h, l]) => <tr key={p} className="border-t border-white/10"><td className={TD}>{p}</td><td className={TD}>{h}</td><td className={TD}>{l}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Eclipses get the most attention. On average 15 eclipses in a century fall within 3° of any given Vertex axis, about one every six or seven years. The solar eclipses of 2027 fall at 17° Aquarius on 6 February and 9° Leo on 2 August, so they touch people whose Vertex is near those degrees or the opposite ones. The <Link href="/eclipse-calendar" className={A}>eclipse calendar</Link> lists the rest.
        </p>
        <p className={P}>
          The moving Vertex itself crosses your natal Vertex about once a day, as the Ascendant does, so a &quot;Vertex return&quot; on its own is not an event worth planning around.
        </p>
      </section>

      <section id="nodes">
        <h2 className={H2}>Vertex vs North Node: what is the difference?</h2>
        <p className={P}>
          Both are calculated points linked with fate, and they are easy to mix up. The North Node is read as a direction: the qualities you grow into over a lifetime, largely by choice. The Vertex is read as an arrival: a person or event that turns up and changes the route. The practical difference is just as clear. The Node moves about a degree and a half a month, so people born weeks apart share it, and it needs no birth time. The Vertex moves through the whole zodiac in a day and depends on your birthplace.
        </p>
        <p className={P}>
          Only 4.0% of charts in our sample had the Vertex axis within 3° of the lunar nodes. Where they meet, astrologers read key encounters as tied closely to life direction. Find yours with the <Link href="/north-node-calculator" className={A}>North Node calculator</Link>.
        </p>
      </section>

      <section id="birth-time">
        <h2 className={H2}>How accurate does your birth time need to be?</h2>
        <p className={P}>
          Like the Ascendant, the Vertex goes round the zodiac once a day. At mid-latitudes a 15-minute birth-time error changed its sign about 12% of the time in our data, and a sign lasted anywhere from about an hour and a quarter to two and a half hours. Near the equator it barely moves for hours, then jumps. Use the time on your birth record; without a time the Vertex cannot be found. Your <Link href="/rising-sign" className={A}>rising sign</Link> needs the same accuracy.
        </p>
      </section>

      <section id="read">
        <h2 className={H2}>How to read your Vertex in four steps</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]">
          <li><strong>Sign and house:</strong> the flavour and the area of life where turning points tend to arrive.</li>
          <li><strong>Planets on the axis:</strong> a natal planet within about 3° of the Vertex or Anti-Vertex colours every such encounter.</li>
          <li><strong>Activations:</strong> transits, progressions and eclipses crossing the Vertex degree are watched as timing triggers. Check them with the <Link href="/transit-calculator" className={A}>transit calculator</Link>.</li>
          <li><strong>Relationships:</strong> note other people&apos;s planets on your Vertex, and yours on theirs, as one sign among many of a significant bond.</li>
        </ol>
        <p className={P}>
          Many astrologers give the Vertex less weight than the four main angles, and some do not use it at all. Treat it as a prompt for reflection about the meetings that changed your path.
        </p>
      </section>

      <section id="myths">
        <h2 className={H2}>Vertex myths, checked</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]">
          <li><strong>&quot;The Vertex is always in houses 5 to 8.&quot;</strong> True at mid-latitudes in Placidus houses, false near the equator and often false in Whole Sign houses.</li>
          <li><strong>&quot;A planet on someone&apos;s Vertex means a soulmate.&quot;</strong> About one random pair in eight has such a contact within 5°.</li>
          <li><strong>&quot;The Vertex is the same as the Descendant.&quot;</strong> At London&apos;s latitude they are more than 10° apart in nine charts out of ten.</li>
          <li><strong>&quot;It shows events you can&apos;t avoid.&quot;</strong> It is a symbol for meetings that feel fated. What you do with them is up to you.</li>
        </ul>
      </section>

      <section id="method">
        <h2 className={H2}>Method and sample size</h2>
        <p className={P}>
          For each of seven birthplaces we drew {VX.N.toLocaleString("en-US")} random birth moments between {VX.years} and computed the Ascendant, Vertex and Placidus houses with the Swiss Ephemeris in the tropical zodiac. Sign shares pool the five cities outside the tropics. Latitude limits sample a full rotation of the sky at each latitude. Synastry figures pair 20,000 random London and New York charts and check the Sun, Moon, Venus, Mars and Ascendant of one against the Vertex of the other. Planet and node contacts use a further 6,000 random births from 1950 to 2010 in London, New York and Los Angeles, and eclipse counts cover all 449 eclipses from 1950 to 2049. These figures describe the geometry; they make no claim that the Vertex predicts encounters.
        </p>
      </section>
    </div>
  );
}
