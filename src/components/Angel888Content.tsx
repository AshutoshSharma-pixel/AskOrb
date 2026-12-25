import Link from "next/link";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const A = "underline underline-offset-4";
const UL = "mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";
const OL = "mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";

export const FAQ_888: { q: string; a: string }[] = [
  { q: "What does 888 mean as an angel number?", a: "888 is read as a sign of abundance and karmic return: effort you have already put in is coming back to you as results, recognition or stability. It is the number 8, the number of power, achievement and cause and effect, repeated three times. Its sideways shape, the infinity sign, adds the idea of an endless, balanced flow." },
  { q: "Does 888 mean money is coming?", a: "In angel number tradition 888 is the strongest money number, but it is read as earned reward, not a windfall: a raise, a client win, a paid-off debt or a fair price for your work. It does not predict a specific amount, and it is never a reason to gamble or take financial risks." },
  { q: "What does 888 mean in love?", a: "In love, 888 is about balance and reciprocity. In a relationship it asks whether giving and receiving are even, and it can mark a stable, committed phase. For singles it is read as a sign to value yourself and expect a partner who gives as much as they get." },
  { q: "What does 888 mean for twin flames?", a: "Twin flame writers call 888 a mirror number because it reads the same both ways. It is read as balance between the two people and, during a separation, as a sign that your own healing work is paying off. It cannot guarantee a reunion." },
  { q: "What does 888 mean in the Bible?", a: "The number 888 never appears in the Bible. Its Christian link comes from gematria: the letters of Jesus' name in Greek, Iesous, add up to 888 (10 + 8 + 200 + 70 + 400 + 200). The number 8 is also linked with new beginnings, such as circumcision on the eighth day and the eight people on Noah's ark." },
  { q: "Is 888 the number of Jesus?", a: "Some Christians call it that because Iesous adds up to 888 in Greek letter values. The idea is ancient: Irenaeus recorded it around 180 AD, and the Sibylline Oracles use it. It is a later observation about the name, not a statement in Scripture." },
  { q: "What does 888 mean in Chinese?", a: "In Mandarin, 8 (bā) sounds close to fā, part of the phrase for getting rich, so 888 (bā bā bā) suggests prosperity three times over. It is a favourite amount for red envelopes and prices. The Beijing Olympics opened at 8:08 pm on 8 August 2008." },
  { q: "Why do I keep seeing 888?", a: "888 never appears on a 12-hour or 24-hour clock, so sightings come from prices, receipts, odometers, phone numbers and licence plates. Because the number is famous for abundance, you are primed to notice it, which makes it feel more frequent than it is." },
  { q: "What does seeing 888 mean when thinking of someone?", a: "It is read as a prompt to look at the balance of that connection: is there fair give and take? It cannot tell you what the other person feels or does." },
  { q: "Can 888 be a negative sign?", a: "Not in angel number tradition. The closest thing to a warning is the karma theme: 888 reminds you that what you put out comes back, so it is a nudge toward integrity, not a threat." },
  { q: "What is the difference between 888, 777 and 999?", a: "777 is about inner wisdom and alignment, 888 is that inner work turning into tangible results, and 999 is the completion of a cycle. Read together they describe a sequence: learn, receive, release." },
  { q: "What does 88 or 888 mean in a text?", a: "In Chinese internet slang, 88 sounds like 'bye-bye', and some people type 888 for the same thing while wishing prosperity. In Western angel number circles 888 in a message usually means 'abundance is coming'. Context tells you which is meant." },
];

export default function Angel888Content() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "Quick answer"], ["key-facts", "Key facts"], ["numerology", "Numerology"], ["money", "Money and career"], ["love", "Love"], ["twin-flame", "Twin flames"],
          ["bible", "Bible and Jesus"], ["chinese", "Chinese meaning"], ["why", "Why you keep seeing it"], ["compare", "888 vs other numbers"], ["what-to-do", "What to do"], ["faq", "FAQ"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>What does 888 mean? The short answer</h2>
        <p className={P}>
          Angel number 888 is read as a sign of abundance, balance and karmic return. It says that the effort, care and integrity you have put in are coming back to you, often as practical results: money, recognition, stability or a fair exchange in a relationship. It is the number 8, the number of power, achievement and cause and effect, repeated three times. Turn an 8 on its side and you get the infinity sign, which is why 888 is also read as an endless, balanced flow of giving and receiving.
        </p>
        <p className={P}>
          888 also has two strong lives outside angel numbers. In Christianity it is the Greek number of the name Jesus, and in Chinese culture it means prosperity three times over. This guide covers all three, separates the money meaning from wishful thinking, and adds our own data on where 888 can and cannot appear.
        </p>
      </section>

      <section id="key-facts">
        <h2 className={H2}>Key facts about 888</h2>
        <ul className={UL}>
          <li><strong>Core meaning:</strong> abundance, earned reward, karmic balance, power used well.</li>
          <li><strong>Numerology:</strong> three 8s, adding up to 24 and then 6 (care, home, responsibility).</li>
          <li><strong>Bible:</strong> 888 is not in the text, but the Greek name Iesous adds up to 888.</li>
          <li><strong>Chinese:</strong> 8 sounds like prosperity, so 888 is prosperity three times.</li>
          <li><strong>On a clock:</strong> never. Minutes only run to 59, so 8:88 does not exist.</li>
          <li><strong>Maths:</strong> 888 = 8 × 111 = 24 × 37, and it reads the same backwards.</li>
        </ul>
      </section>

      <section id="numerology">
        <h2 className={H2}>888 in numerology: three eights and a 6</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Layer</th><th className={TH}>How it is read</th></tr></thead>
            <tbody>
              {[["8 (three times)", "Power, achievement, money, authority and cause and effect, amplified."], ["8 + 8 + 8 = 24, then 6", "Care and responsibility: abundance meant to support home, family and others."], ["8 on its side (∞)", "Infinity and balance: what flows out flows back."], ["888 = 8 × 111", "The fresh start of 111 carried into the material world of 8."]].map(([a, b]) => <tr key={a} className="border-t border-white/10"><td className={TD}>{a}</td><td className={TD}>{b}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className={P}>
          In Western astrology, Scorpio is the eighth sign and the 8th house of the birth chart rules shared money, debts, investments, inheritance and deep bonds. That is a close match for 888&apos;s themes of karmic return and the money other people bring into your life. In tarot, card 8 is Strength in most modern decks and Justice in the older Marseille deck: inner power on one side, cause and effect on the other. Your <Link className={A} href="/guides/8th-house-astrology">8th house placements</Link> show where these themes sit in your own chart.
        </p>
      </section>

      <section id="money">
        <h2 className={H2}>888 meaning for money and career</h2>
        <p className={P}>
          888 is the angel number most tied to money, and that is exactly where it is most often misread. In tradition it is not a lottery ticket. It is a sign that work you have already done is converting into results.
        </p>
        <ul className={UL}>
          <li><strong>Money:</strong> the classic reading is earned return: a raise, a paid invoice, a cleared debt, a fair price for your skills. The advice is practical: send the invoice, review your budget, ask for what you are worth.</li>
          <li><strong>Career:</strong> recognition, leadership and stepping into authority. 888 is read as a good time to take responsibility and lead.</li>
          <li><strong>Karma:</strong> the 8 is cause and effect, so 888 also warns against cutting corners. What you build honestly lasts.</li>
          <li><strong>Gambling:</strong> 888 does not change any odds. If betting stops being fun, help is available, for example from the National Problem Gambling Helpline in the US or GamCare in the UK.</li>
        </ul>
        <p className={P}>
          A useful twist from Bible study: in Strong&apos;s Concordance, entry G888 is the Greek word achreios, &quot;unprofitable&quot;, used of the servant who buried his money in the Parable of the Talents (Matthew 25:30). Strong&apos;s numbers are just index numbers, but the parable itself fits the 888 message well: abundance comes from putting what you have to work.
        </p>
      </section>

      <section id="love">
        <h2 className={H2}>888 meaning in love and relationships</h2>
        <h3 className={H3}>If you are in a relationship</h3>
        <p className={P}>
          888 is read as a sign of balance and stability. It can mark a committed phase, such as moving in or planning a future together. It also asks a practical question: is the giving and receiving even? If one person carries most of the effort, 888 is a nudge to rebalance.
        </p>
        <h3 className={H3}>If you are single</h3>
        <p className={P}>
          For singles, 888 is read as a sign to value yourself, raise your standards and stay open. The partner it points to is one who brings as much as they receive.
        </p>
        <h3 className={H3}>Seeing 888 when thinking of someone</h3>
        <p className={P}>
          If 888 appears with a particular person on your mind, it is read as a prompt to check the fairness of that connection. It does not reveal their feelings. For a chart-based look, try the <Link className={A} href="/compatibility-calculator">compatibility calculator</Link>.
        </p>
        <h3 className={H3}>888 after a breakup</h3>
        <p className={P}>
          After a breakup, 888 points to the karma theme in a gentle way: take what you learned, close the cycle with dignity, and let the next chapter start from a more balanced place.
        </p>
      </section>

      <section id="twin-flame">
        <h2 className={H2}>888 twin flame meaning</h2>
        <p className={P}>
          Twin flame writers like 888 because it is a mirror number: it reads the same forwards and backwards, matching the idea of two people who reflect each other.
        </p>
        <ul className={UL}>
          <li><strong>In separation:</strong> read as a sign that your own healing work is nearing completion. Some writers promise a reunion; no number can guarantee one.</li>
          <li><strong>Near reunion:</strong> read as both people being more balanced and ready, which still has to show in real behaviour.</li>
          <li><strong>In union:</strong> a calmer, more stable phase where the push and pull settles.</li>
        </ul>
        <p className={P}>
          The twin flame idea comes from modern spiritual writing, not psychology. The healthiest reading of 888 is that balance starts with you: a connection is only as steady as the two people in it.
        </p>
      </section>

      <section id="bible">
        <h2 className={H2}>888 in the Bible: the number of Jesus</h2>
        <p className={P}>
          The number 888 does not appear anywhere in the Bible. Its Christian meaning comes from Greek gematria (also called isopsephy), where every letter doubles as a number. The Greek name of Jesus, Iesous, adds up to 888:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Letter</th><th className={TH}>Name</th><th className={TH}>Value</th></tr></thead>
            <tbody>
              {[["Ι", "iota", "10"], ["Η", "eta", "8"], ["Σ", "sigma", "200"], ["Ο", "omicron", "70"], ["Υ", "upsilon", "400"], ["Σ", "sigma", "200"], ["", "Total", "888"]].map(([a, b, c], i) => <tr key={i} className="border-t border-white/10"><td className={TD}>{a}</td><td className={TD}>{b}</td><td className={TD}>{c}</td></tr>)}
            </tbody>
          </table>
        </div>
        <h3 className={H3}>An ancient observation</h3>
        <p className={P}>
          This is not a modern internet find. Around 180 AD, Irenaeus of Lyon recorded in Against Heresies that a Gnostic teacher named Marcus made much of the fact that the name Jesus adds up to 888. Irenaeus mentioned it in order to criticise Marcus&apos;s number speculation, not to endorse it. The first book of the Sibylline Oracles, a Jewish and Christian collection, also gives the name&apos;s total as 888. Many Christians today contrast it with 666, the number of the beast in Revelation 13:18, but that pairing is a later reading, not something the Bible states.
        </p>
        <h3 className={H3}>Eight as new beginnings</h3>
        <p className={P}>
          The number 8 carries a theme of new beginnings in Christian reading. Eight people were saved on Noah&apos;s ark (1 Peter 3:20), boys were circumcised on the eighth day (Genesis 17:12), and early Christians called Sunday, the day of the resurrection, the &quot;eighth day&quot;: the first day of a new creation after the seven-day week. Some Christian teachers also caution against treating numbers as personal signs; angel numbers come from modern spirituality, not Scripture. For the contrast, see <Link className={A} href="/angel-numbers/666">666</Link>.
        </p>
      </section>

      <section id="chinese">
        <h2 className={H2}>888 in Chinese culture: triple prosperity</h2>
        <p className={P}>
          In Mandarin, the number 8 (八, bā) sounds close to 发 (fā), as in 发财 (fācái), &quot;to get rich&quot;. That makes 8 the luckiest number in Chinese culture and 888 (bā bā bā, echoing fā fā fā) a wish for prosperity three times over.
        </p>
        <ul className={UL}>
          <li><strong>Beijing 2008:</strong> the Summer Olympics opened at 8:08 pm on 8 August 2008.</li>
          <li><strong>Red envelopes and prices:</strong> amounts like 88, 168 (&quot;prosperity all the way&quot;) and 888 are popular, and shops favour prices ending in 8.</li>
          <li><strong>Plates and phone numbers:</strong> numbers full of 8s sell at large premiums. A Hong Kong plate with five 8s sold for over HK$18 million in 2016.</li>
          <li><strong>Internet slang:</strong> 88 sounds like &quot;bye-bye&quot;, so it is used to sign off.</li>
          <li><strong>The opposite:</strong> 4 (sì) sounds like the word for death, which is why many buildings skip the fourth floor. See <Link className={A} href="/angel-numbers/444">444</Link> for how East and West read that number differently.</li>
        </ul>
      </section>

      <section id="why">
        <h2 className={H2}>Why you keep seeing 888 (it is never on a clock)</h2>
        <p className={P}>
          Like 666, 777 and 999, 888 can never appear on a digital clock: there is no 8:88, and no 24-hour time contains three 8s in a row. Every sighting comes from somewhere else.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Where</th><th className={TH}>How often 888 shows up</th></tr></thead>
            <tbody>
              {[["12-hour or 24-hour clock", "Never"], ["Prices from $0.00 to $99.99", "19 of 10,000 amounts (0.19%), such as $8.88 or $88.80"], ["Car odometer", "The last three digits read 888 once every 1,000 miles"], ["Six-digit odometer readings", "About 0.37% contain 888 somewhere"], ["Other places", "Phone numbers, licence plates, order numbers, Chinese shop prices"]].map(([a, b]) => <tr key={a} className="border-t border-white/10"><td className={TD}>{a}</td><td className={TD}>{b}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className={P}>
          So 888 is genuinely uncommon in everyday numbers. It feels frequent because it is primed: once you know it as the money number, you notice each one and forget the thousands of ordinary numbers in between, the frequency illusion. That does not take away personal meaning; it explains why 888 seems to follow you.
        </p>
      </section>

      <section id="compare">
        <h2 className={H2}>888 vs 88, 8888, 777 and 999</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Number</th><th className={TH}>Digit sum</th><th className={TH}>Usual reading</th></tr></thead>
            <tbody>
              {[["88", "16, then 7", "Success built on insight; also 'bye-bye' in Chinese slang"], ["888", "24, then 6", "Abundance and balance, meant to support others"], ["8888", "32, then 5", "Abundance leading to change and new freedom"], ["777", "21, then 3", "The stage before: inner wisdom and alignment"], ["999", "27, then 9", "The stage after: completion and release"]].map(([a, b, c]) => <tr key={a} className="border-t border-white/10"><td className={TD}>{a}</td><td className={TD}>{b}</td><td className={TD}>{c}</td></tr>)}
            </tbody>
          </table>
        </div>
        <h3 className={H3}>When 888 appears with other numbers</h3>
        <ul className={UL}>
          <li><strong><Link className={A} href="/angel-numbers/444">444</Link> and 888:</strong> solid foundations paying off.</li>
          <li><strong><Link className={A} href="/angel-numbers/555">555</Link> and 888:</strong> a change that improves your finances.</li>
          <li><strong><Link className={A} href="/angel-numbers/777">777</Link> and 888:</strong> inner work becoming outer results.</li>
          <li><strong>888 and <Link className={A} href="/angel-numbers/999">999</Link>:</strong> collect the reward, then close the chapter.</li>
        </ul>
      </section>

      <section id="what-to-do">
        <h2 className={H2}>What to do when you see 888</h2>
        <ol className={OL}>
          <li><strong>Pause</strong> and notice what you were working on or worrying about.</li>
          <li><strong>Take one practical money step</strong>: send an invoice, check a budget, ask for a fair rate.</li>
          <li><strong>Check the balance</strong> of your closest relationship: is the give and take fair?</li>
          <li><strong>Share some of it</strong>: the 6 inside 888 is about using abundance to support others.</li>
          <li><strong>Log it</strong> with the date and context to see what it lines up with over a few weeks.</li>
        </ol>
        <p className={P}>
          If a dream keeps coming back alongside the number, try the <Link className={A} href="/dream">dream interpreter</Link>, or ask a question about your chart with <Link className={A} href="/ask">Ask the orb</Link>.
        </p>
      </section>

      <section id="faq">
        <h2 className={H2}>888 angel number FAQ</h2>
        <div className="mt-4 space-y-3">
          {FAQ_888.map((f) => <details key={f.q} className="glass p-5"><summary className="cursor-pointer font-display text-lg">{f.q}</summary><p className="mt-2 leading-[1.8] text-[#d8d3e6]">{f.a}</p></details>)}
        </div>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          Clock checks cover all 720 distinct 12-hour times and all 1,440 24-hour times written with a leading zero; none contain 888. Price counts cover every amount from $0.00 to $99.99 written without the decimal point. Odometer figures count every six-digit reading from 000000 to 999999. The gematria total uses the standard Greek letter values. Angel number meanings are traditional interpretations offered for reflection and entertainment; religious and cultural meanings are summarised from Scripture, early Christian writers and published sources, and vary between traditions.
        </p>
      </section>
    </div>
  );
}
