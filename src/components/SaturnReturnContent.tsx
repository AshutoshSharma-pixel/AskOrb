import Link from "next/link";
import { ZODIAC } from "@/lib/zodiac";
import { SATURN_SIGN_ROWS, SATURN_YEAR_ROWS, SATURN_SIGNS } from "@/lib/saturnReturnData";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const A = "underline underline-offset-4";

const SIGN_TEXT: Record<string, string> = {
  Aries: "Saturn in Aries is the brake on a fast engine. The return tends to ask whether you act on your own initiative or only react, and whether the things you start get finished. People often use these years to launch something under their own name: a business, a training plan, a move that nobody approved in advance. Anger is part of the lesson too, because Saturn here shows where temper has been doing the work that a calm, firm refusal should do. The usual reward is stamina: you start fewer things, and you keep going with the ones you start.",
  Taurus: "Saturn in Taurus turns security into a practical project. The return puts money, possessions, the body and your sense of worth on the table, and asks what you actually own, what you spend on habit and what an hour of your work is worth. A budget you follow matters more than any large purchase, and so does charging a fair rate without apologising. Growth under this placement is slow on purpose. What it builds, whether savings, a craft, a home or a steadier relationship with your body, is meant to last for the whole 29-year cycle.",
  Gemini: "Saturn in Gemini is strict about words, learning and follow-through. The return often arrives as a push to finish the course, send the application, publish the work or have the conversation that has been postponed for years. Scattered talents tend to be sorted into one that gets daily practice and several that go back to being hobbies. Siblings, neighbours and old classmates can feature, and so can contracts and paperwork. What this placement earns is a voice other people rely on, because what you say finally matches what you do.",
  Cancer: "Saturn in Cancer starts with home and family. If you took on caring roles early, the return asks who carries that load now and how much of it is really yours. The practical side can be concrete: where home is, whose name is on the lease, whether you take on the care of a parent, how many hours family may claim. The deeper work is learning to comfort yourself without waiting for someone else to notice. A home run on those terms, even a small rented one, is what this Saturn counts as finished work.",
  Leo: "Saturn in Leo asks you to be seen for work you can stand behind. Waiting to be noticed gets this placement nowhere, so the return tends to push finished work out under your own name: a portfolio, a performance, a pitch, a book. Taking credit out loud, without false modesty or bragging, is part of the assignment. Applause matters less over time than a standard you set yourself. For some people the return also raises the question of children, having them or deciding not to, and the steady generosity that raising anyone takes.",
  Virgo: "Saturn in Virgo measures life by the ordinary Tuesday. The return looks hard at routines: working hours, sleep, meals, the check-up you keep postponing and the unpaid jobs you do for everyone else. Perfectionism is the trap to watch, because this Saturn wants a standard you can hold every week, not one you hit once and then burn out on. Handing in work that is good enough, and finished, is a skill to learn here. A craft learned properly, from bookkeeping to cooking to code, is usually what people know you for afterwards.",
  Libra: "Saturn in Libra is at its best, and its subject is agreements between two people. The return reviews what your partnerships rest on: shared plans, or only the habit of staying. Engagements, marriages, business partnerships and separations are the typical decisions, along with contracts signed with a landlord or a co-founder. The lesson is fairness that holds firm: agreeing who pays for what, saying clearly what you will not accept and keeping promises when the mood changes. A kind no, said early, spares everyone a much longer ending.",
  Scorpio: "Saturn in Scorpio deals with what is shared and what is hidden: joint money, debt, trust and control. The return often shows up as paperwork, such as a mortgage in two names, a loan to clear or an inheritance, and as a frank talk about who owes what to whom. Emotionally it asks you to stop testing people before you let yourself trust them. A secret that took real effort to keep usually weighs less once it is told to the right person. The strength this Saturn builds is the kind that no longer needs to control everyone else.",
  Sagittarius: "Saturn in Sagittarius wants beliefs that hold up in practice. The return is a common time to finish a degree, qualify in a profession, actually move abroad instead of planning it, or step away from a faith, a mentor or a political home that no longer fits. Opinions borrowed from others give way to ones you can defend. The practical side runs through exams, residence permits, licences and anything else with fixed deadlines. Teaching what you know, formally or not, can start here as well. Freedom stays the goal; this placement learns that it keeps a timetable.",
  Capricorn: "Capricorn is Saturn's own sign, so this return is felt mainly through career and standing. It often coincides with the first real authority: managing people, running a business or signing off on work that others did. The key question is whose ambitions you are carrying, your own or a parent's. Titles matter less than being the person others check with before they decide. Rest belongs on the list as well, because this Saturn likes to treat exhaustion as proof of worth. The aim is a reputation built slowly, with limits you set yourself and keep without guilt.",
  Aquarius: "Saturn in Aquarius cares about the groups you belong to and what you owe them. Friendships get tested for whether they work in both directions, and circles you only drifted into tend to fade without a scene. This is often when a role with real duties arrives in a team, a union, a club or an online community. It is also a good moment to put long-range plans on paper: savings for later life, where you want to live in ten years, which cause gets your time. Being different is welcome here; being unreliable is not.",
  Pisces: "Saturn in Pisces gives structure to a sign that has little of its own. People with this placement often take on other people's problems and call it kindness, so the return asks where helping ends and rescuing begins. It also looks at the ways you escape, from endless scrolling to drinking to sleeping through hard days, and asks for gentler habits in their place. A daily practice such as music, prayer, swimming or plain quiet gives this Saturn the container it lacks. Time alone is maintenance, not indulgence, and saying no to one more rescue is how real care starts.",
};

const HOUSES: [string, string][] = [
  ["1st house", "identity, body and how you present yourself. The return tends to rework your image and your sense of self."],
  ["2nd house", "income, spending and what you value. Expect a serious look at money habits and earning power."],
  ["3rd house", "learning, writing, short trips and siblings. Finishing studies and honest conversations are typical."],
  ["4th house", "home, family and roots. Moves, renovations and care for relatives often feature."],
  ["5th house", "creativity, romance and children. Play and love are asked to become real commitments."],
  ["6th house", "daily work, routines and health. Habits and the way you spend your weekdays get rebuilt."],
  ["7th house", "marriage, partnerships and open disputes. Commitments are made, renegotiated or ended."],
  ["8th house", "shared money, debt, intimacy and inheritance. Trust and financial honesty come under review."],
  ["9th house", "beliefs, higher education, travel and publishing. Worldview and long journeys take centre stage."],
  ["10th house", "career, reputation and public role. Authority and visible responsibility increase."],
  ["11th house", "friends, groups and long-term hopes. Your circle is sorted and goals are made concrete."],
  ["12th house", "rest, solitude and the unconscious. The return often asks for retreat, therapy or quiet work behind the scenes."],
];

export default function SaturnReturnContent() {
  const slug = (n: string) => ZODIAC.find((z) => z.name === n)?.slug ?? n.toLowerCase();
  return (
    <>
      <nav aria-label="On this page" className="no-print mt-12 flex flex-wrap gap-2 text-sm">
        {[["#ages", "Ages"], ["#how-long", "How long"], ["#right-now", "Right now"], ["#by-year", "By birth year"], ["#by-sign", "By sign"], ["#by-house", "By house"], ["#how-to-use", "How to use it"], ["#second-third", "Second and third"], ["#method", "How it is calculated"]].map(([h, l]) => (
          <a key={h} href={h} className="rounded-full border border-[var(--line)] bg-white/5 px-3.5 py-1 hover:border-white/30">{l}</a>
        ))}
      </nav>

      <section id="ages" className="mt-12" aria-label="Saturn return ages">
        <h2 className={H2}>Saturn return ages at a glance</h2>
        <p className={P}>The ages below come from our own calculation, run on 988 birth dates spread across 1900 to 1999. They show when the exact crossing of your natal Saturn degree falls, which is narrower than the years in which a return is felt.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <caption className="sr-only">Saturn return ages</caption>
            <thead><tr className="text-left text-[var(--muted)]"><th scope="col" className="py-2 pr-3 font-normal">Return</th><th scope="col" className="pr-3 font-normal">Felt years</th><th scope="col" className="pr-3 font-normal">Exact crossing, measured</th><th scope="col" className="font-normal">Main theme</th></tr></thead>
            <tbody>
              <tr className="border-t border-white/10"><td className="py-2 pr-3">First</td><td className="pr-3">27 to 31</td><td className="pr-3">28.4 to 30.4</td><td>Adult identity, work, partnership</td></tr>
              <tr className="border-t border-white/10"><td className="py-2 pr-3">Second</td><td className="pr-3">56 to 60</td><td className="pr-3">58.2 to 59.7</td><td>Legacy, role change, what to keep</td></tr>
              <tr className="border-t border-white/10"><td className="py-2 pr-3">Third</td><td className="pr-3">84 to 90</td><td className="pr-3">87.3 to 88.8</td><td>Wisdom, closure, what to pass on</td></tr>
            </tbody>
          </table>
        </div>
        <p className={P}>Notice that none of the first exact crossings in our sample came before age 28.4. If you are 27 and your calculator date is a year or two away, nothing is wrong: the build-up is real, the exact return simply has not arrived.</p>
      </section>

      <section id="how-long" className="mt-12" aria-label="How long a Saturn return lasts">
        <h2 className={H2}>How long does a Saturn return last?</h2>
        <p className={P}>That depends on what you count. The exact return, the moment transiting Saturn sits on your natal degree, is a single day, or three separate days when Saturn turns retrograde over the spot. When there are three, the gap between the first and last pass in our sample ran from 232 to 273 days, with a median of 261, so a return with a retrograde loop is a project of about eight to nine months.</p>
        <p className={P}>The wider period is longer. Saturn spends roughly two and a half years in each sign, and many astrologers count the whole stay in your natal Saturn sign as the return season, which is why people talk about a two to three year chapter. Others use a tighter orb of a few degrees either side of the exact degree. Both are legitimate readings of the same sky; the tables on this page give you the long window and the calculator gives you the exact days.</p>
      </section>

      <section id="right-now" className="mt-12" aria-label="Who is in a Saturn return now">
        <h2 className={H2}>Who is in a Saturn return right now?</h2>
        <p className={P}>As of December 2026, Saturn is in Aries. After a preview visit from May to September 2025 it came back for good in mid-February 2026 and stays until April 2028. First returns are therefore running for people born from April 1996 to early 1999, apart from a stretch in 1998 when Saturn was in Taurus. Second returns are running for people born from March 1967 to April 1969.</p>
        <p className={P}>Within that window, the exact dates depend on your degree. Saturn turned retrograde on 27 July 2026 at 14°45′ Aries and stations direct on 11 December 2026 at 7°56′ Aries. If your natal Saturn sits between those two degrees, your return has three passes, and the last one lands between January and mid-March 2027. A natal degree between 21°01′ and 27°53′ of Aries sees the same loop a year later, from August to December 2027. Dates are in UTC.</p>
        <p className={P}>Enter your birth date in the calculator above to see where you fall. If you want to see how the sky is touching your own chart today, the <Link className={A} href="/transit-calculator">transit calculator</Link> shows every current aspect, and the <Link className={A} href="/retrograde-calendar">retrograde calendar</Link> lists the stations for every planet.</p>
      </section>

      <section id="by-year" className="mt-12" aria-label="Saturn return by birth year">
        <h2 className={H2}>Saturn return by birth year</h2>
        <p className={P}>Search for your birth year to see which sign Saturn was in when you were born and the years in which it returns to that sign. Two rows appear when Saturn changed sign during your birth year. In that case, check your birth date against the sign tables further down, or let the calculator settle it.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <caption className="sr-only">First Saturn return window by birth year</caption>
            <thead><tr className="text-left text-[var(--muted)]"><th scope="col" className="py-2 pr-3 font-normal">Born in</th><th scope="col" className="pr-3 font-normal">Saturn in</th><th scope="col" className="font-normal">First return season</th></tr></thead>
            <tbody>
              {SATURN_YEAR_ROWS.map((r) => (
                <tr key={r.year} className="border-t border-white/10 align-top">
                  <td className="py-1.5 pr-3">{r.year}</td><td className="pr-3">{r.signs}</td>
                  <td>{r.first.split(" | ").map((x) => <div key={x}>{x}</div>)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-[var(--muted)]">Windows show the whole stay of Saturn in your natal sign, in tropical signs and UTC. Your exact return dates fall inside them.</p>
      </section>

      <section id="by-sign" className="mt-12" aria-label="Saturn return by sign">
        <h2 className={H2}>Saturn return by sign, with dates for every birth range</h2>
        <p className={P}>Your natal Saturn sign decides the years of your return, because Saturn has to re-enter that sign before it can reach your degree. Each table lists the birth dates that put Saturn in the sign, then the return seasons that follow. Where Saturn dipped back into an earlier sign for a few months, the birth range is split into pieces. For the meaning of each sign in your own chart, read the sign pages linked below and compare them with your <Link className={A} href="/birth-chart">birth chart</Link>.</p>
        {SATURN_SIGNS.map((s) => (
          <div key={s} className="mt-10">
            <h3 className="font-display text-xl sm:text-2xl">Saturn return in {s}</h3>
            <p className={P}>{SIGN_TEXT[s]}</p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm">
                <caption className="sr-only">Saturn return dates for Saturn in {s}</caption>
                <thead><tr className="text-left text-[var(--muted)]"><th scope="col" className="py-2 pr-3 font-normal">Born</th><th scope="col" className="pr-3 font-normal">First return</th><th scope="col" className="pr-3 font-normal">Second return</th><th scope="col" className="font-normal">Third return</th></tr></thead>
                <tbody>
                  {SATURN_SIGN_ROWS[s].map((r) => (
                    <tr key={r.born} className="border-t border-white/10 align-top">
                      <td className="py-2 pr-3">{r.born.split("; ").map((x) => <div key={x}>{x}</div>)}</td>
                      <td className="pr-3">{r.first}</td><td className="pr-3">{r.second}</td><td>{r.third}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-sm"><Link className={A} href={`/astrology/${slug(s)}`}>Read about {s}</Link></p>
          </div>
        ))}
      </section>

      <section id="by-house" className="mt-12" aria-label="Saturn return by house">
        <h2 className={H2}>Your Saturn return by house</h2>
        <p className={P}>The sign tells you how a Saturn return feels. The house tells you where it lands. You need an accurate birth time to know your natal Saturn house, and it helps to know that the house changes in the return itself, since Saturn comes back to the same sign and degree but may sit in a different house. Find yours with the <Link className={A} href="/birth-chart">free birth chart calculator</Link>, then match it below. Houses here use the whole-sign system, so the sign Saturn occupies is also its house.</p>
        <ul className="mt-4 space-y-2 leading-[1.7] text-[#d8d3e6]">
          {HOUSES.map(([h, t]) => <li key={h}><strong className="text-white">{h}:</strong> {t}</li>)}
        </ul>
      </section>

      <section id="how-to-use" className="mt-12" aria-label="How to use your Saturn return">
        <h2 className={H2}>How to use your Saturn return</h2>
        <p className={P}>A Saturn return is a review period with a deadline, not a verdict. The most useful approach is to treat the calculator dates as a calendar for decisions and keep your expectations realistic: Saturn rewards plain, sustained effort and tends to ignore dramatic gestures.</p>
        <h3 className="font-display mt-6 text-xl">Before the first pass</h3>
        <p className={P}>The review usually starts months earlier, through a job, a relationship or a city you chose years ago and have not chosen again since. Write down which of them you would pick again for a whole Saturn cycle and which you keep only out of habit. Pay debts, update your documents and book the medical check that you have been putting off.</p>
        <h3 className="font-display mt-6 text-xl">Between passes, if you have three</h3>
        <p className={P}>When Saturn turns retrograde over your degree, it is a stretch for revising, not launching. Finish, repair and test whatever the first pass raised before adding anything new. Many people find this the quietest and most useful part of the return.</p>
        <h3 className="font-display mt-6 text-xl">After the last pass</h3>
        <p className={P}>Once Saturn leaves your degree it does not return for about 29 years. Treat what you chose and kept through the passes as settled, rather than reopening it every month. If something was dropped during the loop, let it stay dropped.</p>
        <h3 className="font-display mt-6 text-xl">What is not the return</h3>
        <p className={P}>A broken phone, a delayed flight or one bad week at work. The return shows in long commitments, the ones you would still be carrying ten years from now. For a fuller walk through the themes, read our <Link className={A} href="/guides/saturn-return-astrology">Saturn return guide</Link>, and use the <Link className={A} href="/secondary-progressions-calculator">secondary progressions calculator</Link> and <Link className={A} href="/solar-return-calculator">solar return calculator</Link> to see what else is active in the same year.</p>
      </section>

      <section id="second-third" className="mt-12" aria-label="Second and third Saturn returns">
        <h2 className={H2}>The second and third Saturn returns</h2>
        <p className={P}>The second return, at about 58 to 60, asks a different question from the first. Where the first return asks whether this life is yours, the second asks which parts of what you built you keep, hand over or let go. The usual shift is one of role: from doing the work to answering for the people who do it now, as a senior colleague, a parent of adults or a grandparent. Health, retirement planning and care for older relatives are common practical themes.</p>
        <p className={P}>The number of passes can change from one return to the next, because Saturn's loop falls on different degrees each cycle. Someone can have one pass at the first return and three at the second. The third return, at about 87 to 89, is calculated by the tool as well, for those who reach it. It is traditionally read as a time of summing up and passing on what was learned.</p>
        <p className={P}>If your life is moving on a faster or slower schedule, other cycles speak to it. The <Link className={A} href="/jupiter-return-calculator">Jupiter return calculator</Link> finds the 12-year cycle of growth, the <Link className={A} href="/chiron-return-calculator">Chiron return calculator</Link> covers the cycle near age 50, and the <Link className={A} href="/north-node-return-calculator">North Node return calculator</Link> follows the 18.6-year cycle of direction.</p>
      </section>

      <section id="myths" className="mt-12" aria-label="Common mistakes">
        <h2 className={H2}>Common mistakes when working out a Saturn return</h2>
        <ul className="mt-4 list-disc space-y-3 pl-6 leading-[1.7] text-[#d8d3e6]">
          <li><strong className="text-white">Adding 29.5 years to your birthday.</strong> Saturn does not move at a steady pace, so this can miss the real return by up to a year.</li>
          <li><strong className="text-white">Confusing it with Saturn in your Sun sign.</strong> Saturn passes through every sign for everyone. Only people whose natal Saturn is in that sign have a return then.</li>
          <li><strong className="text-white">Expecting a single dramatic day.</strong> The exact crossing can be one day or three, and the felt period is much longer.</li>
          <li><strong className="text-white">Reading it as a punishment.</strong> Saturn symbolises responsibility and consequence. Many people describe the return as clarifying, and some as a relief.</li>
          <li><strong className="text-white">Using your Sun sign to find it.</strong> You need the sign and degree of Saturn at your birth, which is why a birth date is required.</li>
        </ul>
      </section>

      <section id="method" className="mt-12" aria-label="How the calculator works">
        <h2 className={H2}>How this Saturn return calculator works</h2>
        <p className={P}>The calculator reads Saturn&apos;s tropical longitude on your birth date, using noon UTC, then scans the years from age 24 to 92 in three-day steps for every moment the planet crosses that degree. Each crossing is then narrowed down by repeated halving until it is accurate to about a day. It lists every pass, marks whether Saturn was moving forward or backward, and shows your age at each one. The positions use the same Swiss Ephemeris engine as our birth chart, and the sign tables above were produced with the same method.</p>
        <p className={P}>To check the numbers, we ran the calculation on 988 birth dates, one every 37 days from 1900 to 1999. Across them, 61.4 percent of first returns had a single pass and 38.6 percent had three. For second returns the three-pass share was 59.4 percent, and for third returns 54.3 percent. These shares are specific to that sample, and they change from cycle to cycle because Saturn&apos;s loops drift across the zodiac. As a worked example, someone born on 20 March 1997 gets passes on 29 April 2026, 6 November 2026 and 13 January 2027, at ages 29.1, 29.6 and 29.8.</p>
        <p className={P}>Birth time is not needed, because Saturn moves only about a tenth of a degree in a day. A different birth hour moves each date by under a day, with passes close to a station being the exception. Birth time does matter for your natal Saturn house, which is why we point you to the birth chart for that. Astrology is offered here for reflection and entertainment and is not scientifically validated, so treat the dates as astronomy and the meanings as prompts for your own judgement.</p>
      </section>
    </>
  );
}
