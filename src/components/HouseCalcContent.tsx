import Link from "next/link";
import { HS_N, HS_ROWS, type HsRow } from "@/lib/houseData";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const A = "underline underline-offset-4";
const TH = "py-2 pr-3 font-normal";

const R = (lat: number): HsRow => HS_ROWS.find((r) => r.lat === lat) as HsRow;
const NY = R(40.7);
const EQ = R(0);
const LON = R(51.5);
const OSL = R(60);
const ARC = R(66);

const PLACE: Record<number, string> = {
  0: "Quito, Ecuador",
  25: "Miami, USA",
  34: "Los Angeles, USA",
  40.7: "New York, USA",
  51.5: "London, UK",
  55: "Glasgow, UK",
  60: "Oslo, Norway",
  63: "Trondheim, Norway",
  66: "Arctic Circle",
};

const HOUSES: [string, string, string][] = [
  ["1st", "Self, body, first impressions", "Angular. Starts at the Ascendant. How you come across and how you start things."],
  ["2nd", "Money, possessions, values", "Succedent. What you earn, own and rely on, and what you think you are worth."],
  ["3rd", "Communication, siblings, short trips", "Cadent. Speaking, writing, learning and your local surroundings."],
  ["4th", "Home, family, roots", "Angular. Starts at the Imum Coeli (IC). The private base of the chart."],
  ["5th", "Creativity, romance, play, children", "Succedent. What you enjoy making and the people you enjoy it with."],
  ["6th", "Work routines, health, service", "Cadent. Daily habits, craft and being useful."],
  ["7th", "Partnerships, contracts, open enemies", "Angular. Starts at the Descendant. Whoever stands opposite you."],
  ["8th", "Shared money, intimacy, change", "Succedent. Joint resources, trust, loss and renewal."],
  ["9th", "Travel, higher learning, belief", "Cadent. Meaning, far places, publishing and teaching."],
  ["10th", "Career, reputation, public role", "Angular. Starts at the Midheaven (MC). What you are known for."],
  ["11th", "Friends, groups, hopes", "Succedent. Communities and long-range goals."],
  ["12th", "Solitude, the unseen, rest", "Cadent. Hidden patterns, retreat, imagination and what works behind the scenes."],
];

const SYSTEMS: [string, string, string][] = [
  ["Placidus", "Time-based. Divides the time each degree takes to rise to the Ascendant, so houses vary in size.", "The default in most modern Western software. Distorts badly at high latitudes."],
  ["Whole Sign", "Sign-based. The rising sign is the whole 1st house, the next sign is the 2nd, and so on. Every house is exactly 30 degrees.", "The oldest system, used in Hellenistic astrology and revived in recent decades. Works at any latitude."],
  ["Equal House", "Starts the 1st house at the exact Ascendant degree, then adds 30 degrees per house.", "Simple and stable at any latitude, but the Midheaven floats and may not sit on the 10th cusp."],
  ["Porphyry", "Splits each quadrant between the Ascendant, IC, Descendant and Midheaven into three equal parts.", "A clean space-based compromise. Houses are equal inside a quadrant but differ between quadrants."],
  ["Koch", "Time-based, built from the Midheaven rather than the Ascendant.", "Popular in German-speaking astrology. Like Placidus, it fails near the polar circles."],
  ["Regiomontanus", "Divides the celestial equator into equal arcs and projects them to the horizon.", "A medieval system, still the standard in horary astrology."],
  ["Campanus", "Divides the prime vertical into equal arcs.", "Rare in natal work, with houses that grow lopsided at high latitudes."],
  ["Topocentric", "A modern time-based variant of the Placidus idea, with the cusps found by a different formula.", "Gives results close to Placidus with smoother behaviour at higher latitudes."],
];

const TOP: number[] = [0, 25, 34, 40.7, 51.5, 55, 60, 63, 66];

export default function HouseCalcContent() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[
          ["quick-answer", "Quick answer"],
          ["twelve", "The 12 houses"],
          ["types", "Angular, succedent, cadent"],
          ["systems", "House systems"],
          ["compare", "Placidus vs Whole Sign"],
          ["intercepted", "Interceptions"],
          ["midheaven", "Midheaven problem"],
          ["latitude", "Latitude"],
          ["choose", "Which to use"],
          ["by-hand", "Find houses by hand"],
          ["empty", "Empty houses"],
          ["birth-time", "Birth time"],
          ["method", "Method"],
        ].map(([id, t]) => (
          <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>
        ))}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>How a Western house calculator works</h2>
        <p className={P}>
          A house calculator takes your birth date, exact time and birth city, finds your Ascendant and Midheaven, and then cuts the sky into twelve sections. Each section is a house, and each house stands for an area of life. The planets in a house show where their energy is spent, and the sign on the house cusp shows the style.
        </p>
        <p className={P}>
          The important part is that there is no single way to cut the sky. Placidus, Whole Sign, Equal, Porphyry, Koch and others use different rules, and they place the same planets in different houses. In our own test of {HS_N.toLocaleString("en-US")} random births at the latitude of New York, <strong>{NY.any}% of charts had at least one planet land in a different house</strong> under Placidus than under Whole Sign. On average {NY.mean} of the ten planets moved.
        </p>
        <p className={P}>
          This calculator shows your houses in both Placidus and Whole Sign so you can see the difference for your own chart. Everything on this page is Western and tropical: the zodiac starts at the March equinox, the same as in any mainstream Western astrology software. Your Ascendant is on the <Link href="/rising-sign" className={A}>rising sign calculator</Link>, and the whole picture is on the <Link href="/birth-chart" className={A}>birth chart</Link> page.
        </p>
      </section>

      <section id="twelve">
        <h2 className={H2}>The 12 houses and what they cover</h2>
        <p className={P}>
          Signs describe a style, planets describe a drive, and houses describe the stage where it plays out. Read together, Mars in Gemini in the <Link className={A} href="/guides/6th-house-astrology">6th house</Link> is quick, talkative effort (Gemini) spent on work and routine (6th house). The same Mars in the 10th house puts that effort into career and public life.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead><tr className="border-b border-white/10 text-[#9c93bb]"><th className={TH}>House</th><th className={TH}>Themes</th><th className={TH}>Notes</th></tr></thead>
            <tbody>
              {HOUSES.map(([h, t, n]) => (
                <tr key={h} className="border-b border-white/5 align-top"><td className="py-2 pr-3">{h}</td><td className="py-2 pr-3">{t}</td><td className="py-2 pr-3 text-[#cfc6ea]">{n}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={P}>
          Each house also has a natural sign, so the 1st matches Aries, the 2nd Taurus, and so on around the wheel. That is only a teaching link. In a real chart, the sign on a house depends on your Ascendant, and the planet that rules that sign is called the house ruler. A house ruler tells you where the topic of the house gets pulled to. Your own ruling planet, the ruler of your Ascendant, is on the <Link href="/chart-ruler-calculator" className={A}>chart ruler calculator</Link>.
        </p>
      </section>

      <section id="types">
        <h2 className={H2}>Angular, succedent and cadent houses</h2>
        <p className={P}>
          Houses fall into three groups of four. <strong>Angular houses</strong> (1, 4, 7, 10) begin on the four main points of the chart: Ascendant, IC, Descendant and Midheaven. Planets here tend to be the most visible and active in your life. <strong>Succedent houses</strong> (2, 5, 8, 11) follow the angular ones and are about building, keeping and resources. <strong>Cadent houses</strong> (3, 6, 9, 12) come before the next angle and are about learning, adjusting and preparing.
        </p>
        <p className={P}>
          Counting how many planets sit in each group is a quick way to read the chart. A chart heavy in angular houses is outwardly driven. A chart heavy in cadent houses is more reflective and adaptable. The calculator above does this count for you.
        </p>
      </section>

      <section id="systems">
        <h2 className={H2}>House systems explained</h2>
        <p className={P}>
          All house systems agree on the four angles. They differ on where the cusps of the other eight houses go. There are two broad families. Time-based systems (Placidus, Koch) divide the time that points of the zodiac take to rise. Space-based systems (Whole Sign, Equal, Porphyry) divide an arc of the sky or the ecliptic directly.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead><tr className="border-b border-white/10 text-[#9c93bb]"><th className={TH}>System</th><th className={TH}>How it works</th><th className={TH}>Good to know</th></tr></thead>
            <tbody>
              {SYSTEMS.map(([s, h, g]) => (
                <tr key={s} className="border-b border-white/5 align-top"><td className="py-2 pr-3">{s}</td><td className="py-2 pr-3">{h}</td><td className="py-2 pr-3 text-[#cfc6ea]">{g}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={P}>
          For most people the useful choice is between Placidus and Whole Sign, so that is what this calculator offers and what the rest of this page measures.
        </p>
      </section>

      <section id="compare">
        <h2 className={H2}>Placidus vs Whole Sign: how much actually changes</h2>
        <p className={P}>
          Astrologers argue about which system is right, but few of them show how big the gap is. We measured it. For each latitude below we generated {HS_N.toLocaleString("en-US")} random birth moments between 1950 and 2025 with the Swiss Ephemeris, placed the ten planets from the Sun to Pluto in both systems and counted the differences.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead><tr className="border-b border-white/10 text-[#9c93bb]"><th className={TH}>Latitude</th><th className={TH}>Example</th><th className={TH}>Charts with at least 1 planet in a different house</th><th className={TH}>Planets that change (of 10)</th><th className={TH}>Sun changes house</th></tr></thead>
            <tbody>
              {TOP.map((l) => { const r = R(l); return (
                <tr key={l} className="border-b border-white/5"><td className="py-2 pr-3">{l}</td><td className="py-2 pr-3 text-[#cfc6ea]">{PLACE[l]}</td><td className="py-2 pr-3">{r.any}%</td><td className="py-2 pr-3">{r.mean}</td><td className="py-2 pr-3">{r.sun}%</td></tr>
              ); })}
            </tbody>
          </table>
        </div>
        <p className={P}>
          Three things stand out. First, even at the equator, where the two systems agree the most, about {EQ.mean.toFixed(0)} of the ten planets still change house and {EQ.any}% of charts differ somewhere. Second, the gap grows with latitude. At the latitude of London the average is {LON.mean} planets, and near the Arctic Circle it is {ARC.mean}. Third, your Sun changes house in roughly half of all charts at low latitudes and in about {OSL.sun}% at the latitude of Oslo.
        </p>
        <p className={P}>
          The practical lesson is simple. If you have only ever seen your chart in one system, a good share of the planet-in-house readings you were given may read differently in the other one. That is not a flaw in either system. It is why this page puts the two side by side.
        </p>
        <h3 className={H3}>Why planets change house</h3>
        <p className={P}>
          Under Whole Sign, house borders sit on sign borders. Under Placidus, they sit wherever the time-based division puts them. A planet in the last degrees of a sign can fall into the next Placidus house, and a planet early in a sign can fall back into the previous one. Anything within a few degrees of a cusp is a borderline case, and you should read it for both houses.
        </p>
      </section>

      <section id="intercepted">
        <h2 className={H2}>Intercepted signs and uneven houses</h2>
        <p className={P}>
          Under Placidus, a house can be so large that a whole sign hides inside it without touching a cusp. That sign is called intercepted. It is rare near the equator and common in northern Europe and Canada.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead><tr className="border-b border-white/10 text-[#9c93bb]"><th className={TH}>Latitude</th><th className={TH}>Charts with an intercepted sign</th><th className={TH}>Smallest house</th><th className={TH}>Largest house</th></tr></thead>
            <tbody>
              {TOP.map((l) => { const r = R(l); return (
                <tr key={l} className="border-b border-white/5"><td className="py-2 pr-3">{l} ({PLACE[l]})</td><td className="py-2 pr-3">{r.inter}%</td><td className="py-2 pr-3">{r.min} deg</td><td className="py-2 pr-3">{r.max} deg</td></tr>
              ); })}
            </tbody>
          </table>
        </div>
        <p className={P}>
          At New York, {NY.inter}% of Placidus charts have an intercepted sign, and houses range from {NY.min} to {NY.max} degrees. At Oslo, {OSL.inter}% of charts do and the largest house reaches {OSL.max} degrees. A house that big covers nearly three signs, which is a lot of sky for one area of life. Whole Sign never produces interceptions, because every house is exactly one sign.
        </p>
      </section>

      <section id="midheaven">
        <h2 className={H2}>The Midheaven problem in Whole Sign</h2>
        <p className={P}>
          In Placidus the Midheaven is the cusp of the 10th house by definition. In Whole Sign it is not. The 10th house is the whole sign that is tenth from your rising sign, and the Midheaven can land in the 9th, 10th or 11th.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead><tr className="border-b border-white/10 text-[#9c93bb]"><th className={TH}>Latitude</th><th className={TH}>MC in 9th</th><th className={TH}>MC in 10th</th><th className={TH}>MC in 11th</th><th className={TH}>Elsewhere</th></tr></thead>
            <tbody>
              {TOP.map((l) => { const r = R(l); return (
                <tr key={l} className="border-b border-white/5"><td className="py-2 pr-3">{l}</td><td className="py-2 pr-3">{r.mc9}%</td><td className="py-2 pr-3">{r.mc10}%</td><td className="py-2 pr-3">{r.mc11}%</td><td className="py-2 pr-3">{r.mcOther}%</td></tr>
              ); })}
            </tbody>
          </table>
        </div>
        <p className={P}>
          At New York only {NY.mc10}% of charts have the Midheaven in the Whole Sign 10th house. At London it is {LON.mc10}%. Whole Sign astrologers handle this by treating the Midheaven as a sensitive point and reading it by its own sign, separate from the <Link className={A} href="/guides/10th-house-astrology">10th house</Link>. If career is your main question, check both the 10th house and the Midheaven sign.
        </p>
        <h3 className={H3}>Planets behind the Ascendant</h3>
        <p className={P}>
          Another gap shows up around the Ascendant. Say your Ascendant is at 20 degrees Leo and you have a planet at 10 degrees Leo. Under Placidus that planet sits just before the Ascendant, so it is in the <Link className={A} href="/guides/12th-house-astrology">12th house</Link>. Under Whole Sign it is in the 1st house, because the whole of Leo is the 1st house. In our sample, roughly {NY.behind}% of charts have at least one planet in the rising sign but behind the Ascendant degree, so for about one chart in three the 1st and 12th houses read differently between the two systems.
        </p>
      </section>

      <section id="latitude">
        <h2 className={H2}>Latitude changes everything</h2>
        <p className={P}>
          Time-based systems depend on how quickly the zodiac rises, and that speed varies strongly with where you were born. Near the equator all twelve signs rise in about the same time, so Placidus houses stay close to 30 degrees each, from {EQ.min} to {EQ.max} degrees in our sample. Far north the zodiac rises unevenly, and the same system produces houses from {ARC.min} to {ARC.max} degrees near the Arctic Circle.
        </p>
        <p className={P}>
          Beyond the polar circles, some signs never rise at all, and Placidus and Koch cannot be defined in the strict sense. Software that still gives you a chart there is falling back on a different method, so check which system it names. If you were born above about 60 degrees north, Whole Sign or Equal House is the safer choice, because their houses are defined everywhere.
        </p>
      </section>

      <section id="choose">
        <h2 className={H2}>Which house system should you use?</h2>
        <p className={P}>
          There is no system that everyone accepts, so choose by purpose.
        </p>
        <p className={P}>
          <strong>Use Placidus</strong> if you read modern psychological astrology, if you want your chart to match most software and books, or if you were born at low or middle latitudes and like cusps that follow the Midheaven. <strong>Use Whole Sign</strong> if you follow Hellenistic or traditional methods, if you were born at high latitude, or if you want clean signs-as-houses and no interceptions. <strong>Use Equal House</strong> if you want the Ascendant degree to start the 1st house but need stability at any latitude.
        </p>
        <p className={P}>
          Whatever you pick, stay consistent when you learn from a teacher, book or reading, because house meanings are described using that system. When two systems disagree on a planet, read it for both houses and see which description fits your life better. Many astrologers do exactly that.
        </p>
      </section>

      <section id="by-hand">
        <h2 className={H2}>How to find your houses without a calculator</h2>
        <p className={P}>
          You can get a rough picture by hand if you know your Ascendant sign. In Whole Sign, write your rising sign as the 1st house and go through the zodiac in order: if you have Libra rising, Scorpio is the <Link className={A} href="/guides/2nd-house-astrology">2nd house</Link>, Sagittarius the 3rd, and so on. Then place each planet by its sign. This takes a few minutes and is exact for Whole Sign.
        </p>
        <p className={P}>
          On a chart wheel, the Ascendant sits at the 9 o clock position and houses count counterclockwise below the horizon line, so the 2nd house is just under the Ascendant and the 7th is opposite at 3 o clock. Placidus cannot be done by hand in a practical way, because it needs trigonometry and your exact local star time. That is the job of the calculator.
        </p>
      </section>

      <section id="empty">
        <h2 className={H2}>What an empty house means</h2>
        <p className={P}>
          An empty house is not a missing part of life. Every house has a sign on its cusp, and that sign has a ruling planet somewhere in the chart. Read the house through its ruler. If your <Link className={A} href="/guides/7th-house-astrology">7th house</Link> is empty with Taurus on the cusp, look at where Venus is placed and what it aspects, and that tells you how partnership works for you. The more planets a house holds, the more that area of life is in the foreground, but a house with no planets can still be an easy and productive one.
        </p>
        <p className={P}>
          Planets in houses also work together with <Link href="/big-3" className={A}>your Big 3</Link> and the <Link href="/natal-retrograde-calculator" className={A}>retrograde planets</Link> in your chart, which add a second layer on top of house placement.
        </p>
      </section>

      <section id="birth-time">
        <h2 className={H2}>Why your birth time matters so much</h2>
        <p className={P}>
          Houses turn once around the chart every 24 hours. Your Ascendant moves into a new sign about every two hours, and the houses move with it. A birth time that is off by an hour can change your rising sign, shift planets across house borders and move your Midheaven by about 15 degrees. Without a birth time, signs are still reliable for most planets (the Moon can change sign within a day), but houses are not.
        </p>
        <p className={P}>
          If you do not know the time, try the birth certificate, hospital records or a family member. Whether the time is printed on the certificate depends on where and when you were born, so you may need to request the long form from the registry. If the time is only approximate, use Whole Sign and read the houses with caution, because a small error is less likely to push a planet across a sign border than across a Placidus cusp.
        </p>
      </section>

      <section id="method">
        <h2 className={H2}>Method and sample size</h2>
        <p className={P}>
          Positions come from the Swiss Ephemeris, using the tropical zodiac. For each latitude in the tables we drew {HS_N.toLocaleString("en-US")} random birth moments between 1950 and 2025 at random longitudes, calculated Placidus and Whole Sign houses, and compared the house of each of the ten planets from the Sun to Pluto. Percentages are rounded to two decimal places and are accurate to roughly one percentage point. In this sample the Placidus calculation returned a result at every latitude up to 68 degrees, but the house sizes at the top of the range are extreme, so treat polar charts with care. Results describe chart geometry, not people, and say nothing about which system is more accurate for predicting events.
        </p>
      </section>
    </div>
  );
}
