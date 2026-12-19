import Link from "next/link";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const A = "underline underline-offset-4";
const UL = "mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";
const OL = "mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";

export const FAQ_777: { q: string; a: string }[] = [
  { q: "What does 777 mean as an angel number?", a: "777 is read as a sign of alignment and inner wisdom: you are on the right path, your intuition is sharp, and the quiet work you have been doing is starting to show. It is the number 7, the number of reflection, study and spiritual insight, repeated three times." },
  { q: "What does 777 mean in love?", a: "In love, 777 is read as a call for depth and honesty. Singles are encouraged to know themselves first and wait for a partner who shares their values; couples are asked to go beyond surface talk and be truthful with each other. After a breakup it points to healing and learning from what happened." },
  { q: "What does 777 mean for twin flames?", a: "In twin flame writing, 777 is read as a sign that you are aligned with your own path. During a separation it points to inner growth rather than a guaranteed reunion. The twin flame idea comes from modern spiritual writing, so treat it as reflection, not prediction." },
  { q: "Does 777 mean twin flame reunion?", a: "Some writers say so, but 777 cannot guarantee contact with a specific person. The steadier reading is that it marks your own progress: when you are whole on your own, any reunion is healthier, and if it does not come, you are still better off." },
  { q: "What does 777 mean in the Bible?", a: "The exact number 777 appears once in the Bible, in Genesis 5:31, where Noah's father Lamech lives 777 years. Seven is the biblical number of completeness, so many Christians read 777 as completeness emphasised, but Scripture itself gives 777 no special symbolic meaning." },
  { q: "Is 777 a lucky number for money?", a: "777 is famous as the jackpot symbol on slot machines, but in angel number tradition its money meaning is about wise, patient decisions and reward for real effort. It is not a sign to gamble or take financial risks. Every lottery or slot result is random." },
  { q: "What is the 777 manifestation method?", a: "Write one clear, present-tense affirmation seven times in the morning and seven times at night, for seven days in a row: 98 repetitions in total. It works best as a focus and habit tool alongside real action." },
  { q: "Why do I keep seeing 777?", a: "777 never appears on a 12-hour or 24-hour clock, so sightings come from prices, receipts, odometers, phone numbers, licence plates, flight numbers (the Boeing 777) and slot machine graphics. Because 777 is so famous as 'lucky', you notice it more than ordinary numbers." },
  { q: "What does seeing 777 mean when thinking of someone?", a: "It is read as a prompt to trust your intuition about that person: what does your gut already know? It cannot tell you what the other person feels." },
  { q: "What is the difference between 777 and 666?", a: "666 is the 'number of the beast' in Revelation 13:18, while 777 is often called its opposite, a symbol of completeness. That contrast is popular but is not taught directly in Revelation. In angel numbers, 666 means rebalancing and 777 means alignment and inner wisdom." },
  { q: "What is the difference between 777 and 7777?", a: "Both carry the 7 themes of insight and spiritual growth. 777 adds to 21 and then 3 (expression), while 7777 adds to 28, then 10, then 1 (a new beginning), so 7777 is read as the wisdom of 777 turning into a fresh start." },
  { q: "Is 777 ever a bad sign?", a: "No. Angel number tradition treats 777 as positive. The only caution writers give is not to become complacent or to read it as a promise of easy money. If a phrase about 777 makes you anxious, you can simply let it go." },
];

export default function Angel777Content() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "Quick answer"], ["key-facts", "Key facts"], ["numerology", "Numerology"], ["love", "Love"], ["twin-flame", "Twin flames"], ["bible", "Bible"],
          ["money", "Money and luck"], ["manifestation", "Manifestation"], ["why", "Why you keep seeing it"], ["compare", "777 vs other numbers"], ["what-to-do", "What to do"], ["faq", "FAQ"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>What does 777 mean? The short answer</h2>
        <p className={P}>
          Angel number 777 is read as a sign of alignment and inner wisdom. It tells you that you are on the right path, that your intuition is worth trusting, and that the quiet, inward work you have been doing (learning, reflecting, healing, practising) is starting to pay off. It is the number 7, the number of reflection, study and spiritual insight, repeated three times for emphasis.
        </p>
        <p className={P}>
          777 also carries more cultural baggage than almost any other number: it is the jackpot on a slot machine, the Boeing 777, the title of a famous occult reference book, and Lamech&apos;s age in Genesis. This guide separates those threads, covers what 777 means in love, twin flames, money and manifestation, and adds our own calculations on where you can and cannot see it.
        </p>
      </section>

      <section id="key-facts">
        <h2 className={H2}>Key facts about 777</h2>
        <ul className={UL}>
          <li><strong>Core meaning:</strong> alignment, intuition, inner wisdom, spiritual growth, reward for patient effort.</li>
          <li><strong>Numerology:</strong> three 7s (insight and study), adding up to 21 and then 3 (expression and creativity).</li>
          <li><strong>Bible:</strong> appears once, in Genesis 5:31, as the age of Noah&apos;s father Lamech.</li>
          <li><strong>On a clock:</strong> never. Minutes only run to 59, so 7:77 does not exist.</li>
          <li><strong>Maths:</strong> 777 = 7 × 111 = 3 × 7 × 37.</li>
          <li><strong>Luck:</strong> the classic slot machine jackpot, but every spin and draw is random.</li>
        </ul>
      </section>

      <section id="numerology">
        <h2 className={H2}>777 in numerology: three sevens and a 3</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Layer</th><th className={TH}>How it is read</th></tr></thead>
            <tbody>
              {[["7 (three times)", "Reflection, study, intuition, solitude and spiritual insight, amplified."], ["7 + 7 + 7 = 21, then 3", "Expression: inner wisdom ready to be shared, taught or created with."], ["7 × 111", "The new-beginning energy of 111 carried into the depth of 7."], ["7 in tarot", "The Chariot, card 7: willpower, direction and victory through focus."]].map(([a, b]) => <tr key={a} className="border-t border-white/10"><td className={TD}>{a}</td><td className={TD}>{b}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className={P}>
          Seven has been special in Western culture for thousands of years. The ancient world knew seven classical planets (Sun, Moon, Mercury, Venus, Mars, Jupiter and Saturn), and the seven days of the week are still named after them in many languages. In Western astrology, Libra is the seventh sign and the 7th house of the birth chart rules partnership and marriage, which is one reason the love reading of 777 focuses on honest, equal relationships. Your <Link className={A} href="/house-calculator">7th house placements</Link> add the personal detail.
        </p>
        <p className={P}>
          The 3 hidden in 777 changes the tone. Seven on its own can be private and inward; the 3 asks you to share what you have learned. That is why many readers describe 777 as the moment the student starts to become the teacher.
        </p>
      </section>

      <section id="love">
        <h2 className={H2}>777 meaning in love and relationships</h2>
        <h3 className={H3}>If you are single</h3>
        <p className={P}>
          777 is read as a sign to know yourself first: your values, your patterns and what you actually want. The partner who fits is described as someone who shares your depth, not just your interests. It is a sign to stop chasing and to stay open, not to stop living.
        </p>
        <h3 className={H3}>If you are in a relationship</h3>
        <p className={P}>
          For couples, 777 asks for honesty and depth: real conversations, shared growth and space for each other&apos;s inner life. If something has been left unsaid, it is read as a nudge to say it kindly. It does not mean anything is wrong; it means the relationship can go deeper.
        </p>
        <h3 className={H3}>Seeing 777 when thinking of someone</h3>
        <p className={P}>
          If 777 appears while a person is on your mind, it is read as a prompt to trust your intuition about them. Ask what your gut already knows. It cannot reveal their feelings. For a chart-based look at a connection, try the <Link className={A} href="/compatibility-calculator">compatibility calculator</Link>.
        </p>
        <h3 className={H3}>777 after a breakup</h3>
        <p className={P}>
          After a breakup, 777 points to healing and understanding. The question it asks is &quot;what did this teach me?&quot;, so that the next relationship starts from a wiser place.
        </p>
      </section>

      <section id="twin-flame">
        <h2 className={H2}>777 twin flame meaning: separation and reunion</h2>
        <p className={P}>
          In twin flame writing, 777 is among the most encouraging numbers. The grounded version of the message is about your own path: you are aligned, growing and making choices that are good for you.
        </p>
        <ul className={UL}>
          <li><strong>In separation:</strong> 777 frames distance as time for inner work: healing, building your own life and letting go of obsessive checking. Some writers promise a reunion; no number can guarantee one.</li>
          <li><strong>Near reunion:</strong> read as a sign that both people are more ready, but readiness still has to show in real behaviour.</li>
          <li><strong>In union:</strong> a call to grow together and keep the connection honest.</li>
          <li><strong>Not yet met:</strong> a sign to keep developing yourself.</li>
        </ul>
        <p className={P}>
          The twin flame idea comes from modern spiritual writing, not psychology, and it can keep people stuck waiting for one person. The healthiest reading of 777 is that something in your own life is working: notice it and keep going.
        </p>
      </section>

      <section id="bible">
        <h2 className={H2}>777 in the Bible: Lamech, sevens and 666</h2>
        <p className={P}>
          The exact number 777 appears once in Scripture. Genesis 5:31 says Lamech, the son of Methuselah and father of Noah, lived 777 years in all. The verse before it gives the arithmetic: he was 182 when Noah was born and lived 595 years after, and 182 + 595 = 777. The Greek Septuagint gives a different figure for his age, so the number is not the same in every ancient text.
        </p>
        <h3 className={H3}>Why sevens matter in Scripture</h3>
        <p className={P}>
          Seven is the biblical number of completeness. God rests on the seventh day (Genesis 2:2 to 3), Jericho falls after seven priests carry seven trumpets around the city for seven days (Joshua 6), and Revelation is built on sevens: seven churches, seals, trumpets and bowls. A different Lamech, in Genesis 4:24, boasts of being avenged seventy-seven times, and Jesus answers Peter&apos;s question about forgiveness with &quot;seventy-seven times&quot; (or &quot;seventy times seven&quot;) in Matthew 18:22, turning revenge into mercy.
        </p>
        <h3 className={H3}>Is 777 God&apos;s number?</h3>
        <p className={P}>
          Many Christians read 777 as completeness emphasised three times, and some link it to the Trinity. Others point out that the Bible never calls 777 holy or God&apos;s number, and that the popular &quot;777 versus 666&quot; contrast is not taught directly in Revelation. Some Christian teachers also caution against treating numbers as personal signs. Angel numbers come from modern spirituality, not Scripture, so the two readings sit side by side here. For the other side of the contrast, see <Link className={A} href="/angel-numbers/666">666</Link>.
        </p>
      </section>

      <section id="money">
        <h2 className={H2}>Is 777 lucky? Money, career and the jackpot myth</h2>
        <p className={P}>
          777&apos;s luck reputation comes largely from gambling. Three sevens are the classic top prize on a slot machine, and a fun dice fact adds to the mystique: the opposite faces of a standard die always add to 7 (1 and 6, 2 and 5, 3 and 4), three times over. But luck in angel number tradition is something else. Numerologists generally say 777 is about insight and earned reward, not a windfall.
        </p>
        <ul className={UL}>
          <li><strong>Money:</strong> research before you act, make patient decisions and expect results from real effort.</li>
          <li><strong>Career:</strong> a good time to study, specialise, write, teach or go deeper in your field.</li>
          <li><strong>Gambling:</strong> 777 does not change the odds. A Pick 3 bet on 7-7-7 has the same 1 in 1,000 chance as any other straight number. If gambling stops being fun, help is available, for example from the National Problem Gambling Helpline in the US or GamCare in the UK.</li>
        </ul>
        <p className={P}>
          Big financial decisions should rest on facts and, where needed, qualified advice, not on number sightings.
        </p>
      </section>

      <section id="manifestation">
        <h2 className={H2}>777 and manifestation: the 777 method</h2>
        <p className={P}>
          In manifestation circles, 777 is read as confirmation: your intentions and your inner life are lined up. The popular 777 method uses the number as a structure:
        </p>
        <ol className={OL}>
          <li><strong>Choose one intention</strong> and write it as a short, positive, present-tense sentence you can believe.</li>
          <li><strong>Write it seven times each morning</strong>, ideally soon after waking.</li>
          <li><strong>Write it seven times each evening</strong>, before bed.</li>
          <li><strong>Repeat for seven days in a row</strong>: 98 repetitions in total.</li>
          <li><strong>Act on it</strong>: take one small, real step toward the intention each day.</li>
        </ol>
        <p className={P}>
          The repetition works as a focus and habit tool: it makes you clear about what you want and keeps it in mind. It works best alongside action, not instead of it.
        </p>
      </section>

      <section id="why">
        <h2 className={H2}>Why you keep seeing 777 (it is never on a clock)</h2>
        <p className={P}>
          Like 666, 888 and 999, 777 can never appear on a digital clock. Minutes only run to 59, so there is no 7:77, and no 24-hour time contains three 7s in a row either. Every 777 sighting comes from somewhere else.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Where</th><th className={TH}>How often 777 shows up</th></tr></thead>
            <tbody>
              {[["12-hour or 24-hour clock", "Never"], ["Prices from $0.00 to $99.99", "19 of 10,000 amounts (0.19%), such as $7.77 or $77.70"], ["Car odometer", "The last three digits read 777 once every 1,000 miles"], ["Six-digit odometer readings", "About 0.37% contain 777 somewhere"], ["Other places", "Boeing 777 flights, slot machines, casino ads, phone numbers"]].map(([a, b]) => <tr key={a} className="border-t border-white/10"><td className={TD}>{a}</td><td className={TD}>{b}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className={P}>
          So 777 is genuinely uncommon in daily life. It feels frequent because it is culturally loaded: once you know it as the &quot;lucky&quot; number, you notice every one and forget the thousands of ordinary numbers in between, the frequency illusion. That does not take away personal meaning; it explains why 777 seems to find you.
        </p>
      </section>

      <section id="compare">
        <h2 className={H2}>777 vs 77, 7777, 666 and 888</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Number</th><th className={TH}>Digit sum</th><th className={TH}>Usual reading</th></tr></thead>
            <tbody>
              {[["77", "14, then 5", "Insight leading to change"], ["777", "21, then 3", "Alignment and inner wisdom, ready to be expressed"], ["7777", "28, then 10, then 1", "Wisdom turning into a new beginning"], ["666", "18, then 9", "The stage before: rebalance and self-care"], ["888", "24, then 6", "The stage after: abundance and material results"]].map(([a, b, c]) => <tr key={a} className="border-t border-white/10"><td className={TD}>{a}</td><td className={TD}>{b}</td><td className={TD}>{c}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className={P}>
          A common way to read the sequence: <Link className={A} href="/angel-numbers/666">666</Link> asks you to rebalance, 777 confirms the inner work, and <Link className={A} href="/angel-numbers/888">888</Link> shows that work becoming tangible results.
        </p>
        <h3 className={H3}>When 777 appears with other numbers</h3>
        <ul className={UL}>
          <li><strong><Link className={A} href="/angel-numbers/111">111</Link> and 777:</strong> a new start that rests on solid inner work.</li>
          <li><strong><Link className={A} href="/angel-numbers/444">444</Link> and 777:</strong> you are supported and on the right path, so keep building.</li>
          <li><strong><Link className={A} href="/angel-numbers/555">555</Link> and 777:</strong> change is coming, and you are ready for it.</li>
        </ul>
      </section>

      <section id="occult">
        <h2 className={H2}>777 in Western esoteric history</h2>
        <p className={P}>
          777 also has a place in Western esotericism. The occultist Aleister Crowley published a reference book called 777 in 1909, a set of tables linking planets, tarot cards, Hebrew letters, colours and gods. Its title is why the number turns up in discussions of the Western mystery tradition and ceremonial magic. You do not need any of that to use 777 as an angel number, but it explains why some online writers call it a &quot;magical&quot; number.
        </p>
      </section>

      <section id="what-to-do">
        <h2 className={H2}>What to do when you see 777</h2>
        <ol className={OL}>
          <li><strong>Pause</strong> and notice what you were doing or thinking about.</li>
          <li><strong>Trust your intuition</strong> on the question in front of you.</li>
          <li><strong>Keep learning</strong>: read, study, journal or meditate.</li>
          <li><strong>Share something</strong> you have learned: the 3 in 777 is about expression.</li>
          <li><strong>Log it</strong> with the date and context to see what it lines up with over a few weeks.</li>
        </ol>
        <p className={P}>
          If a dream keeps coming back alongside the number, try the <Link className={A} href="/dream">dream interpreter</Link>, or ask a question about your chart with <Link className={A} href="/ask">Ask the orb</Link>.
        </p>
      </section>

      <section id="faq">
        <h2 className={H2}>777 angel number FAQ</h2>
        <div className="mt-4 space-y-3">
          {FAQ_777.map((f) => <details key={f.q} className="glass p-5"><summary className="cursor-pointer font-display text-lg">{f.q}</summary><p className="mt-2 leading-[1.8] text-[#d8d3e6]">{f.a}</p></details>)}
        </div>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          Clock checks cover all 720 distinct 12-hour times and all 1,440 24-hour times written with a leading zero; none contain 777. Price counts cover every amount from $0.00 to $99.99 written without the decimal point. Odometer figures count every six-digit reading from 000000 to 999999. Lamech&apos;s age is checked against Genesis 5:30 to 31. Angel number meanings are traditional interpretations offered for reflection and entertainment; religious meanings are summarised from Scripture and published commentary and vary between traditions.
        </p>
      </section>
    </div>
  );
}
