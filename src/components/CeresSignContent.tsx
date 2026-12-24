import Link from "next/link";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const A = "underline underline-offset-4";
const UL = "mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";
const OL = "mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";

// sign, how you give care, what feeds you, when it tips over
const SIGNS: [string, string, string, string][] = [
  ["Aries", "You act. You drive over, fix it and cheer them on", "Room to do things your way, and someone who believes in you", "You push people who only needed company"],
  ["Taurus", "With food, touch and steady presence", "Comfort, routine and enough money in the bank", "You hold on too tightly, or give things instead of time"],
  ["Gemini", "By talking it through, sending articles, making them laugh", "Conversation and curiosity", "You explain feelings away"],
  ["Cancer", "By making a home for people. You remember what they like", "Belonging, family rituals, being looked after without asking", "You care for everyone and then feel forgotten"],
  ["Leo", "With warmth, praise and celebration", "Being seen and appreciated out loud", "You need thanks more than you admit"],
  ["Virgo", "With practical help. You notice what needs doing", "Being useful, and a calm, ordered day", "Help starts to sound like criticism"],
  ["Libra", "By listening, keeping the peace, making things beautiful", "Company, fairness and good manners", "You keep others comfortable at your own expense"],
  ["Scorpio", "By staying when it gets hard. You can sit with grief", "Loyalty and total honesty", "Protection turns into control"],
  ["Sagittarius", "By encouraging people to go and see for themselves", "Freedom, travel, a sense of meaning", "You leave when someone needed you to stay"],
  ["Capricorn", "By being reliable. You provide and you plan", "Respect, structure and visible progress", "Care becomes duty, and you forget to be soft"],
  ["Aquarius", "As a friend. You give people space to be odd", "Acceptance, and a group that gets you", "You help humanity and miss the person next to you"],
  ["Pisces", "With empathy. You feel what they feel", "Quiet, music, sleep, water", "You absorb everyone and burn out"],
];

const SEP: [string, string, string][] = [
  ["Same sign as your Sun", "11.2%", "Never"], ["1 sign away", "21.9%", "Never"], ["2 signs away", "19.7%", "Never"], ["3 signs away", "16.8%", "Never"],
  ["4 signs away", "13.4%", "33%"], ["5 signs away", "11.9%", "98%"], ["Opposite your Sun", "5.1%", "Always"],
];

const LOSS: [string, string, string, string][] = [
  ["Fire", "Aries, Leo, Sagittarius", "Gets busy. New plans, new places, sometimes anger", "Company while you slow down"],
  ["Earth", "Taurus, Virgo, Capricorn", "Carries on. Keeps the belongings and the routine, says little", "Practical help, and permission to stop coping"],
  ["Air", "Gemini, Libra, Aquarius", "Talks, writes and explains it, and may skip the feeling", "Someone who listens without offering an answer"],
  ["Water", "Cancer, Scorpio, Pisces", "Feels all of it, for a long time, often in private", "A ritual, and somebody who checks on you later"],
];

// age of a parent at the child's birth, chance of the same Ceres sign
const PARENT: [string, string][] = [
  ["18", "30%"], ["22 or 23", "26 to 28%"], ["27", "29%"], ["32", "30%"], ["36", "30%"], ["41", "29%"], ["31 or 37", "9 to 13%"], ["Any other age from 19 to 40", "Under 1%"],
];

const HOUSES: [string, string][] = [
  ["1st", "People come to you for comfort, often before they know you"], ["2nd", "Care is tied to money, food and things that last"], ["3rd", "You look after siblings and neighbours, and nurture with words"], ["4th", "Home is where you give and need the most"],
  ["5th", "Children, play and creative work feed you"], ["6th", "Daily care: work, routines, animals"], ["7th", "You nurture through partnership, and must watch the balance"], ["8th", "You are steady in crisis, loss and shared trouble"],
  ["9th", "You feed people with ideas, teaching and travel"], ["10th", "Caring is part of your public role or career"], ["11th", "Friends and causes are your family"], ["12th", "You care behind the scenes and may hide your own needs"],
];

const YEARS: [string, string, string][] = [
  ["1960", "Capricorn", "Aquarius 22 Feb, Pisces 24 Dec"],
  ["1961", "Pisces", "Aries 15 Mar, Taurus 31 May"],
  ["1962", "Taurus", "Gemini 24 Mar, Cancer 7 Jun, Leo 15 Aug, Virgo 28 Oct"],
  ["1963", "Virgo", "Libra 29 Jul, Scorpio 9 Oct, Sagittarius 17 Dec"],
  ["1964", "Sagittarius", "Capricorn 11 Mar, Sagittarius 21 Jun, Capricorn 2 Oct, Aquarius 31 Dec"],
  ["1965", "Aquarius", "Pisces 18 Mar, Aries 26 Jun, Pisces 28 Aug"],
  ["1966", "Pisces", "Aries 14 Jan, Taurus 7 Apr, Gemini 20 Jun, Cancer 16 Sep, Gemini 22 Dec"],
  ["1967", "Gemini", "Cancer 28 Mar, Leo 18 Jun, Virgo 24 Aug, Libra 29 Oct"],
  ["1968", "Libra", "Scorpio 18 Jan, Libra 16 Apr, Scorpio 27 Jul, Sagittarius 22 Oct"],
  ["1969", "Sagittarius", "Capricorn 4 Jan, Aquarius 27 Mar, Capricorn 19 Aug, Aquarius 16 Oct"],
  ["1970", "Aquarius", "Pisces 24 Jan, Aries 11 Apr, Taurus 10 Jul, Aries 27 Oct"],
  ["1971", "Aries", "Taurus 29 Jan, Gemini 26 Apr, Cancer 6 Jul, Leo 18 Sep"],
  ["1972", "Leo", "Virgo 20 Jun, Libra 31 Aug, Scorpio 6 Nov"],
  ["1973", "Scorpio", "Sagittarius 18 Jan, Capricorn 11 Nov"],
  ["1974", "Capricorn", "Aquarius 27 Jan, Pisces 19 Apr"],
  ["1975", "Pisces", "Aries 17 Feb, Taurus 4 May, Gemini 25 Jul"],
  ["1976", "Gemini", "Cancer 9 May, Leo 18 Jul, Virgo 24 Sep, Libra 9 Dec"],
  ["1977", "Libra", "Virgo 12 Apr, Libra 8 Jun, Scorpio 10 Sep, Sagittarius 21 Nov"],
  ["1978", "Sagittarius", "Capricorn 2 Feb, Aquarius 3 Dec"],
  ["1979", "Aquarius", "Pisces 20 Feb, Aries 12 May"],
  ["1980", "Aries", "Taurus 10 Mar, Gemini 24 May, Cancer 7 Aug"],
  ["1981", "Cancer", "Leo 15 May, Virgo 27 Jul, Libra 1 Oct, Scorpio 9 Dec"],
  ["1982", "Scorpio", "Sagittarius 22 Sep, Capricorn 10 Dec"],
  ["1983", "Capricorn", "Aquarius 24 Feb, Pisces 27 Dec"],
  ["1984", "Pisces", "Aries 16 Mar, Taurus 2 Jun"],
  ["1985", "Taurus", "Gemini 27 Mar, Cancer 9 Jun, Leo 18 Aug, Virgo 31 Oct"],
  ["1986", "Virgo", "Libra 1 Aug, Scorpio 11 Oct, Sagittarius 19 Dec"],
  ["1987", "Sagittarius", "Capricorn 16 Mar, Sagittarius 14 Jun, Capricorn 6 Oct"],
  ["1988", "Capricorn", "Aquarius 2 Jan, Pisces 19 Mar, Aries 2 Jul, Pisces 19 Aug"],
  ["1989", "Pisces", "Aries 16 Jan, Taurus 8 Apr, Gemini 22 Jun, Cancer 21 Sep, Gemini 13 Dec"],
  ["1990", "Gemini", "Cancer 1 Apr, Leo 20 Jun, Virgo 26 Aug, Libra 1 Nov"],
  ["1991", "Libra", "Scorpio 26 Jan, Libra 4 Apr, Scorpio 3 Aug, Sagittarius 26 Oct"],
  ["1992", "Sagittarius", "Capricorn 7 Jan, Aquarius 30 Mar, Capricorn 10 Aug, Aquarius 22 Oct"],
  ["1993", "Aquarius", "Pisces 26 Jan, Aries 13 Apr, Taurus 13 Jul, Aries 20 Oct"],
  ["1994", "Aries", "Taurus 2 Feb, Gemini 28 Apr, Cancer 8 Jul, Leo 21 Sep"],
  ["1995", "Leo", "Virgo 25 Jun, Libra 4 Sep, Scorpio 9 Nov"],
  ["1996", "Scorpio", "Sagittarius 22 Jan, Capricorn 13 Nov"],
  ["1997", "Capricorn", "Aquarius 28 Jan, Pisces 21 Apr, Aquarius 11 Oct, Pisces 29 Oct"],
  ["1998", "Pisces", "Aries 19 Feb, Taurus 6 May, Gemini 28 Jul"],
  ["1999", "Gemini", "Taurus 2 Jan, Gemini 30 Jan, Cancer 13 May, Leo 22 Jul, Virgo 27 Sep, Libra 15 Dec"],
  ["2000", "Libra", "Virgo 31 Mar, Libra 15 Jun, Scorpio 12 Sep, Sagittarius 22 Nov"],
  ["2001", "Sagittarius", "Capricorn 4 Feb, Aquarius 5 Dec"],
  ["2002", "Aquarius", "Pisces 22 Feb, Aries 14 May"],
  ["2003", "Aries", "Taurus 13 Mar, Gemini 27 May, Cancer 10 Aug"],
  ["2004", "Cancer", "Leo 18 May, Virgo 29 Jul, Libra 3 Oct, Scorpio 10 Dec"],
  ["2005", "Scorpio", "Sagittarius 24 Sep, Capricorn 11 Dec"],
  ["2006", "Capricorn", "Aquarius 25 Feb, Pisces 29 Dec"],
  ["2007", "Pisces", "Aries 19 Mar, Taurus 5 Jun"],
  ["2008", "Taurus", "Gemini 29 Mar, Cancer 11 Jun, Leo 19 Aug, Virgo 3 Nov"],
  ["2009", "Virgo", "Libra 3 Aug, Scorpio 12 Oct, Sagittarius 20 Dec"],
  ["2010", "Sagittarius", "Capricorn 19 Mar, Sagittarius 7 Jun, Capricorn 9 Oct"],
  ["2011", "Capricorn", "Aquarius 3 Jan, Pisces 21 Mar, Aries 11 Jul, Pisces 10 Aug"],
  ["2012", "Pisces", "Aries 19 Jan, Taurus 9 Apr, Gemini 23 Jun, Cancer 26 Sep, Gemini 4 Dec"],
];

export default function CeresSignContent() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "Quick answer"], ["by-sign", "Ceres in the 12 signs"], ["loss", "Ceres and loss"], ["family", "Parents, children, siblings"], ["moon", "Ceres or Moon?"], ["myth", "The myth"], ["stay", "How long Ceres stays"], ["table", "Ceres signs by year"], ["sun", "Ceres and your Sun"], ["houses", "Ceres by house"], ["aspects", "Ceres aspects"], ["strong", "Is my Ceres strong?"], ["synastry", "Ceres in synastry"], ["rules", "Which sign does Ceres rule?"], ["return", "Ceres return"], ["now", "Where is Ceres now?"], ["self-care", "Use your Ceres sign"], ["myths", "Myths checked"], ["method", "Method"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>What your Ceres sign means in Western astrology</h2>
        <p className={P}>
          Your Ceres sign is the zodiac sign the dwarf planet Ceres was in when you were born. It describes <strong>how you look after people, and what makes you feel looked after</strong>. Those are often the same thing: most of us give the kind of care we would like to get. Ceres also covers food, home, parenting in the widest sense, and how you cope when something you love goes away and comes back.
        </p>
        <p className={P}>We followed Ceres through every day from 1940 to 2019. Some of the results contradict what is usually written about it:</p>
        <ul className={UL}>
          <li>A typical stay in a sign is <strong>81 days</strong>, under three months. A few stays last nine or ten months.</li>
          <li>People born exactly one, two, three or four years apart <strong>never</strong> share a Ceres sign.</li>
          <li>Every birthday can have <strong>any of the 12</strong> Ceres signs. You need the year.</li>
          <li><strong>21%</strong> of people are born with Ceres retrograde, and your Sun sign nearly tells you whether you are one of them.</li>
        </ul>
      </section>

      <section id="by-sign">
        <h2 className={H2}>Ceres in the 12 signs: how you care and what you need</h2>
        <p className={P}>Find your sign with the calculator above, then read across. The third column is the one people skip, and it is the one to show your partner.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Ceres in</th><th className={TH}>How you give care</th><th className={TH}>What feeds you</th><th className={TH}>When it tips over</th></tr></thead>
            <tbody>{SIGNS.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          By element: <strong>fire</strong> cares by encouraging, <strong>earth</strong> by doing, <strong>air</strong> by listening and talking, <strong>water</strong> by feeling along. Many family arguments are two elements talking past each other. An earth parent fixes the bike and wonders why the water child is still crying.
        </p>
      </section>

      <section id="loss">
        <h2 className={H2}>Ceres and loss: how you let go</h2>
        <p className={P}>Ceres is the one body in the chart whose story is about losing someone and carrying on. Astrologers therefore read the sign for how you handle a goodbye as well: a death, a breakup, a child moving out, a friendship that fades.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[620px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Element</th><th className={TH}>Ceres in</th><th className={TH}>What you tend to do</th><th className={TH}>What helps</th></tr></thead>
            <tbody>{LOSS.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>Two people in one family can lose the same person and grieve in opposite ways. Neither is doing it wrong. If grief is not easing, a doctor or a counsellor can help in ways a chart cannot.</p>
      </section>

      <section id="family">
        <h2 className={H2}>Your Ceres, your parents and your children</h2>
        <p className={P}>
          Look up the Ceres sign of whoever raised you, then your own. The sign they had is the care they knew how to give. Yours is the care you could recognise. Where the two differ, love may have been there without arriving. We checked how often families match, and the pattern is odd:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[420px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Parent&apos;s age at the birth</th><th className={TH}>Chance of the same Ceres sign</th></tr></thead>
            <tbody>{PARENT.map((r) => <tr key={r[0]} className="border-t border-white/10">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          <strong>Siblings are even stricter.</strong> Brothers and sisters born more than eleven months and less than four years apart never share a Ceres sign. That covers most siblings, and it is a good reason why the same hug, rule or packed lunch can work for one child and miss the other completely.
        </p>
        <p className={P}>With children, use the table of signs as a list of things to try. Ask an air child what happened, bring an earth child something to eat, move about with a fire child, and simply sit down next to a water child.</p>
      </section>

      <section id="moon">
        <h2 className={H2}>Ceres or the Moon: what is the difference?</h2>
        <p className={P}>Both are linked with mothers and care, so they are easily confused. A simple way to keep them apart: the Moon is a feeling, Ceres is an action.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}></th><th className={TH}>Moon</th><th className={TH}>Ceres</th></tr></thead>
            <tbody>
              <tr className="border-t border-white/10 align-top"><td className={TD}>Question</td><td className={TD}>How do I feel, and what calms me?</td><td className={TD}>What do I do for people, and what do I need done for me?</td></tr>
              <tr className="border-t border-white/10 align-top"><td className={TD}>Speed</td><td className={TD}>A new sign every two to three days</td><td className={TD}>Usually a new sign after two to three months</td></tr>
              <tr className="border-t border-white/10 align-top"><td className={TD}>Weight in the chart</td><td className={TD}>One of the Big 3</td><td className={TD}>A finer detail</td></tr>
              <tr className="border-t border-white/10 align-top"><td className={TD}>Example</td><td className={TD}>You need to be alone when upset</td><td className={TD}>You bring soup to a sick friend</td></tr>
            </tbody>
          </table>
        </div>
        <p className={P}>Read your <Link href="/moon-sign" className={A}>Moon sign</Link> first. If Ceres is in a different element, that can explain why the help you offer is not the help you want. That is the usual situation: only one person in four has the Moon and Ceres in the same element. Someone with a Gemini Moon and a Taurus Ceres, for example, talks through their own troubles but turns up at yours with dinner.</p>
      </section>

      <section id="myth">
        <h2 className={H2}>The myth behind Ceres</h2>
        <p className={P}>
          Ceres was the Roman goddess of grain, and the word cereal comes from her name. The Greeks called her Demeter. When Pluto took her daughter Proserpina (Persephone) to the underworld, Ceres stopped caring for the earth, and nothing grew. The gods had to strike a deal: the daughter spends part of each year below and part above. Winter is the mother missing her child, and spring is the reunion.
        </p>
        <p className={P}>
          This is why astrologers give Ceres more than cooking and cuddles. She also stands for separation, shared custody, children leaving home, grief, and the fact that care continues after loss. In April, Romans honoured her with a festival, the Cerealia.
        </p>
        <p className={P}>
          In astronomy, Ceres was the first object found in the asteroid belt, by Giuseppe Piazzi on 1 January 1801. It is about 940 km across, the largest body between Mars and Jupiter, and has been classed as a dwarf planet since 2006. In a chart drawing its symbol is ⚳, a sickle for the harvest.
        </p>
      </section>

      <section id="stay">
        <h2 className={H2}>How long does Ceres stay in a sign?</h2>
        <p className={P}>
          Ceres needs 4.6 years to go round the Sun, so many guides divide by twelve and write four to five months. In the real sky that length is unusual. <strong>Two visits in three (68%) last 90 days or less</strong>. Another 13% last longer than 200 days, because Ceres turns retrograde and covers the same ground again. The shortest visit in 80 years was 18 days, and the longest was 307.
        </p>
        <p className={P}>
          Large groups therefore share a sign. Everyone born between 10 December 2004 and 24 September 2005 has Ceres in Scorpio. Nobody born exactly a year later does. The same sign on the same date only becomes likely again after <strong>23 years (96.5%)</strong> and 46 years (92%), which is why parents and children born 23 years apart so often match.
        </p>
      </section>

      <section id="table">
        <h2 className={H2}>Ceres sign table: 1960 to 2012</h2>
        <p className={P}>Start with the sign on 1 January, then follow the changes up to your birthday. Dates are in UTC, so use the calculator if you were born on or next to a change. A sign that appears twice in one year means Ceres went back into it while retrograde.</p>
        <div className="mt-4 max-h-[480px] overflow-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Year</th><th className={TH}>On 1 January</th><th className={TH}>Then moves to</th></tr></thead>
            <tbody>{YEARS.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="sun">
        <h2 className={H2}>Ceres, your Sun sign and Ceres retrograde</h2>
        <p className={P}>Unlike Mercury or Venus, Ceres can be in any sign, whatever your Sun. Count the signs between the two, the short way round, and you learn something extra:</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Your Ceres sign is</th><th className={TH}>Share of people</th><th className={TH}>Born with Ceres retrograde</th></tr></thead>
            <tbody>{SEP.map((r) => <tr key={r[0]} className="border-t border-white/10">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Ceres only appears to move backward when the Earth passes between it and the Sun, so the two must be on opposite sides of the sky. A Cancer Sun with Ceres in Capricorn always has it retrograde. A Cancer Sun with Ceres in Leo never does.
        </p>
        <p className={P}>
          Astrologers read natal Ceres retrograde as care turned inward. You may find it easier to help than to be helped, or you had to work out for yourself what being cared for feels like. It is not a sign of a bad childhood. One person in five has it.
        </p>
      </section>

      <section id="houses">
        <h2 className={H2}>Ceres in the houses</h2>
        <p className={P}>The sign shows your style of care. The house shows where it goes. You need a birth time for this part.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>House</th><th className={TH}>Where care flows</th></tr></thead>
            <tbody>{HOUSES.map((r) => <tr key={r[0]} className="border-t border-white/10">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="aspects">
        <h2 className={H2}>Ceres aspects in the birth chart</h2>
        <p className={P}>For a small body, keep the orbs small: about 3 degrees for the Sun, Moon and Ascendant, and 2 for the rest.</p>
        <ul className={UL}>
          <li><strong>Ceres and Sun:</strong> caring is part of who you are. Others see you as a parent figure.</li>
          <li><strong>Ceres and Moon:</strong> feeling and caring run together. You notice needs early, including ones that are not yours to meet.</li>
          <li><strong>Ceres and Venus:</strong> love is shown through comfort, food and beauty.</li>
          <li><strong>Ceres and Mercury:</strong> care comes as advice, reminders and lists.</li>
          <li><strong>Ceres and Mars:</strong> you defend the people you look after.</li>
          <li><strong>Ceres and Jupiter:</strong> generous, sometimes more than you can afford.</li>
          <li><strong>Ceres and Saturn:</strong> responsibility came early. Reliable, and slow to ask for help.</li>
          <li><strong>Ceres and Uranus:</strong> an unusual family, or care with plenty of distance.</li>
          <li><strong>Ceres and Neptune:</strong> you give without counting and forget where you end.</li>
          <li><strong>Ceres and Chiron:</strong> you give others what you missed.</li>
          <li><strong>Ceres and Pluto:</strong> the myth itself. Intense bonds, and strength around loss and letting go.</li>
        </ul>
        <p className={P}>For your planets and all twelve houses, use the <Link href="/birth-chart" className={A}>birth chart calculator</Link>.</p>
      </section>

      <section id="strong">
        <h2 className={H2}>Is my Ceres strong?</h2>
        <p className={P}>
          It is if Ceres sits within 3 degrees of your Sun, your Moon or one of the four angles (Ascendant, Descendant, Midheaven, IC). That is true for about <strong>one person in ten</strong>. An angle is the most common way, at 6.6%. The Sun accounts for 2.0% and the Moon for 1.8%.
        </p>
        <p className={P}>
          People with a strong Ceres are often the one others call first. Astrologers link it with nursing, teaching, cooking, farming, gardening, childcare, animals and work with the dying. The weak spot is always the same: you are so good at noticing needs that nobody thinks to ask about yours.
        </p>
        <p className={P}>
          Ceres is also linked with food, and some guides go further and read eating problems from it. We do not. A chart cannot show that, and anyone who is struggling with food deserves a doctor or someone they trust.
        </p>
      </section>

      <section id="synastry">
        <h2 className={H2}>Ceres in synastry: who takes care of whom?</h2>
        <p className={P}>
          When your Ceres touches someone&apos;s Sun, Moon, Venus or Ascendant, you want to look after them, and they usually feel it. In families and friendships this is lovely. In romance it needs an eye on balance, because a partner who is always mothered may stop feeling like a partner. Three good questions:
        </p>
        <ol className={OL}>
          <li>Is the care going both ways, or does one of you do it all?</li>
          <li>Do you give what the other person asked for, or what you would want?</li>
          <li>Can each of you say, &quot;Not now, thank you&quot;?</li>
        </ol>
        <p className={P}>
          Two people picked at random share a Ceres sign 8% of the time and an element 25% of the time. For the wider picture, use the <Link href="/compatibility-calculator" className={A}>compatibility calculator</Link>, and compare <Link href="/juno-sign" className={A}>Juno</Link> for commitment. A contact between Ceres and Saturn can feel like care with conditions, and one between Ceres and Pluto like care that wants control, so talk about those two early.
        </p>
      </section>

      <section id="rules">
        <h2 className={H2}>Which sign does Ceres rule?</h2>
        <p className={P}>
          There is no agreed answer. Ceres was found in 1801, long after the traditional rulers were fixed, and astrologers have proposed three signs. <strong>Virgo</strong> is the most common choice, because of the harvest and practical service. <strong>Taurus</strong> has supporters because of food, money and the body. <strong>Cancer</strong> is suggested because of mothering. Lists that also give Ceres an exaltation or a fall disagree with each other just as much. In this calculator Ceres rules nothing. Mercury stays the ruler of Virgo, Venus of Taurus and the Moon of Cancer.
        </p>
      </section>

      <section id="return">
        <h2 className={H2}>When is your Ceres return?</h2>
        <p className={P}>
          Ceres comes back to its birth position about every 4.6 years, though not on a fixed schedule. Seen from Earth, the first return falls between the ages of <strong>4.2 and 4.9</strong>, the second around 9.1, the third around 13.8, the fourth around 18.3 and the fifth around <strong>23</strong>. The fifth is special, because after 23 years Ceres and the Sun are both almost back where they were when you were born. About one return in seven comes as three passes instead of one.
        </p>
        <p className={P}>
          Look at the ages: starting school, the last years of childhood, leaving home. Astrologers use a Ceres return to ask who is taking care of you now, and whether the way you care for others still fits your life. The slow planets matter too. When Saturn crosses your Ceres, people often describe a time of duty, such as looking after a parent. Jupiter there is read as more help and more family, Uranus as a sudden change at home, and Pluto as a deep goodbye or a new start.
        </p>
      </section>

      <section id="now">
        <h2 className={H2}>Where is Ceres now? Ceres dates for 2026 to 2028</h2>
        <ul className={UL}>
          <li><strong>In Cancer</strong> from 12 August 2026 to 21 May 2027, one of its long visits.</li>
          <li><strong>2027:</strong> Leo from 21 May, Virgo from 1 August, Libra from 5 October, Scorpio from 13 December.</li>
          <li><strong>2028:</strong> Sagittarius from 26 September, Capricorn from 13 December.</li>
          <li><strong>Ceres retrograde:</strong> 22 November 2026 to 23 February 2027, from 24 back to 10 degrees Cancer. Next: 19 March to 24 June 2028 in Scorpio.</li>
        </ul>
        <p className={P}>
          Ceres turns retrograde about every <strong>15 months</strong> and stays that way for 13 to 15 weeks. The current one, in the sign of home and family, suits questions such as who does the caring in your house and who never gets a day off.
        </p>
        <p className={P}>
          The middle of this retrograde is <strong>7 January 2027</strong>, when Ceres stands opposite the Sun at 17 degrees Cancer. It is only back where it started, at 24 degrees, on 4 May 2027. You are most likely to notice it if you were born around 2 to 16 July, 1 to 14 January, 31 March to 14 April or 3 to 17 October, because Ceres is then on, opposite or square to your Sun.
        </p>
      </section>

      <section id="self-care">
        <h2 className={H2}>How to use your Ceres sign this week</h2>
        <ul className={UL}>
          <li><strong>Fire Ceres (Aries, Leo, Sagittarius):</strong> do one thing just because it excites you, and tell someone about it.</li>
          <li><strong>Earth Ceres (Taurus, Virgo, Capricorn):</strong> finish one small practical job that has been bothering you, then rest without earning it.</li>
          <li><strong>Air Ceres (Gemini, Libra, Aquarius):</strong> call the friend you always mean to call.</li>
          <li><strong>Water Ceres (Cancer, Scorpio, Pisces):</strong> take an evening with no one else&apos;s feelings in it.</li>
        </ul>
        <p className={P}>
          Then try it on someone else. Ask a person close to you, &quot;When did you last feel really looked after?&quot; Their answer often describes their Ceres better than any table. Caring as devotion to a task or a calling is a different asteroid: see your <Link href="/vesta-sign" className={A}>Vesta sign</Link>.
        </p>
      </section>

      <section id="myths">
        <h2 className={H2}>Ceres myths, checked</h2>
        <ul className={UL}>
          <li><strong>&quot;Ceres spends four to five months in each sign.&quot;</strong> That is the average orbit divided by twelve. Two visits in three last 90 days or less.</li>
          <li><strong>&quot;People born in the same year share a Ceres sign.&quot;</strong> Ceres changes sign about three times a year. Only the long visits cover most of a year.</li>
          <li><strong>&quot;Ceres goes retrograde every 18 months.&quot;</strong> The average gap is 467 days, a little over 15 months.</li>
          <li><strong>&quot;Ceres is only about mothers.&quot;</strong> Everyone has it. It describes care from fathers, grandparents, friends and nurses just as well.</li>
          <li><strong>&quot;Brothers and sisters close in age have the same Ceres.&quot;</strong> Not if they are between eleven months and four years apart. In 100 years of positions we found no exception.</li>
          <li><strong>&quot;Ceres shows whether you will have children.&quot;</strong> It does not. No placement does.</li>
        </ul>
        <p className={P}>There is no scientific evidence that Ceres shapes how people love. Use it as a way into a conversation that many families never have.</p>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          Positions come from the Swiss Ephemeris in the tropical zodiac. The percentages use every day from 1 January 1940 to 31 December 2019 at midnight UTC, 29,220 days, and assume births are spread evenly through the year. Lengths of stay come from 263 complete visits, and return ages from about 3,900 birth dates in that period. Family matches compare birth dates from 1940 to 1984 with a child born at each age of the parent, and the sibling result checks every day from 1930 to 2029. Strong Ceres figures use 20,000 random births in New York, London, Los Angeles and Berlin. Sign changes in the table were calculated to the minute and are shown as UTC dates.
        </p>
      </section>
    </div>
  );
}
