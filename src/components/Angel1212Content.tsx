import Link from "next/link";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const A = "underline underline-offset-4";
const UL = "mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";
const OL = "mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";

export const FAQ_1212: { q: string; a: string }[] = [
  { q: "What does 1212 mean as an angel number?", a: "1212 is read as a sign of support and steady progress: step forward (1), then pause and connect (2), and repeat. It is often described as encouragement to keep going, stay positive and pay attention to the people around you." },
  { q: "What does it mean when you see 12:12?", a: "Seeing 12:12 on a clock is read the same way as 1212: a midday or midnight reminder that you are supported and on track. It appears twice a day on a 12-hour clock." },
  { q: "What does 1212 mean in love?", a: "In love, 1212 is read as balance and support. Couples are encouraged to nurture the bond and solve conflicts together; singles are encouraged to be kind to themselves and stay open to new connections." },
  { q: "What does 1212 mean for twin flames?", a: "In twin flame writing, 1212 is read as harmony and progress, sometimes a step toward union. It cannot predict a reunion; the steadier reading is to keep your own rhythm of growth." },
  { q: "What does 1212 mean in the Bible?", a: "The number 1212 does not appear in the Bible, but readers often point to Romans 12:12, 'Be joyful in hope, patient in affliction, faithful in prayer', and Luke 12:12 on the Holy Spirit teaching you what to say. The number 12 itself is important: 12 tribes of Israel and 12 apostles." },
  { q: "Is 1212 a warning?", a: "Generally no. Writers describe it as encouragement rather than a warning, though it can be a nudge to listen to a gut feeling about a relationship or situation." },
  { q: "What does 1212 mean for career and money?", a: "For career, 1212 is read as steady progress and teamwork: keep taking the next step and lean on good collaborators. For money it points to balance between earning and saving. It is not a prediction of a windfall." },
  { q: "Why do I keep seeing 1212?", a: "12:12 appears twice a day on a 12-hour clock, 12 December is a date, and 1212 is one of the most common four-digit PINs. Once a number feels meaningful, you notice it more." },
  { q: "What is the connection between 1212 and astrology?", a: "Western astrology is built on twelves: 12 zodiac signs and 12 houses in the birth chart. That is why many astrologers read 1212 as a sign of the full cycle of life and personal wholeness." },
  { q: "What does 12/12 mean as a date?", a: "12 December is popular in spiritual circles as a '1212 portal' day for intentions and reflection. Practically, it is also the last double-number date of the year before 12/31." },
  { q: "What is the difference between 1212 and 1221?", a: "1212 alternates action and reflection, like steps. 1221 is a mirror (a palindrome) and is read as balance returning to its starting point, often in relationships." },
  { q: "What is the difference between 1212 and 1111?", a: "1111 is read as a wake-up call and alignment. 1212 is read as what comes after: steady, supported progress, one step and one pause at a time." },
];

export default function Angel1212Content() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "Quick answer"], ["key-facts", "Key facts"], ["numerology", "Numerology"], ["twelve", "The power of 12"], ["love", "Love"], ["twin-flame", "Twin flames"], ["career", "Career and money"],
          ["bible", "Bible"], ["why", "Why you keep seeing it"], ["compare", "1212 vs other numbers"], ["myths", "Myths"], ["what-to-do", "What to do"], ["faq", "FAQ"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>What does 1212 mean? The short answer</h2>
        <p className={P}>
          Angel number 1212 is read as a sign of support and steady progress. It alternates 1, the number of action and new beginnings, with 2, the number of trust, partnership and receiving, like a series of footsteps: move forward, pause, connect, move forward again. The message is usually described as encouragement: you are supported, keep going, stay positive and look after the relationships that carry you.
        </p>
        <p className={P}>
          1212 is also unusually tied to astrology, because the whole Western zodiac is built on twelve: 12 signs, 12 houses, 12 months. This guide covers the angel number meaning in love, twin flames, career and the Bible, explains why twelve matters so much, and adds our own data on where you can see 1212.
        </p>
      </section>

      <section id="key-facts">
        <h2 className={H2}>Key facts about 1212</h2>
        <ul className={UL}>
          <li><strong>Core meaning:</strong> support, steady progress, balance between action and rest, nurturing relationships.</li>
          <li><strong>Numerology:</strong> 1 + 2 + 1 + 2 = 6 (home, care and responsibility), built from two 12s.</li>
          <li><strong>On a clock:</strong> 12:12, twice a day on a 12-hour clock and once on a 24-hour clock.</li>
          <li><strong>Astrology:</strong> 12 signs and 12 houses make 12 the number of the whole chart.</li>
          <li><strong>Bible:</strong> not in the text, but Romans 12:12 and the 12 apostles are often linked to it.</li>
          <li><strong>Maths:</strong> 1212 = 12 × 101; it is also one of the most common four-digit PINs.</li>
        </ul>
      </section>

      <section id="numerology">
        <h2 className={H2}>1212 in numerology: steps, twelves and a 6</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Layer</th><th className={TH}>How it is read</th></tr></thead>
            <tbody>
              {[["1, 2, 1, 2", "Action then reflection, repeated: a rhythm rather than a single leap."], ["12 (twice)", "A complete cycle (12 months, 12 signs), doubled for emphasis."], ["1 + 2 + 1 + 2 = 6", "Home, love and responsibility: progress that supports the people you care about."], ["Magician and High Priestess", "Tarot cards 1 and 2: doing and knowing, taking turns."]].map(([a, b]) => <tr key={a} className="border-t border-white/10"><td className={TD}>{a}</td><td className={TD}>{b}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className={P}>
          Some numerologists describe 1212 less as &quot;balance&quot; and more as rhythm: the healthy alternation of pushing forward and stepping back. That is a useful way to use it. When you see 1212, ask which half of the rhythm you are neglecting: are you all action and no rest, or all reflection and no action? For a card-based look at that question, try the <Link className={A} href="/tarot">tarot reading</Link>.
        </p>
      </section>

      <section id="twelve">
        <h2 className={H2}>Why twelve matters: the zodiac, the year and the chart</h2>
        <p className={P}>
          Twelve is one of the most important numbers in Western culture, and astrology is its clearest example. The tropical zodiac divides the sky into 12 signs of 30 degrees each, from Aries to Pisces, and the birth chart is divided into 12 houses that cover every area of life, from self and money to career, friendship and the hidden world. There are 12 months in the year and roughly 12 lunar cycles in it.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Twelve in practice</th><th className={TH}>What it covers</th></tr></thead>
            <tbody>
              {[["12 zodiac signs", "Aries to Pisces, the full cycle of the Sun through the year"], ["12 houses", "Every life area in the birth chart, from 1st (self) to 12th (rest and the unseen)"], ["12 months", "The calendar year"], ["12 hours", "Each half of a 12-hour clock day"], ["12 apostles, 12 tribes", "The number of completeness in the Bible"]].map(([a, b]) => <tr key={a} className="border-t border-white/10"><td className={TD}>{a}</td><td className={TD}>{b}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className={P}>
          So 1212 is read by many astrologers as a sign of wholeness: all twelve parts of your chart working together. If you want to see how your own twelve houses are filled, the <Link className={A} href="/house-calculator">house calculator</Link> and the full <Link className={A} href="/birth-chart">birth chart</Link> show it.
        </p>
      </section>

      <section id="love">
        <h2 className={H2}>1212 meaning in love and relationships</h2>
        <h3 className={H3}>If you are in a relationship</h3>
        <p className={P}>
          1212 is read as a sign that the relationship can deepen. It asks you to nurture the bond: listen, resolve lingering conflicts and support each other&apos;s goals. Because its digits add to 6, the number of home, it often comes up around moving in, family plans or simply making daily life together feel good.
        </p>
        <h3 className={H3}>If you are single</h3>
        <p className={P}>
          For singles, 1212 is read as a call for self-compassion first, then openness. Look after yourself, keep your rhythm, and let new connections come through friends and community.
        </p>
        <h3 className={H3}>Seeing 1212 when thinking of someone</h3>
        <p className={P}>
          If 1212 appears with a particular person in mind, it is read as a prompt to support that connection: reach out, check in or mend something. It cannot reveal their feelings. For a chart-based look, try the <Link className={A} href="/compatibility-calculator">compatibility calculator</Link>.
        </p>
      </section>

      <section id="twin-flame">
        <h2 className={H2}>1212 twin flame meaning</h2>
        <p className={P}>
          In twin flame writing, 1212 is read as harmony and progress: the connection moving forward step by step rather than in dramatic leaps. During a separation it is read as a sign to keep your own rhythm of healing.
        </p>
        <p className={P}>
          The twin flame idea comes from modern spiritual writing, not psychology, and no number can promise a reunion. The healthiest reading of 1212 is the one in its digits: steady steps, with care for yourself and others along the way.
        </p>
      </section>

      <section id="career">
        <h2 className={H2}>1212 meaning for career and money</h2>
        <p className={P}>
          <strong>Career:</strong> 1212 is read as steady progress through teamwork. Keep taking the next practical step, ask for help where you need it and support the people you work with. It is a sign to keep going, not to leap.
        </p>
        <p className={P}>
          <strong>Money:</strong> the money reading is about balance between earning and saving, and between spending on yourself and on others. It is not a prediction of a windfall, and big money decisions should rest on facts and, where needed, qualified advice.
        </p>
      </section>

      <section id="bible">
        <h2 className={H2}>1212 in the Bible</h2>
        <p className={P}>
          The number 1212 does not appear in the Bible, but two verses with the reference 12:12 are often linked to it. Romans 12:12 reads &quot;Be joyful in hope, patient in affliction, faithful in prayer&quot;, a near-perfect summary of 1212&apos;s steady, hopeful message. Luke 12:12 says the Holy Spirit will teach you at that time what you should say, which readers take as reassurance not to worry about the future.
        </p>
        <p className={P}>
          The number 12 itself runs through Scripture as a symbol of God&apos;s people and completeness: the 12 tribes of Israel, the 12 apostles and the 12 gates of the new Jerusalem in Revelation 21. Linking the angel number to these is interpretation rather than something the Bible states, and some Christian teachers caution against treating numbers as personal signs.
        </p>
      </section>

      <section id="why">
        <h2 className={H2}>Why you keep seeing 1212 (our clock data)</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Where</th><th className={TH}>How often 1212 shows up</th></tr></thead>
            <tbody>
              {[["12-hour clock", "2 minutes a day: 12:12 just after noon and just after midnight"], ["24-hour clock", "1 minute a day: 12:12"], ["Dates", "12 December (12/12) every year"], ["PINs and codes", "1212 is one of the most common four-digit PINs"], ["Prices and invoices", "Amounts such as $12.12 or $1,212"]].map(([a, b]) => <tr key={a} className="border-t border-white/10"><td className={TD}>{a}</td><td className={TD}>{b}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className={P}>
          12:12 falls just after lunchtime begins, when many people glance at their phones, and just after midnight, when night owls are scrolling. Lists of the most common four-digit PINs also put 1212 near the top, because alternating patterns are easy to remember, so if 1212 is your PIN, consider changing it. Add the frequency illusion and the pattern makes sense, without taking away personal meaning.
        </p>
      </section>

      <section id="compare">
        <h2 className={H2}>1212 vs 1111, 1221, 1010 and 1234</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Number</th><th className={TH}>Digit sum</th><th className={TH}>Usual reading</th></tr></thead>
            <tbody>
              {[["1212", "6", "Steady, supported steps; care for others"], ["1111", "4", "A wake-up call and alignment"], ["1221", "6", "A mirror: balance returning, often in love"], ["1010", "2", "A restart powered by your choices"], ["1234", "10, then 1", "Progress in clear stages"]].map(([a, b, c]) => <tr key={a} className="border-t border-white/10"><td className={TD}>{a}</td><td className={TD}>{b}</td><td className={TD}>{c}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className={P}>
          A simple way to read them together: <Link className={A} href="/angel-numbers/1111">1111</Link> wakes you up, <Link className={A} href="/angel-numbers/1010">1010</Link> asks you to choose, 1212 keeps you moving with support, and <Link className={A} href="/angel-numbers/1234">1234</Link> lays out the steps.
        </p>
      </section>

      <section id="myths">
        <h2 className={H2}>Common myths about 1212</h2>
        <ul className={UL}>
          <li><strong>&quot;1212 means a relationship is ending.&quot;</strong> The traditional reading is the opposite: 1212 is about nurturing connections and supporting the people around you, not losing them.</li>
          <li><strong>&quot;1212 guarantees a twin flame reunion.&quot;</strong> No number can predict another person&apos;s choices. The dependable part of the message is about your own steady progress.</li>
          <li><strong>&quot;12/12 is a portal that changes your life overnight.&quot;</strong> Many people enjoy 12 December as a day for intentions, and that can be a good habit. But change still comes from what you do on the other 364 days.</li>
          <li><strong>&quot;1212 is the same as 1221.&quot;</strong> They share digits and the same total of 6, but 1212 alternates like footsteps while 1221 mirrors itself, so they are read differently.</li>
          <li><strong>&quot;You need to buy something to work with 1212.&quot;</strong> You do not. A pause, a kind message and one practical step are all the number asks for.</li>
        </ul>
        <p className={P}>
          The most useful way to treat 1212 is as a check-in: am I moving at a pace I can keep, and who could use my support right now?
        </p>
      </section>

      <section id="what-to-do">
        <h2 className={H2}>What to do when you see 1212</h2>
        <ol className={OL}>
          <li><strong>Pause</strong> and notice which part of your life was on your mind.</li>
          <li><strong>Check your rhythm</strong>: do you need more action or more rest right now?</li>
          <li><strong>Support someone</strong>: send the message, offer the help, mend the small rift.</li>
          <li><strong>Take the next practical step</strong> on a goal, however small.</li>
          <li><strong>Log it</strong> with the date and context to see what it lines up with over a few weeks.</li>
        </ol>
        <p className={P}>
          If a dream keeps coming back alongside the number, try the <Link className={A} href="/dream">dream interpreter</Link>, or ask a question about your chart with <Link className={A} href="/ask">Ask the orb</Link>.
        </p>
      </section>

      <section id="faq">
        <h2 className={H2}>1212 angel number FAQ</h2>
        <div className="mt-4 space-y-3">
          {FAQ_1212.map((f) => <details key={f.q} className="glass p-5"><summary className="cursor-pointer font-display text-lg">{f.q}</summary><p className="mt-2 leading-[1.8] text-[#d8d3e6]">{f.a}</p></details>)}
        </div>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          Clock checks cover all 720 distinct 12-hour times and all 1,440 24-hour times written with a leading zero. PIN rankings come from published analyses of leaked four-digit PINs. Angel number meanings are traditional interpretations offered for reflection and entertainment; religious meanings are summarised from Scripture and published commentary and vary between traditions.
        </p>
      </section>
    </div>
  );
}
