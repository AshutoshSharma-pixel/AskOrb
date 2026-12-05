import Link from "next/link";
import { ZODIAC } from "@/lib/zodiac";
import { SUN_STATS as SS } from "@/lib/big3Data";
import { SUN2 as S2, SUN_DIST, SUN_LIST, SUN_SEASON, SUN_FLIP, SUN_UPCOMING, SUN_TZ } from "@/lib/sunData";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const A = "underline underline-offset-4";
const TH = "py-2 pr-3 font-normal";

const SIGN: Record<string, string> = {
  Aries: "An Aries Sun is built to begin. Courage, speed and directness are the signature, and you tend to feel most alive when something is at stake and you are the one moving first. The strength is initiative: you start what others only discuss. The cost is impatience, so finishing, listening and pacing yourself are the lessons. You usually say what you mean and recover from conflict faster than the people around you.",
  Taurus: "A Taurus Sun is built to last. Steadiness, loyalty and a clear sense of what is worth having shape the character, and you tend to work slowly, thoroughly and with real physical presence. The strength is endurance and good taste. The cost is stubbornness and a resistance to change that can outlast its usefulness. You feel best with a secure base, good food, nature and a routine you chose yourself.",
  Gemini: "A Gemini Sun is built to connect. Curiosity, quick speech and a need for variety drive the character, and you tend to collect ideas, people and skills rather than commit early to one. The strength is adaptability and wit. The cost is scattered attention and restlessness. You feel alive when you are learning, talking, writing or moving between things, and flat when life repeats itself.",
  Cancer: "A Cancer Sun is built to protect and belong. Memory, empathy and loyalty to home, family and chosen people shape the character, and you read the mood of a room before anyone speaks. The strength is care and emotional intelligence. The cost is guardedness and moods that swell and ebb. You feel secure when you can make a place feel safe, and you grow when you learn to protect yourself as well as others.",
  Leo: "A Leo Sun is built to radiate. Warmth, generosity, pride and a love of creative expression shape the character, and you tend to lead through presence rather than rank. The strength is heart and loyalty. The cost is a need for recognition that can turn into drama when it is not met. You feel alive when you are making something, performing, hosting or giving someone a reason to feel proud.",
  Virgo: "A Virgo Sun is built to refine. Precision, service and a close eye for what is working and what is not shape the character, and you tend to show love through useful acts. The strength is skill and reliability. The cost is self-criticism and worry that treats every flaw as a task. You feel settled when your work has standards, your surroundings are in order and you are allowed to be good rather than perfect.",
  Libra: "A Libra Sun is built to balance. Fairness, grace and a talent for seeing both sides shape the character, and you tend to do your best thinking in relationship with someone else. The strength is diplomacy and taste. The cost is indecision and a habit of keeping the peace at your own expense. You feel alive in good company, in beautiful settings and when a conflict is resolved fairly.",
  Scorpio: "A Scorpio Sun is built to go deep. Intensity, loyalty and an instinct for what lies under the surface shape the character, and you tend to hold back until you trust someone and then hold on. The strength is focus, resilience and emotional honesty. The cost is secrecy, jealousy and a long memory. You feel alive when something is real, and you grow through letting go.",
  Sagittarius: "A Sagittarius Sun is built to explore. Optimism, honesty and a hunger for meaning shape the character, and you tend to look for the bigger picture, the next horizon or the next idea worth believing in. The strength is vision and humour. The cost is overpromising and bluntness. You feel alive when you are travelling, learning, teaching or moving toward something that matters.",
  Capricorn: "A Capricorn Sun is built to build. Discipline, patience and a sober view of what it takes to reach a goal shape the character, and you tend to take on responsibility early. The strength is competence and long-range planning. The cost is reserve, overwork and a harsh inner judge. You feel secure when your effort is turning into something durable, and warmer as the years pass.",
  Aquarius: "An Aquarius Sun is built to see differently. Independence, originality and a loyalty to ideas, friends and causes shape the character, and you tend to stand slightly apart so you can see the whole pattern. The strength is vision and fairness. The cost is detachment and a stubborn streak behind the easygoing surface. You feel alive when you can contribute to something bigger and think freely.",
  Pisces: "A Pisces Sun is built to feel and imagine. Compassion, intuition and a porous sensitivity to people and atmosphere shape the character, and you tend to live partly in a world of music, image and meaning. The strength is empathy and creativity. The cost is escapism and difficulty with boundaries. You feel alive when you are making art, caring for someone or resting near water.",
};

const DECAN: Record<string, [string, string, string]> = {
  Aries: ["Mars", "Sun", "Venus"], Taurus: ["Mercury", "Moon", "Saturn"], Gemini: ["Jupiter", "Mars", "Sun"], Cancer: ["Venus", "Mercury", "Moon"],
  Leo: ["Saturn", "Jupiter", "Mars"], Virgo: ["Sun", "Venus", "Mercury"], Libra: ["Moon", "Saturn", "Jupiter"], Scorpio: ["Mars", "Sun", "Venus"],
  Sagittarius: ["Mercury", "Moon", "Saturn"], Capricorn: ["Jupiter", "Mars", "Sun"], Aquarius: ["Venus", "Mercury", "Moon"], Pisces: ["Saturn", "Jupiter", "Mars"],
};

const HOUSE: string[] = [
  "Identity is on show. You come across as the sign you are, and you tend to lead with your own presence.",
  "Purpose is tied to money, possessions and self-worth. You feel most yourself when you can build something of your own.",
  "Identity runs through thinking, talking, writing and local life. Siblings, neighbours and short trips matter.",
  "Home and roots are central. You find yourself in family, the past and the place you live.",
  "You shine through creativity, play, romance and children. You need to enjoy yourself to feel well.",
  "Purpose is found in work, routine and health. You feel yourself when you are useful and your days have shape.",
  "You define yourself through partnership. Other people mirror you, and a close relationship is where you grow.",
  "Identity is shaped by intensity, shared resources, trust and transformation. Depth matters more than comfort.",
  "You are drawn to travel, study, belief and meaning. Freedom to explore is part of who you are.",
  "Career and reputation carry your identity. You aim to be seen for what you build and are drawn to authority and achievement.",
  "Friends, groups and shared ideals are your home. You find yourself in community and in causes bigger than you.",
  "A private, inward Sun. Solitude, imagination and quiet work matter, and your effect is often felt more than seen.",
];

export default function SunSignContent() {
  const T = SUN_TZ;
  return (
    <>
      <nav aria-label="On this page" className="no-print mt-12 flex flex-wrap gap-2 text-sm">
        {[["#quick-answer", "At a glance"], ["#what-is", "What it is"], ["#how-to-find", "How to find it"], ["#dates-move", "Why dates move"], ["#date-lists", "Date lists"], ["#cusp", "Cusp birthdays"], ["#upcoming", "Ingress times"], ["#by-sign", "The 12 Sun signs"], ["#decans", "Degrees and decans"], ["#houses", "Sun in houses"], ["#compare", "Sun, Moon, Rising"], ["#constellations", "Signs and stars"], ["#method", "Method"]].map(([h, l]) => (
          <a key={h} href={h} className="rounded-full border border-[var(--line)] bg-white/5 px-3.5 py-1 hover:border-white/30">{l}</a>
        ))}
      </nav>

      <section id="quick-answer" className="mt-12" aria-label="Quick answer">
        <h2 className={H2}>Sun sign at a glance</h2>
        <p className={P}><strong className="text-white">Your Sun sign is the zodiac sign the Sun was in at the moment you were born.</strong> It is the sign most people mean by star sign, birth sign or zodiac sign, and in Western astrology it describes your core identity, vitality and direction. This page uses the tropical zodiac, the Western standard, and positions from the Swiss Ephemeris.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-sm">
            <tbody>
              {[
                ["What you need", "Birth date. Birth time and city only if the Sun changed sign on your birthday"],
                ["How long the Sun stays in a sign", `${SUN_SEASON.reduce((a, r) => Math.min(a, r[1]), 99)} to ${SUN_SEASON.reduce((a, r) => Math.max(a, r[3]), 0)} days, ${S2.meanSeasonDays} on average`],
                ["How fast it moves", `${S2.speedMin} to ${S2.speedMax} degrees a day`],
                ["Share of dates when the Sun changes sign", `${SS.changeDayPct}%, which is 12 days a year`],
                ["Calendar dates that have ever had a change", `${S2.cuspDates} of 365, in our 1950 to 2025 sample (UTC)`],
                ["Zodiac used", "Tropical, measured from the March equinox"],
              ].map((r) => (
                <tr key={r[0]} className="border-t border-white/10"><td className="py-2 pr-4 text-white">{r[0]}</td><td>{r[1]}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={P}>For about 97% of birthdays the date alone settles the answer. On the other 3%, the Sun changes sign during your birth date, and your sign depends on the exact time and the time zone. The calculator above tells you which case you are in and, on a change day, shows both signs with the exact moment of the change.</p>
      </section>

      <section id="what-is" className="mt-12">
        <h2 className={H2}>What is a Sun sign?</h2>
        <p className={P}>Seen from Earth, the Sun appears to travel once around the sky in a year along a circle called the ecliptic. Western astrology divides that circle into twelve equal sectors of 30 degrees, starting at the March equinox. The sector the Sun was in when you were born is your Sun sign.</p>
        <p className={P}>Astrologers read it as your core self: the sense of identity you grow into, what gives you vitality and what you are working to express. It is often described as the conscious, purposeful part of the personality, as opposed to the Moon sign, which describes emotional needs, and the Rising sign, which describes outward manner. It is the most widely known placement, and it is only one of many in a birth chart.</p>
        <p className={P}>Two people with the same Sun sign are not the same. The degree of the Sun, its house, its aspects to other planets and the rest of the chart all change how the sign shows up. That is why a Sun sign is a good starting point and a poor verdict. The <Link href="/birth-chart" className={A}>birth chart calculator</Link> shows the whole picture.</p>
      </section>

      <section id="how-to-find" className="mt-12">
        <h2 className={H2}>How to find your Sun sign</h2>
        <ol className="mt-3 list-decimal space-y-3 pl-6 leading-[1.8] text-[#d8d3e6]">
          <li><strong className="text-white">Enter your birth date.</strong> Use the date on your birth record, in the place you were born.</li>
          <li><strong className="text-white">Check the result for a change-day warning.</strong> If the Sun changed sign on your date, the calculator shows both signs and the exact moment of the change.</li>
          <li><strong className="text-white">Add your birth time and city if you were warned.</strong> Use the local clock time on the record. Do not convert it to UTC. The calculator applies the time zone and daylight saving rules that applied at your birthplace on that date.</li>
          <li><strong className="text-white">Read the degree.</strong> A degree below 1 or above 29 means the Sun was close to a neighbouring sign, so the birth record matters more.</li>
        </ol>
      </section>

      <section id="dates-move" className="mt-12">
        <h2 className={H2}>Why Sun sign dates move from year to year</h2>
        <p className={P}>The Sun enters each sign at a precise instant. That instant does not land on the same calendar day every year, for two reasons. The seasonal year is about 365.2422 days, while a calendar year is 365 days, so the instant drifts later by about six hours each year and then jumps back when a leap day arrives. And the Sun does not move at a constant speed.</p>
        <p className={P}>Earth travels on a slightly oval orbit, so the Sun appears to move fastest in early January at {S2.speedMax} degrees a day and slowest in early July at {S2.speedMin}. A sign is always 30 degrees wide, so it takes less time to cross when the Sun is fast and more time when it is slow. The table shows how long the Sun actually stayed in each sign across all {S2.years} years from 1950 to 2025.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[420px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Sun in</th><th className="pr-3 font-normal">Shortest stay</th><th className="pr-3 font-normal">Average</th><th className="font-normal">Longest stay</th></tr></thead>
            <tbody>
              {SUN_SEASON.map((r) => (
                <tr key={r[0]} className="border-t border-white/10"><td className="py-2 pr-3 text-white">{r[0]}</td><td className="pr-3">{r[1]} days</td><td className="pr-3">{r[2]} days</td><td>{r[3]} days</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={P}>Cancer is the longest sign at about 31.5 days, because the Sun is slowest in early July. Capricorn is the shortest at about 29.4 days, because the Sun is fastest in early January. Notice how little the stay varies for a given sign from year to year: the sign lengths are steady, and it is the start time that wanders. That is why a fixed table of dates is always an approximation.</p>
      </section>

      <section id="date-lists" className="mt-12">
        <h2 className={H2}>Which Sun sign date list is right?</h2>
        <p className={P}>Search for zodiac dates and you will find lists that disagree by a day. One newspaper list runs Libra to 23 October, one almanac list starts Sagittarius on 23 November and one calendar site ends Aries on 20 April, while the most common list starts Aries on 21 March and Scorpio on 23 October. They cannot all be right, and the honest answer is that none of them is right in every year.</p>
        <p className={P}>We measured it. The table shows the share of years from 1950 to 2025 in which the Sun entered each sign on each calendar date, in UTC. For example, the Sun entered Leo on 22 July in half of those years and on 23 July in the other half, so a list that says Leo starts on 23 July is describing only one of the two cases.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[420px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Sun enters</th><th className="font-normal">Date in UTC and share of years</th></tr></thead>
            <tbody>
              {SUN_DIST.map((r) => (
                <tr key={r[0]} className="border-t border-white/10"><td className="py-2 pr-3 text-white">{r[0]}</td><td>{r[1].map((x) => `${x[0]} (${x[1]}%)`).join(", ")}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3 className={H3}>How wrong is the common list?</h3>
        <p className={P}>We then tested the most common list against the real Sun position, treating a birth as equally likely at any moment of the year. It gives the wrong sign for about {S2.listWrongPct}% of births, around {S2.listWrongDaysPerYear} days of birth-time per year, or roughly one birth in 79. That sounds small, and it is, but it is concentrated on 12 boundary dates, and on those dates the list is wrong for a large share of people.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Sign</th><th className="pr-3 font-normal">List starts it on</th><th className="pr-3 font-normal">Births that day still in the earlier sign</th><th className="font-normal">Births the day before already in this sign</th></tr></thead>
            <tbody>
              {SUN_LIST.map((r) => (
                <tr key={r[0]} className="border-t border-white/10"><td className="py-2 pr-3 text-white">{r[0]}</td><td className="pr-3">{r[1]}</td><td className="pr-3">{r[2]}%</td><td>{r[3]}%</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={P}>Read the Cancer row: of everyone born on 21 June, about {SUN_LIST[3][2]}% were actually still Gemini, even though the list gives them Cancer. Scorpio is worse, at {SUN_LIST[7][2]}% of births on 23 October. On those dates the list is close to a coin toss, which is exactly why a calculator that uses the real Sun position is worth using.</p>
      </section>

      <section id="cusp" className="mt-12">
        <h2 className={H2}>Born on a cusp? How to find your real Sun sign</h2>
        <p className={P}>A cusp birthday is one that falls on or near the day the Sun changes sign. In strict astrological practice you have only one Sun sign, because the Sun is in exactly one sign at any moment. The only open question on a change day is which side of the moment you were born on.</p>
        <p className={P}>Across 1950 to 2025, the Sun changed sign on only {S2.cuspDates} different calendar dates in UTC, so the other {365 - S2.cuspDates} dates in a normal year were never a change day. If your birthday is not one of the {S2.cuspDates}, your Sun sign is certain from the date alone. If it is, the time and time zone decide.</p>
        <h3 className={H3}>The time zone trap</h3>
        <p className={P}>The Sun changes sign at one instant for the whole planet, but the clock reads differently in every place. In 2027 the Sun enters Leo at {T.utc} UTC. The same instant is:</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[360px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Place</th><th className="font-normal">Local clock when the Sun enters Leo, 2027</th></tr></thead>
            <tbody>
              {[["Los Angeles (PDT)", T.la], ["New York (EDT)", T.ny], ["London (BST)", T.london], ["Sydney (AEST)", T.sydney]].map((r) => (
                <tr key={r[0]} className="border-t border-white/10"><td className="py-2 pr-3 text-white">{r[0]}</td><td>{r[1]}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={P}>So a baby born in Sydney at noon on 23 July 2027 is a Leo, while one born there at 10 am that day is still a Cancer. In New York, 8 pm on 22 July is a Cancer and 10 pm is a Leo. In Los Angeles, 7 pm on 22 July is already a Leo. The same calendar date can give Cancer or Leo depending on the city and the hour. Always use the local birth time and the real birthplace, and let the calculator do the conversion.</p>
        <h3 className={H3}>How much does a time error matter?</h3>
        <p className={P}>The chance that your Sun sign is different if the moment of your birth is off by a given amount, averaged over all birthdays, is small and grows in proportion:</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[320px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Error in your birth moment</th><th className="font-normal">Chance the Sun sign is different</th></tr></thead>
            <tbody>
              {SUN_FLIP.map((r) => (
                <tr key={r[0]} className="border-t border-white/10"><td className="py-2 pr-3 text-white">{r[0]} {r[0] === 1 ? "hour" : "hours"}</td><td>{r[1]}%</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={P}>A one-day error, such as a date recorded in the wrong time zone, changes the sign for about 1 person in 30. A one-hour error changes it for about 1 in 700. Rounded birth times are rarely a Sun sign problem, but a missing daylight saving hour on a change day can be.</p>
        <h3 className={H3}>Why some people feel like two signs</h3>
        <p className={P}>If you were born within a few days of a boundary, your Sun sits at 0 or 29 degrees, and Mercury and Venus, which never stray far from the Sun, are often in the neighbouring sign. Mercury is never more than about 28 degrees from the Sun and Venus never more than about 48, so a Sun at 28 degrees of one sign can easily have Mercury or Venus in the next. That is a likely reason people on the edge of a sign recognise traits of both. Look up those two placements with the <Link href="/mercury-sign" className={A}>Mercury sign</Link> and <Link href="/venus-sign" className={A}>Venus sign</Link> calculators.</p>
      </section>

      <section id="upcoming" className="mt-12">
        <h2 className={H2}>When the Sun enters each sign: 2027 to 2030</h2>
        <p className={P}>These are the exact moments the Sun enters each sign, in UTC, from the same engine as the calculator. Convert to your local time to see the date where you are. Use them to check a birthday in these years, or to see how far the dates drift and reset across a leap cycle.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Sun enters</th>{[2027, 2028, 2029, 2030].map((y) => <th key={y} className="pr-3 font-normal">{y} (UTC)</th>)}</tr></thead>
            <tbody>
              {ZODIAC.map((z, i) => (
                <tr key={z.name} className="border-t border-white/10"><td className="py-2 pr-3 text-white">{z.name}</td>{[2027, 2028, 2029, 2030].map((y) => <td key={y} className="pr-3">{SUN_UPCOMING[y][i]}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={P}>Notice 2028, a leap year, where most entries fall about 18 hours earlier than in 2027, and how they then drift about six hours later each year until the next leap day. The Aries entry on 20 March is also the March equinox, the start of spring in the northern hemisphere and of autumn in the southern, which is why the tropical zodiac begins there.</p>
      </section>

      <section id="by-sign" className="mt-12">
        <h2 className={H2}>The 12 Sun signs</h2>
        <p className={P}>These are the traditional Western readings, written as descriptions to recognise rather than rules to obey. Your degree, house and aspects add detail. Each heading links to the sign guide. The dates are the usual approximate ones, and the exact boundary depends on the year as shown above.</p>
        {ZODIAC.map((z) => (
          <div key={z.name}>
            <h3 className={H3}><Link href={`/astrology/${z.slug}`} className={A}>{z.glyph} {z.name} Sun</Link></h3>
            <p className="mt-1 text-sm text-[var(--muted)]">{z.dates}. {z.element}, {z.modality.toLowerCase()}. Ruler: {z.ruler}.</p>
            <p className={P}>{SIGN[z.name]}</p>
          </div>
        ))}
      </section>

      <section id="decans" className="mt-12">
        <h2 className={H2}>Degrees and decans: where in the sign is your Sun?</h2>
        <p className={P}>The calculator gives your Sun to a fraction of a degree. The degree tells you how early or late in the sign you were born, and the Sun spends about {(S2.meanSeasonDays / 3).toFixed(1)} days in each ten degree slice. Each slice is called a decan or decanate, and traditionally each has a secondary ruler that adds a flavour to the sign.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[420px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Sun sign</th><th className="pr-3 font-normal">0 to 10 degrees</th><th className="pr-3 font-normal">10 to 20 degrees</th><th className="font-normal">20 to 30 degrees</th></tr></thead>
            <tbody>
              {ZODIAC.map((z) => (
                <tr key={z.name} className="border-t border-white/10"><td className="py-2 pr-3 text-white">{z.name}</td>{DECAN[z.name].map((d, i) => <td key={i} className="pr-3">{d}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={P}>This table uses the traditional Chaldean order of decan rulers. Find your own with the <Link href="/decan-calculator" className={A}>decan calculator</Link>. Two degree zones are worth knowing. A Sun in the first degree, 0 to 1, is read as the sign in its purest and most unmixed form. A Sun in the last degree, 29 to 30, is traditionally called a critical or anaretic degree and read as a sign at its end point, an urgent, finishing energy. Both are also the zone where a small birth record error could move you into the neighbouring sign.</p>
      </section>

      <section id="houses" className="mt-12">
        <h2 className={H2}>Sun in the twelve houses</h2>
        <p className={P}>The sign shows how your Sun expresses itself and the house shows where in life. Houses depend on the Ascendant, so they need an exact birth time and place. If you only know your date, the sign above is the part you can trust.</p>
        <ul className="mt-3 space-y-2 leading-[1.8] text-[#d8d3e6]">
          {HOUSE.map((t, i) => (
            <li key={i}><strong className="text-white">Sun in the {i + 1}{["st", "nd", "rd"][i] ?? "th"} house.</strong> {t}</li>
          ))}
        </ul>
        <p className={P}>Look up your Sun house with the <Link href="/house-calculator" className={A}>house calculator</Link> or the full <Link href="/birth-chart" className={A}>birth chart</Link>.</p>
      </section>

      <section id="compare" className="mt-12">
        <h2 className={H2}>Sun sign, Moon sign and Rising sign</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Placement</th><th className="pr-3 font-normal">Describes</th><th className="pr-3 font-normal">Changes sign</th><th className="font-normal">Needs</th></tr></thead>
            <tbody>
              {[["Sun", "Core identity, vitality, direction", `About every ${S2.meanSeasonDays} days`, "Birth date, plus time on change days"], ["Moon", "Emotions, habits, security", "About every 55 hours", "Birth date, plus time on change days"], ["Rising", "First impression, approach to life", "About every 2 hours", "Date, exact time and place"]].map((r) => (
                <tr key={r[0]} className="border-t border-white/10"><td className="py-2 pr-3 text-white">{r[0]}</td><td className="pr-3">{r[1]}</td><td className="pr-3">{r[2]}</td><td>{r[3]}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={P}>Together they are called the Big 3. Find all three at once with the <Link href="/big-3" className={A}>Big 3 calculator</Link>, or one at a time with the <Link href="/moon-sign" className={A}>Moon sign calculator</Link> and the <Link href="/rising-sign" className={A}>rising sign calculator</Link>. If your Sun sign does not feel like you, the Moon or Rising sign is often the one that does, and the planet that rules your Rising sign, found with the <Link href="/chart-ruler-calculator" className={A}>chart ruler calculator</Link>, carries extra weight in the chart.</p>
        <p className={P}>For relationships, two Sun signs are only a starting point. Astrologers generally treat the Moon or Rising sign of one person matching the Sun of the other as a stronger link than two matching Sun signs, so use the <Link href="/compatibility-calculator" className={A}>compatibility calculator</Link>, which compares the full charts.</p>
      </section>

      <section id="constellations" className="mt-12">
        <h2 className={H2}>Zodiac signs are not the constellations</h2>
        <p className={P}>The signs are twelve equal sectors of 30 degrees, measured from the March equinox, which ties them to the seasons. The 88 <a href="https://www.iau.org/Iau/Science/What-we-do/The-Constellations.aspx" className={A} rel="noopener noreferrer" target="_blank">astronomical constellations</a> are unequal patches of sky. The two lined up roughly two thousand years ago, but Earth wobbles on its axis in a cycle of about 25,800 years, called precession, so the equinox point slides backward through the stars by about one degree every 72 years.</p>
        <p className={P}>That is why the Sun spends a different amount of time in the constellations than in the signs, and why it passes through Ophiuchus for about 18 days between late November and mid December. Western astrology has twelve signs and no thirteenth, because a sign is a sector of the seasonal circle, not a group of stars. If a site tells you your sign changed because of the stars, it is describing the constellations, and the sign a Western astrologer uses has not moved.</p>
      </section>

      <section id="method" className="mt-12">
        <h2 className={H2}>How AskOrb calculates your Sun sign</h2>
        <p className={P}>We use the <a href="https://www.astro.com/swisseph/" className={A} rel="noopener noreferrer" target="_blank">Swiss Ephemeris</a>, the astronomical library used by professional astrology software. Your local birth time is converted to Universal Time with the historical time zone offset for your birthplace, including daylight saving rules that applied on that date. The Sun position is the apparent geocentric ecliptic longitude in the tropical zodiac, and the sign is the 30 degree sector that longitude falls in.</p>
        <p className={P}>We check the engine against published values. Our Sun reaches 0 degrees of Aries, Cancer, Libra and Capricorn at 09:01 UTC on 20 March, 02:42 on 21 June, 18:19 on 22 September and 15:03 on 21 December 2025, which matches the <a href="https://aa.usno.navy.mil/data/Earth_Seasons" className={A} rel="noopener noreferrer" target="_blank">US Naval Observatory seasons table</a> to the minute.</p>
        <p className={P}>The statistics on this page come from our own runs: all {S2.years} Sun entries into each of the twelve signs from 1950 to 2025, found to the second, plus the {SS.days.toLocaleString("en-US")} calendar days used for the change-day share. The remaining limit is the birth record. If your time or date is uncertain, the sign is only as reliable as the record, which is why the calculator shows both signs and the change moment instead of guessing.</p>
      </section>
    </>
  );
}
