import Link from "next/link";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const A = "underline underline-offset-4";
const UL = "mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";
const OL = "mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";

export const FAQ_666: { q: string; a: string }[] = [
  { q: "What does 666 mean as an angel number?", a: "As an angel number, 666 is read as a call to rebalance: too much focus on worry, work or material things, and not enough on rest, love and the people around you. It is the number 6, the number of home, care and responsibility, repeated three times. It is not read as evil in angel number tradition." },
  { q: "Is 666 a bad number?", a: "It depends on context. In Christianity it is the 'number of the beast' in Revelation 13:18, which is why many people fear it. In angel number tradition it means rebalancing, in Chinese internet slang it means 'awesome', and in everyday life it is just a number on a receipt or odometer. Seeing it is not a sign that something bad will happen." },
  { q: "What does 666 mean in the Bible?", a: "Revelation 13:18 calls 666 the number of the beast and 'the number of a man'. Many scholars link it to the Roman emperor Nero, whose name in Hebrew letters adds up to 666. The number also appears neutrally in 1 Kings 10:14, as Solomon's yearly gold, and in Ezra 2:13." },
  { q: "Is the number of the beast 666 or 616?", a: "Most manuscripts give 666, but some early ones, including Papyrus 115, give 616. Both fit the Nero theory: the Greek-derived spelling of Nero Caesar in Hebrew letters totals 666, and the Latin-derived spelling totals 616." },
  { q: "What does 666 mean in love?", a: "In angel number tradition it points to an imbalance of giving and receiving. For singles it is read as a call to build self-love first; in a relationship it asks you to share the load, communicate needs and stop over-giving." },
  { q: "What does seeing 666 mean when thinking of someone?", a: "It is read as a prompt to check the balance of that connection: are you giving far more than you get, or worrying about it more than living it? It cannot tell you what the other person feels." },
  { q: "Is 666 a twin flame number?", a: "In twin flame writing it is read as a call to rebalance yourself, often during a separation: heal, rest and stop losing yourself in the connection. It is not a reunion signal. The twin flame idea comes from modern spiritual writing, so treat it as reflection." },
  { q: "What does 666 mean for money and career?", a: "It is read as a sign that money or work worries are taking up too much space. The advice is to plan from calm rather than fear, set boundaries at work and stop tying your worth to your income. It is not a prediction of loss." },
  { q: "Why do I keep seeing 666?", a: "666 never appears on a 12-hour or 24-hour clock, so sightings come from prices, odometers, scales, phone numbers and page numbers. Because the number has a strong reputation, it is very memorable when it does show up, which makes it feel more frequent than it is." },
  { q: "What does 666 mean in Chinese?", a: "In Chinese, 6 (liù) sounds like the word for 'smooth', so 666 is internet and gaming slang for 'awesome' or 'well played'. Six is generally a lucky number in Chinese culture." },
  { q: "Is 666 or 999 the devil's number?", a: "666 is the one linked with the devil in Western popular culture, because of Revelation 13:18. 999 has no such association; in angel number tradition it means completion and endings, and it is the UK emergency phone number." },
  { q: "What is 666 in numerology?", a: "Three 6s amplify care, home, responsibility and service. The digits add to 18 and then 9, the number of completion. 666 is also the sum of the numbers 1 to 36, a triangular number." },
];

export default function Angel666Content() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "Quick answer"], ["key-facts", "Key facts"], ["is-it-bad", "Is 666 bad?"], ["bible", "Bible and Revelation"], ["numerology", "Numerology"], ["love", "Love"], ["twin-flame", "Twin flames"],
          ["career", "Career and money"], ["culture", "666 around the world"], ["why", "Why you keep seeing it"], ["compare", "666 vs 999"], ["what-to-do", "What to do"], ["faq", "FAQ"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>What does 666 mean? The short answer</h2>
        <p className={P}>
          666 has two very different meanings depending on who you ask. In the Bible, Revelation 13:18 calls it &quot;the number of the beast&quot;, which is why it became a symbol of evil in Western culture. As an angel number, 666 means something gentler: a call to rebalance. It is the number 6, the number of home, care, love and responsibility, repeated three times, and it is read as a sign that worry, work or material concerns have crowded out rest, relationships and peace of mind.
        </p>
        <p className={P}>
          This guide covers both sides honestly: what Revelation actually says, why many scholars connect 666 to the emperor Nero, why some early manuscripts say 616, where else 666 appears in the Bible, what 666 means in love, twin flames, career and money in angel number tradition, why it means &quot;awesome&quot; in Chinese, and why you will never see it on a clock, using our own calculations.
        </p>
      </section>

      <section id="key-facts">
        <h2 className={H2}>Key facts about 666</h2>
        <ul className={UL}>
          <li><strong>Bible:</strong> &quot;the number of the beast&quot; and &quot;the number of a man&quot; in Revelation 13:18; also Solomon&apos;s yearly gold in 1 Kings 10:14.</li>
          <li><strong>Angel number meaning:</strong> rebalance, self-care, refocus on love and what matters.</li>
          <li><strong>Numerology:</strong> three 6s (care, home, responsibility), adding up to 18 and then 9 (completion).</li>
          <li><strong>On a clock:</strong> never. Minutes only run to 59, so 6:66 does not exist on any clock.</li>
          <li><strong>Maths:</strong> 666 is the sum of the numbers 1 to 36, and 666 = 2 × 3 × 3 × 37.</li>
          <li><strong>Culture:</strong> feared in the West, lucky slang (&quot;awesome&quot;) in China.</li>
        </ul>
      </section>

      <section id="is-it-bad">
        <h2 className={H2}>Is 666 bad? An honest answer</h2>
        <p className={P}>
          666 has a frightening reputation because of one Bible verse and centuries of films, music and folklore that built on it. But the number itself does nothing. Seeing it on a receipt, a licence plate or a page number is not a sign that something bad will happen, and many Christian writers say the same: outside the context of Revelation, 666 is just the number between 665 and 667.
        </p>
        <p className={P}>
          In angel number tradition, 666 is not a warning of evil at all. It is read as a gentle correction: you may be giving too much, worrying too much or chasing the wrong things, and it is time to come back into balance. If the number unsettles you, that reading offers a calmer way to use it: as a reminder to breathe, rest and reconnect with the people you love. If a fear of numbers like 666 is causing real distress or compulsive behaviour, that is worth talking to a doctor or therapist about.
        </p>
      </section>

      <section id="bible">
        <h2 className={H2}>666 in the Bible: Revelation 13:18, Nero and 616</h2>
        <p className={P}>
          The only place the Bible gives 666 a symbolic meaning is Revelation 13:18. It invites the reader with understanding to calculate the number of the beast, &quot;for it is the number of a man&quot;, and gives the number as six hundred and sixty-six. Revelation was written to Christians under Roman rule, and the beast passages are full of imagery about empire, worship and power.
        </p>
        <h3 className={H3}>The Nero connection</h3>
        <p className={P}>
          In the ancient world, letters doubled as numbers, so any name had a numerical value, a practice called gematria. Many scholars point out that &quot;Nero Caesar&quot;, written in Hebrew letters, adds up to 666. Nero persecuted Christians in the 60s AD and was remembered as a monster by early Christians, so a coded reference to him would make sense to the first readers. Other readers interpret 666 more broadly as any human power that sets itself up against God, or as a figure still to come.
        </p>
        <h3 className={H3}>Why some manuscripts say 616</h3>
        <p className={P}>
          Most manuscripts give 666, but some early ones, including Papyrus 115, read 616. Interestingly, the Latin-derived spelling of Nero Caesar in Hebrew letters adds up to 616, so both readings fit the Nero theory. Early Christian writers already knew about the variant; Irenaeus in the 2nd century defended 666.
        </p>
        <h3 className={H3}>Other places 666 appears</h3>
        <p className={P}>
          666 appears neutrally elsewhere in Scripture. 1 Kings 10:14 and 2 Chronicles 9:13 say the gold that came to King Solomon in one year weighed 666 talents. Ezra 2:13 lists 666 descendants of Adonikam among the exiles returning from Babylon. A common Christian reading of the symbolism is that 7 stands for completeness and 6 falls one short, so 666 represents human imperfection repeated three times.
        </p>
      </section>

      <section id="numerology">
        <h2 className={H2}>666 in numerology: three sixes and 9</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Layer</th><th className={TH}>How it is read</th></tr></thead>
            <tbody>
              {[["6 (three times)", "Home, family, love, care, responsibility and service, amplified. Also the risk of over-giving."], ["6 + 6 + 6 = 18, then 9", "Completion and compassion: a cycle of caring that needs to close or rebalance."], ["1 + 2 + 3 + ... + 36 = 666", "A triangular number. 36 is itself 6 × 6, so 666 is built from sixes."], ["DCLXVI", "In Roman numerals, 666 uses each of the first six symbols (D, C, L, X, V, I) once, in descending order."]].map(([a, b]) => <tr key={a} className="border-t border-white/10"><td className={TD}>{a}</td><td className={TD}>{b}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className={P}>
          In tarot, 6 is the Lovers, the card of choice and union, and each suit&apos;s Six card is about generosity, nostalgia, victory or moving on. In Western astrology, 6 is linked with Venus, the planet of love and harmony, and with Virgo, the sixth sign, and the <Link className={A} href="/guides/6th-house-astrology">6th house</Link> of the birth chart, which covers daily routines, work and health. That is why the angel number reading of 666 is so focused on balancing care for others with care for yourself. Your <Link className={A} href="/house-calculator">house placements</Link> and <Link className={A} href="/venus-sign">Venus sign</Link> add personal context.
        </p>
      </section>

      <section id="love">
        <h2 className={H2}>666 meaning in love and relationships</h2>
        <h3 className={H3}>If you are single</h3>
        <p className={P}>
          666 is read as a call to build self-love and heal old patterns before looking for a partner. If you tend to attract people who need looking after, 666 asks you to look for someone who can care for you in return.
        </p>
        <h3 className={H3}>If you are in a relationship</h3>
        <p className={P}>
          In a relationship, 666 points to an imbalance of giving and receiving: one person carrying the emotional load, the chores or the worry. The advice is to name what you need, share the load and put some fun and romance back alongside the responsibilities. It does not predict a breakup; it points to the pattern that can lead to one.
        </p>
        <h3 className={H3}>Seeing 666 when thinking of someone</h3>
        <p className={P}>
          If 666 appears while a particular person is on your mind, it is read as a prompt to check the balance of that connection. It does not reveal what the other person feels. For a chart-based look at a relationship, try the <Link className={A} href="/compatibility-calculator">compatibility calculator</Link>.
        </p>
        <h3 className={H3}>666 after a breakup</h3>
        <p className={P}>
          After a breakup, 666 is read as a reminder to look after yourself: rest, lean on family and friends, and rebuild before deciding anything about reconciliation.
        </p>
      </section>

      <section id="twin-flame">
        <h2 className={H2}>666 twin flame meaning</h2>
        <p className={P}>
          In twin flame writing, 666 is read as a call to rebalance rather than a sign of reunion. During a separation, it asks you to stop losing yourself in the connection and turn your care inward: healing, routines, friendships and your own goals. In union, it points to over-giving or power struggles that need to be evened out.
        </p>
        <p className={P}>
          The twin flame idea comes from modern spiritual writing and can keep people fixated on one person. The healthiest reading of 666 here is the simplest: look after yourself as well as you look after them.
        </p>
      </section>

      <section id="career">
        <h2 className={H2}>666 meaning for career and money</h2>
        <p className={P}>
          <strong>Career:</strong> 666 is read as a sign that work has taken over: long hours, constant worry, comparing yourself with others. The advice is to set boundaries, reconnect with why you do the work, and protect time for rest and family. It is not necessarily a sign to quit.
        </p>
        <p className={P}>
          <strong>Money:</strong> the money reading is about fear: anxious spending, panicked decisions or tying your self-worth to your income. Plan from calm, review your budget and separate your worth from your earnings. 666 is not a prediction of financial loss, and big financial decisions should be made on the facts and, where needed, with qualified advice.
        </p>
      </section>

      <section id="culture">
        <h2 className={H2}>666 around the world</h2>
        <ul className={UL}>
          <li><strong>China:</strong> 6 (liù) sounds like the word for &quot;smooth&quot;, so 666 is popular internet and gaming slang for &quot;awesome&quot; or &quot;well played&quot;. Six is a lucky number in Chinese culture.</li>
          <li><strong>The fear of 666</strong> has its own name: hexakosioihexekontahexaphobia.</li>
          <li><strong>US Route 666</strong> was renamed US 491 in 2003, partly because of its nickname, &quot;the Devil&apos;s Highway&quot;.</li>
          <li><strong>6/6/06:</strong> 6 June 2006 drew huge media attention as a &quot;666&quot; date.</li>
          <li><strong>Credit scores:</strong> a 666 FICO score falls in the &quot;fair&quot; range, a reminder that the number is ordinary in daily life.</li>
        </ul>
      </section>

      <section id="why">
        <h2 className={H2}>Why you keep seeing 666 (it is never on a clock)</h2>
        <p className={P}>
          Unlike 111 to 555, 666 can never appear on a clock: minutes only run to 59, so there is no 6:66, and no 24-hour time contains the digits 666 either. Every 666 sighting comes from somewhere else: prices, odometers, scales, phone numbers, page numbers and licence plates.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Where</th><th className={TH}>How often 666 shows up</th></tr></thead>
            <tbody>
              {[["12-hour or 24-hour clock", "Never"], ["Prices from $0.00 to $99.99", "19 of 10,000 amounts (0.19%), such as $6.66 or $66.60"], ["Car odometer", "The last three digits read 666 once every 1,000 miles"], ["Six-digit odometer readings", "About 0.37% contain 666 somewhere"]].map(([a, b]) => <tr key={a} className="border-t border-white/10"><td className={TD}>{a}</td><td className={TD}>{b}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className={P}>
          So 666 is genuinely uncommon. It feels frequent because it is so loaded: a $6.66 receipt is far more memorable than a $6.65 one, and once a number has a reputation you notice every instance and forget the thousands of ordinary numbers in between, the frequency illusion. None of this rules out personal meaning; it explains why 666 can seem to follow you.
        </p>
      </section>

      <section id="compare">
        <h2 className={H2}>666 vs 66, 6666, 999 and other numbers</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Number</th><th className={TH}>Digit sum</th><th className={TH}>Usual reading</th></tr></thead>
            <tbody>
              {[["66", "12, then 3", "Love and care expressed creatively"], ["666", "18, then 9", "Rebalance; care for yourself as well as others"], ["6666", "24, then 6", "The same message, louder; home and family in focus"], ["555", "15, then 6", "The stage before: change and movement"], ["777", "21, then 3", "The stage after: inner wisdom and spiritual growth"], ["999", "27, then 9", "Endings and completion, not linked to the devil"]].map(([a, b, c]) => <tr key={a} className="border-t border-white/10"><td className={TD}>{a}</td><td className={TD}>{b}</td><td className={TD}>{c}</td></tr>)}
            </tbody>
          </table>
        </div>
        <h3 className={H3}>When 666 appears with other numbers</h3>
        <ul className={UL}>
          <li><strong>111 and 666:</strong> start fresh, and bring your priorities back into balance first.</li>
          <li><strong>444 and 666:</strong> protect your foundations: rest, home and health.</li>
          <li><strong>666 and <Link className={A} href="/angel-numbers/777">777</Link>:</strong> move from worry toward reflection and inner wisdom.</li>
          <li><strong>666 and <Link className={A} href="/angel-numbers/999">999</Link>:</strong> let a draining pattern end.</li>
        </ul>
      </section>

      <section id="what-to-do">
        <h2 className={H2}>What to do when you see 666</h2>
        <ol className={OL}>
          <li><strong>Pause</strong> and notice what you were worrying about.</li>
          <li><strong>Find the imbalance</strong>: work and rest, giving and receiving, screens and sleep.</li>
          <li><strong>Make one small correction</strong> today: a boundary, an early night, a call to someone you love.</li>
          <li><strong>Let go of fear</strong>: the number cannot harm you, and you can read it as a reminder to care for yourself.</li>
          <li><strong>Log it</strong> with the date and what was on your mind, to see what it lines up with over a few weeks.</li>
        </ol>
        <p className={P}>
          If a dream keeps coming back alongside the number, try the <Link className={A} href="/dream">dream interpreter</Link>, or ask a question about your chart with <Link className={A} href="/ask">Ask the orb</Link>.
        </p>
      </section>

      <section id="faq">
        <h2 className={H2}>666 angel number FAQ</h2>
        <div className="mt-4 space-y-3">
          {FAQ_666.map((f) => <details key={f.q} className="glass p-5"><summary className="cursor-pointer font-display text-lg">{f.q}</summary><p className="mt-2 leading-[1.8] text-[#d8d3e6]">{f.a}</p></details>)}
        </div>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          Clock checks cover all 720 distinct 12-hour times and all 1,440 24-hour times written with a leading zero; none contain 666. Price counts cover every amount from $0.00 to $99.99 written without the decimal point. Odometer figures count every six-digit reading from 000000 to 999999. Angel number meanings are traditional interpretations offered for reflection and entertainment; religious meanings are summarised from Scripture and published commentary and vary between traditions.
        </p>
      </section>
    </div>
  );
}
