import Link from "next/link";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const A = "underline underline-offset-4";
const UL = "mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";
const OL = "mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";

export const FAQ_000: { q: string; a: string }[] = [
  { q: "What does 000 mean as an angel number?", a: "000 is read as a blank slate: a reset, a fresh start and a moment of pure potential before something new begins. Zero is the number before all numbers, so three zeros are read as a strong invitation to begin again, set a clear intention and trust that you are not starting alone." },
  { q: "What does 000 mean in love?", a: "In love, 000 is read as a reset. Couples are invited to start a new chapter together and drop old patterns. Singles are encouraged to get clear on what they want before choosing, rather than falling for someone's potential." },
  { q: "What does 000 mean for twin flames?", a: "In twin flame writing, 000 is read as a fresh start in the connection, or a return to wholeness on your own. It cannot predict a reunion; the healthiest reading is to begin again with yourself." },
  { q: "What does 000 mean spiritually?", a: "Spiritually, 000 is read as oneness and possibility: the circle with no beginning and no end. Many writers describe it as a sign of a spiritual reset or a quiet pause before a new phase." },
  { q: "What does 000 mean in the Bible?", a: "The Bible has no number zero; ancient Hebrew and Greek counting had no zero digit. Christian readers who look for meaning in 000 usually connect it with God as the Alpha and Omega, the beginning and the end (Revelation 22:13), but that is interpretation, not Scripture." },
  { q: "What does 000 mean for money?", a: "For money, 000 is read as a clean start: a chance to reset your budget, clear old debts or rethink how you earn. It is not a sign of loss, and it is not a prediction of a windfall either." },
  { q: "Why do I keep seeing 000?", a: "000 shows up at midnight on a 24-hour clock (00:00 to 00:09), at 10:00 and 20:00, on round prices like $10.00, and whenever an odometer rolls past a thousand. Because zero marks fresh starts, those moments feel meaningful and you remember them." },
  { q: "Is 000 a bad sign?", a: "No. 000 is read as a fresh start, not an ending or a warning. Some people find the emptiness of zero unsettling, but in angel number tradition it means potential: the space before something new is created." },
  { q: "What is 000 in Australia?", a: "Triple Zero (000) is Australia's emergency telephone number for police, fire and ambulance, introduced in 1961. If you are in Australia and in danger, call 000; 112 also works from mobiles." },
  { q: "What is the difference between 000 and 0000?", a: "Both mean a fresh start and potential. 0000 is usually read as the same message with more emphasis, often at a bigger turning point. In everyday life 0000 is also one of the most common four-digit PINs, so if yours is 0000, change it." },
  { q: "What does seeing 000 mean when thinking of someone?", a: "It is read as a prompt to see that connection with fresh eyes: what would it look like if you started from zero, without old assumptions? It cannot tell you what the other person feels." },
  { q: "What does 000 mean for manifestation?", a: "In manifestation circles, 000 is read as an open door: the slate is clean, so it is a good moment to write down one clear intention and take the first small step toward it." },
];

export default function Angel000Content() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "Quick answer"], ["key-facts", "Key facts"], ["numerology", "Numerology"], ["love", "Love"], ["twin-flame", "Twin flames"], ["career", "Career and money"],
          ["spiritual", "Spiritual and Bible"], ["zero", "The story of zero"], ["why", "Why you keep seeing it"], ["compare", "000 vs other numbers"], ["what-to-do", "What to do"], ["faq", "FAQ"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>What does 000 mean? The short answer</h2>
        <p className={P}>
          Angel number 000 is read as a blank slate. It marks a reset, a fresh start and a moment of pure potential before something new begins. Zero is the number that comes before every other number, and its shape, a closed circle, has no beginning and no end. Three zeros together are read as a strong invitation to begin again: clear out what is finished, set a clear intention and trust that you are supported as you start.
        </p>
        <p className={P}>
          000 is also Australia&apos;s emergency number, a famous moment on every odometer and one of the most common PINs in the world. This guide covers the angel number meaning in love, twin flames, career and spirituality, tells the real story of how zero reached the West, and adds our own data on where 000 actually appears.
        </p>
      </section>

      <section id="key-facts">
        <h2 className={H2}>Key facts about 000</h2>
        <ul className={UL}>
          <li><strong>Core meaning:</strong> reset, fresh start, potential, wholeness, a pause before something new.</li>
          <li><strong>Numerology:</strong> 0 + 0 + 0 = 0, the only triple number that reduces to nothing, which is why it is read as pure possibility.</li>
          <li><strong>On a clock:</strong> 12 minutes a day on a 24-hour clock (00:00 to 00:09, 10:00 and 20:00); 2 minutes a day on a 12-hour clock (10:00 twice).</li>
          <li><strong>Bible:</strong> no zero appears in Scripture; ancient counting had no zero digit.</li>
          <li><strong>Australia:</strong> Triple Zero, the national emergency number since 1961.</li>
          <li><strong>History:</strong> zero reached Europe through Fibonacci&apos;s book Liber Abaci in 1202.</li>
        </ul>
      </section>

      <section id="numerology">
        <h2 className={H2}>000 in numerology: the circle of potential</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Layer</th><th className={TH}>How it is read</th></tr></thead>
            <tbody>
              {[["0 (three times)", "Potential, wholeness, the void before creation, amplified."], ["Digit sum 0", "Nothing fixed yet: every direction is still open."], ["The circle", "No beginning and no end: oneness, cycles and eternity."], ["0 next to other digits", "An amplifier: in 1010 or 1000, the zeros strengthen the 1."]].map(([a, b]) => <tr key={a} className="border-t border-white/10"><td className={TD}>{a}</td><td className={TD}>{b}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className={P}>
          Numerologists treat 0 differently from 1 to 9. It is not a stage in the cycle but the space the cycle comes from, so it is said to amplify whatever digit stands beside it. On its own, repeated three times, it is read as possibility with nothing yet decided. In tarot, card 0 is the Fool: the traveller at the very start of the journey, stepping forward with trust and an open mind. That picture fits 000 well. For a look at the cards, try the <Link className={A} href="/tarot">tarot reading</Link>.
        </p>
      </section>

      <section id="love">
        <h2 className={H2}>000 meaning in love and relationships</h2>
        <h3 className={H3}>If you are in a relationship</h3>
        <p className={P}>
          000 is read as a chance to reset: let go of old arguments and habits and begin a new chapter together. It does not mean the relationship is ending. It means the slate can be cleaned if you both want it to be.
        </p>
        <h3 className={H3}>If you are single</h3>
        <p className={P}>
          For singles, 000 is read as a moment to decide what you actually want before you choose. A useful question many numerologists suggest: do you like this person, or only the potential you see in them? The zero is potential, so it reminds you not to fall for potential alone.
        </p>
        <h3 className={H3}>Seeing 000 when thinking of someone</h3>
        <p className={P}>
          If 000 appears while a person is on your mind, it is read as an invitation to see them with fresh eyes, without old assumptions. It cannot reveal their feelings. For a chart-based look at a connection, try the <Link className={A} href="/compatibility-calculator">compatibility calculator</Link>.
        </p>
        <h3 className={H3}>000 after a breakup</h3>
        <p className={P}>
          After a breakup, 000 is one of the gentlest numbers to see. It says the page is blank: you get to decide what is written next.
        </p>
      </section>

      <section id="twin-flame">
        <h2 className={H2}>000 twin flame meaning</h2>
        <p className={P}>
          In twin flame writing, 000 is read as a reset point. During a separation it is read as a return to wholeness on your own; in a connection it is read as a fresh start with old patterns cleared. Some writers call zero the &quot;origin point&quot; of the bond.
        </p>
        <p className={P}>
          The twin flame idea comes from modern spiritual writing, not psychology, and no number can guarantee a reunion. The healthiest reading of 000 is the simplest one: you are whole as you are, and you can begin again from there.
        </p>
      </section>

      <section id="career">
        <h2 className={H2}>000 meaning for career and money</h2>
        <p className={P}>
          <strong>Career:</strong> 000 is read as a pause before a change: a new role, a new direction or a fresh approach to the work you already do. The advice is not to grab the first option that appears. Write down what you want, ask good questions and choose deliberately.
        </p>
        <p className={P}>
          <strong>Money:</strong> the money reading is a clean start: reset your budget, clear an old debt or set up a savings habit from zero. It is not a sign of loss and not a promise of a windfall. Big financial decisions should rest on facts and, where needed, qualified advice.
        </p>
      </section>

      <section id="spiritual">
        <h2 className={H2}>000 spiritual meaning and the Bible</h2>
        <p className={P}>
          Spiritually, 000 is read as oneness: the circle that contains everything, with no edges. Many writers describe it as a sign of a spiritual reset or a quiet in-between moment, like the stillness before a new season. It is often linked with meditation, rest and listening.
        </p>
        <p className={P}>
          The Bible has no number zero. Ancient Hebrew and Greek counting systems had no zero digit, so 000 never appears in Scripture. Christian readers who look for meaning in it usually connect it with God as &quot;the Alpha and the Omega, the beginning and the end&quot; (Revelation 22:13), or with creation from nothing in Genesis 1. Those links are interpretation, not something the text states, and some Christian teachers caution against reading numbers as personal signs.
        </p>
      </section>

      <section id="zero">
        <h2 className={H2}>The story of zero (and Triple Zero)</h2>
        <p className={P}>
          Zero is younger in the West than most people think. The Roman numerals used across Europe for centuries had no zero at all. The Hindu-Arabic numerals we use today, zero included, were brought to Europe by the Italian mathematician Leonardo of Pisa, known as Fibonacci, in his 1202 book Liber Abaci. The word itself came via Arabic and Latin into Italian and eventually became &quot;zero&quot;. So every 000 you see is, in a small way, a souvenir of that journey.
        </p>
        <h3 className={H3}>Triple Zero in Australia</h3>
        <p className={P}>
          For Australian readers, 000 has a very practical meaning: it is the national emergency number for police, fire and ambulance. It was introduced in major cities in 1961 and later extended nationwide; one reason for choosing zero was that it sat next to the finger stop on rotary phones, making it easy to dial in the dark. If you are in Australia and in danger, call 000. 112 also works from mobile phones.
        </p>
        <h3 className={H3}>0000 as a PIN</h3>
        <p className={P}>
          In an analysis of 3.4 million leaked four-digit PINs by the data blog DataGenetics, 0000 was the third most common choice after 1234 and 1111. Spiritual meaning aside, if your PIN is 0000, change it.
        </p>
      </section>

      <section id="why">
        <h2 className={H2}>Why you keep seeing 000 (our clock and price data)</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Where</th><th className={TH}>How often 000 shows up</th></tr></thead>
            <tbody>
              {[["24-hour clock", "12 minutes a day: 00:00 to 00:09, 10:00 and 20:00"], ["12-hour clock", "2 minutes a day: 10:00 in the morning and evening"], ["Round prices", "Every whole ten-dollar amount: $10.00, $20.00 and so on"], ["Car odometer", "Every 1,000 miles the last three digits read 000"], ["Phones and bank cards", "0000 is one of the most common four-digit PINs"]].map(([a, b]) => <tr key={a} className="border-t border-white/10"><td className={TD}>{a}</td><td className={TD}>{b}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className={P}>
          Unlike 666 to 999, which never appear on a clock, 000 shows up most at midnight, the moment one day ends and the next begins. That timing matches its meaning perfectly, and it is also when many people are awake and reflecting. Add the frequency illusion (once a number feels meaningful, you notice it more) and it is easy to see why 000 seems to find you at turning points.
        </p>
      </section>

      <section id="compare">
        <h2 className={H2}>000 vs 0000, 111 and 999</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Number</th><th className={TH}>Usual reading</th></tr></thead>
            <tbody>
              {[["000", "A blank slate: potential before anything begins"], ["0000", "The same reset, louder, often at a bigger turning point"], ["999", "The step before: a chapter closing"], ["111", "The step after: the first action of the new chapter"], ["1010", "A fresh start with the zeros amplifying your own power"]].map(([a, b]) => <tr key={a} className="border-t border-white/10"><td className={TD}>{a}</td><td className={TD}>{b}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className={P}>
          A simple way to read the sequence: <Link className={A} href="/angel-numbers/999">999</Link> closes a chapter, 000 is the blank page, and <Link className={A} href="/angel-numbers/111">111</Link> is the first word you write. If you also see <Link className={A} href="/angel-numbers/1010">1010</Link>, the zeros are amplifying your own power to begin.
        </p>
      </section>

      <section id="what-to-do">
        <h2 className={H2}>What to do when you see 000</h2>
        <ol className={OL}>
          <li><strong>Pause</strong> and notice what you were thinking about.</li>
          <li><strong>Clear one thing</strong>: a drawer, an inbox, an old commitment you no longer want.</li>
          <li><strong>Write one intention</strong> for the new chapter in a single sentence.</li>
          <li><strong>Take the first small step</strong> toward it today.</li>
          <li><strong>Log it</strong> with the date and context to see what it lines up with over a few weeks.</li>
        </ol>
        <p className={P}>
          If a dream keeps coming back alongside the number, try the <Link className={A} href="/dream">dream interpreter</Link>, or ask a question about your chart with <Link className={A} href="/ask">Ask the orb</Link>.
        </p>
      </section>

      <section id="faq">
        <h2 className={H2}>000 angel number FAQ</h2>
        <div className="mt-4 space-y-3">
          {FAQ_000.map((f) => <details key={f.q} className="glass p-5"><summary className="cursor-pointer font-display text-lg">{f.q}</summary><p className="mt-2 leading-[1.8] text-[#d8d3e6]">{f.a}</p></details>)}
        </div>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          Clock checks cover all 720 distinct 12-hour times and all 1,440 24-hour times written with a leading zero, counting every minute whose digits contain 000. Odometer figures assume the usual six-digit display. PIN rankings come from the published DataGenetics analysis of leaked four-digit PINs. Angel number meanings are traditional interpretations offered for reflection and entertainment; religious and cultural meanings are summarised from Scripture and published sources and vary between traditions.
        </p>
      </section>
    </div>
  );
}
