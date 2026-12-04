// Copy for the second wave of free tools. Western tropical astrology only.
import type { ToolPageDef } from "./chartTools";

type Focus = { path: string; key: string; label: string; title: string; h1: string; eyebrow: string; themes: string; motion: string; extra: string; time?: boolean; related: string[]; faqExtra: { q: string; a: string }[] };

const FOCUS: Focus[] = [
  { path: "/venus-sign", key: "Venus", label: "Venus", title: "Venus Sign Calculator: What's My Venus Sign? (Free)", h1: "Venus sign calculator: what's my Venus sign?", eyebrow: "Venus sign",
    themes: "how you love, what you value, what you find beautiful, and how you relate to pleasure and money",
    motion: "Venus stays in a sign for about four weeks on average, and longer when it turns retrograde. It is never more than about 47 degrees from the Sun, so your Venus sign is never more than two signs away from your Sun sign.",
    extra: "Venus is the planet of attraction and values. Your Venus sign is often the quickest way to understand your style in love.", related: ["/mars-sign", "/big-3", "/compatibility-calculator"],
    faqExtra: [{ q: "Can my Venus sign be the same as my Sun sign?", a: "Yes. Venus is never far from the Sun, so it is often in your Sun sign or one or two signs away." }] },
  { path: "/mars-sign", key: "Mars", label: "Mars", title: "Mars Sign Calculator: What's My Mars Sign? (Free)", h1: "Mars sign calculator: what's my Mars sign?", eyebrow: "Mars sign",
    themes: "how you act, assert yourself, compete, get angry and go after what you want",
    motion: "Mars stays in a sign for roughly six to seven weeks on average, and much longer around its retrograde, so your birth date almost always settles your Mars sign.",
    extra: "Mars is the planet of drive and desire. Your Mars sign shows your style of action and what motivates you.", related: ["/venus-sign", "/big-3", "/compatibility-calculator"],
    faqExtra: [{ q: "What is the difference between Mars and Sun sign?", a: "The Sun describes your core identity. Mars describes how you take action and handle conflict." }] },
  { path: "/mercury-sign", key: "Mercury", label: "Mercury", title: "Mercury Sign Calculator: What's My Mercury Sign? (Free)", h1: "Mercury sign calculator: what's my Mercury sign?", eyebrow: "Mercury sign",
    themes: "how you think, learn, speak, write and process information",
    motion: "Mercury usually stays in a sign for two to four weeks, longer when it is retrograde. It is never more than about 28 degrees from the Sun, so your Mercury sign is your Sun sign or the sign just before or after it.",
    extra: "Mercury is the planet of the mind. Your Mercury sign shows your communication style.", related: ["/mercury-retrograde", "/big-3", "/venus-sign"],
    faqExtra: [{ q: "Can my Mercury be in a different sign from my Sun?", a: "Yes, but only the sign just before or after. Mercury never gets more than about 28 degrees from the Sun." }] },
  { path: "/north-node-calculator", key: "North Node", label: "North Node", title: "North Node Calculator: Find Your North Node Sign (Free)", h1: "North Node calculator: find your North Node sign", eyebrow: "North Node",
    themes: "the direction of growth your chart points toward, usually the less familiar path",
    motion: "The Nodes move backward through the zodiac and take about 18.6 years to complete a cycle, spending about a year and a half in each sign. Your South Node is always in the opposite sign. This calculator uses the True Node, which can differ from the Mean Node by up to about 1.5 degrees.",
    extra: "The North Node is a calculated point, not a planet: it marks where the Moon's orbit crosses the Sun's path.", related: ["/birth-chart", "/big-3", "/saturn-return-calculator"],
    faqExtra: [{ q: "What is my South Node?", a: "It is always the sign opposite your North Node. For example, North Node in Leo means South Node in Aquarius." }] },
  { path: "/lilith-calculator", key: "Lilith", label: "Black Moon Lilith", title: "Black Moon Lilith Calculator: Find Your Lilith Sign (Free)", h1: "Black Moon Lilith calculator: find your Lilith sign", eyebrow: "Black Moon Lilith",
    themes: "raw instinct, independence and the parts of you that resist being tamed",
    motion: "Black Moon Lilith is the Moon's mean apogee, the point in its orbit farthest from Earth. It moves through a sign in about nine months. There are several points called Lilith in astrology, and this calculator uses the Mean Black Moon Lilith, the most common one.",
    extra: "Lilith is a calculated point, not a planet or a body you can see.", related: ["/moon-sign", "/birth-chart", "/chiron-calculator"],
    faqExtra: [{ q: "Which Lilith does this use?", a: "The Mean Black Moon Lilith (mean lunar apogee). Other versions, such as the True or Osculating Lilith or the asteroid Lilith, give different positions." }] },
  { path: "/chiron-calculator", key: "Chiron", label: "Chiron", title: "Chiron Sign Calculator: Find Your Chiron Sign (Free)", h1: "Chiron calculator: find your Chiron sign", eyebrow: "Chiron",
    themes: "an old sensitivity, often called the wounded healer, that can become a source of insight and care for others",
    motion: "Chiron takes about 50 years to orbit the Sun and spends anywhere from about a year and a half to eight years in a sign, so your Chiron sign is shared by many people born in the same years.",
    extra: "Chiron is a small body between Saturn and Uranus, discovered in 1977.", related: ["/birth-chart", "/saturn-return-calculator", "/lilith-calculator"],
    faqExtra: [{ q: "When was Chiron discovered?", a: "In 1977. Because it is a recent discovery, it is a modern addition to Western astrology rather than a traditional point." }] },
  { path: "/midheaven-calculator", key: "Midheaven", label: "Midheaven", title: "Midheaven (MC) Calculator: Find Your Career Sign (Free)", h1: "Midheaven calculator: find your MC sign", eyebrow: "Midheaven", time: true,
    themes: "your public image, reputation and career direction",
    motion: "The Midheaven (MC) is the point of the zodiac highest in the sky at your birth. It moves through a full sign in roughly two hours, so it needs your exact birth time and place.",
    extra: "The Midheaven marks the top of the chart, the 10th house cusp.", related: ["/rising-sign", "/birth-chart", "/big-3"],
    faqExtra: [{ q: "Why is the birth time required?", a: "The Midheaven changes sign about every two hours, so without an exact time there is no reliable answer." }] },
];

const stdFaq = (f: Focus) => [
  { q: `How do I find my ${f.label} sign?`, a: `Enter your birth date${f.time ? ", exact time" : ""} and city in the calculator above. It returns your ${f.label} sign, degree${f.time ? "" : " and house when a birth time is given"}.` },
  { q: f.time ? "Do I need my birth time?" : "Do I need my birth time?", a: f.time ? "Yes, an exact birth time and place are needed." : `Usually not. ${f.label} changes sign rarely, so your date is enough, and the tool warns you if it changed sign on your birth date. A birth time adds your ${f.label} house.` },
  ...f.faqExtra,
  { q: "Does this use the tropical or sidereal zodiac?", a: "Tropical, the Western astrology standard. The sidereal zodiac used in Vedic astrology is about 24 degrees behind, so many placements fall in a different sign." },
  { q: "Is this calculator free?", a: "Yes. No sign-up or email is needed, and your birth details are not saved to our database." },
];

export const FOCUS_DEFS: Record<string, ToolPageDef> = Object.fromEntries(FOCUS.map((f) => {
  const asNode = f.key === "North Node";
  const def: ToolPageDef = {
    path: f.path, mode: "focus", focus: f.key, title: f.title, h1: f.h1, eyebrow: f.eyebrow,
    description: `Free ${f.label} sign calculator. Find your ${f.label} sign from your birth ${f.time ? "time and place" : "date"}, with the meaning of your placement. No sign-up.`,
    lead: `Your ${f.label} ${asNode ? "sign" : "sign"} shows ${f.themes}. Enter your birth details to find it, free and with no sign-up.`,
    short: { q: `What is a ${f.label} sign?`, a: `Your ${f.label} sign is the zodiac sign ${f.key === "Midheaven" ? "on the Midheaven" : f.label + " occupied"} at your birth. It describes ${f.themes}. ${f.motion}` },
    sections: [
      { h: `What your ${f.label} sign means`, p: [`${f.extra} Your ${f.label} sign shows ${f.themes}.`, `Sign and house tell different stories: the sign is the style, and the house (when your birth time is known) is the area of life where it plays out. The calculator above shows both.`] },
      { h: `How long does ${f.label} stay in a sign?`, p: [f.motion, f.time ? "Because it changes so quickly, the minute of birth can change your Midheaven sign, so use the time from your birth record." : `If ${f.label} changed sign on your birth date, the calculator tells you and shows the time of the change in your local time, so you can check it against your birth record.`] },
      { h: `${f.label} and the rest of your chart`, p: [`Your ${f.label} works together with your Sun, Moon and Rising sign. See all of them in the free birth chart calculator, which also shows houses and aspects, or start with your Big 3.`] },
    ],
    faq: stdFaq(f), related: f.related,
  };
  return [f.path, def];
}));

export const MISC_DEFS: Record<string, ToolPageDef> = {
  "/compatibility-calculator": {
    path: "/compatibility-calculator", mode: "none", widget: "synastry",
    title: "Zodiac Compatibility Calculator: Synastry Chart (Free)", h1: "Zodiac compatibility calculator (synastry)", eyebrow: "Synastry",
    description: "Free compatibility calculator based on both birth charts, not just Sun signs. See the strongest links, a score by area and your composite chart. No sign-up.",
    lead: "Compare two birth charts. We look at how the planets of one person connect with the other's, which is what astrologers call synastry, not just the two Sun signs.",
    short: { q: "What is synastry?", a: "Synastry is the comparison of two birth charts. Astrologers look at the aspects between one person's planets and the other's, such as Venus to Mars for attraction or Moon to Moon for emotional ease, and often add a composite chart that treats the relationship itself as a chart." },
    sections: [
      { h: "Why Sun signs are not enough", p: ["Sun-sign compatibility looks at one placement out of many. Two people can have clashing Sun signs and a strong Moon, Venus or Mars connection, or the reverse.", "Synastry compares the whole chart. The links that astrologers weigh most are Sun and Moon, Venus and Mars, Moon to Moon, Saturn to the personal planets for commitment, and the North Node for a sense of destiny."] },
      { h: "How the indicator is calculated", p: ["We find every aspect between the two charts within standard orbs, give each a weight by which planets are involved, and add them up in five areas: emotional bond, attraction, communication, commitment and destiny. The result is a transparent rule-based summary. Each score lists the aspects behind it.", "It is a way to explore a relationship, not a prediction. Any chart has strengths and challenges, and astrology cannot say whether two people will stay together."] },
      { h: "Birth times and the composite chart", p: ["Birth times add the Moon's exact position and the angles (Rising sign, Midheaven), which are important in synastry. Without a time, the Moon is approximate and we count it for less.", "The composite chart takes the midpoint between each pair of planets and describes the relationship as its own entity: the composite Sun is its purpose, the composite Moon its emotional climate."] },
    ],
    faq: [
      { q: "Is zodiac compatibility accurate?", a: "Astrology is offered for entertainment and self-reflection and is not scientifically validated. Synastry is a framework for noticing how two people's temperaments might interact, not a verdict on a relationship." },
      { q: "Do I need both birth times?", a: "No, but they improve the result. Without them the Moon is approximate and the Rising sign and Midheaven are left out." },
      { q: "What is a good compatibility score?", a: "There is no cutoff. A lower area simply shows where the relationship may need more conscious effort, and a high score does not guarantee ease." },
      { q: "What is a composite chart?", a: "A chart built from the midpoints of two people's planets. It describes the relationship itself rather than either person." },
      { q: "Can two signs that seem to clash be compatible?", a: "Yes. The Moon, Venus, Mars and the angles often matter as much as the Sun." },
    ],
    related: ["/birth-chart", "/venus-sign", "/mars-sign"],
  },
  "/saturn-return-calculator": {
    path: "/saturn-return-calculator", mode: "none", widget: "saturn",
    title: "Saturn Return Calculator: When Is My Saturn Return? (Free)", h1: "Saturn return calculator", eyebrow: "Saturn return",
    description: "Free Saturn return calculator. Enter your birth date to see the exact dates of your first, second and third Saturn returns, including retrograde passes.",
    lead: "Your Saturn return happens when Saturn comes back to the degree it occupied at your birth. Enter your birth date to see the exact dates.",
    short: { q: "When is my Saturn return?", a: "Saturn takes about 29.5 years to orbit the Sun, so your first Saturn return happens between about ages 27 and 30, your second around 57 to 60 and your third around 86 to 90. Because Saturn can turn retrograde, it sometimes crosses your natal degree two or three times in a row." },
    sections: [
      { h: "What a Saturn return is", p: ["Saturn is the planet of structure, responsibility, time and limits. When it returns to its birth position, astrologers describe it as a coming-of-age: a time to review the commitments, work and identity you have built, and to let go of what no longer fits.", "The first return is the best known. It is often linked to leaving behind a stage of early adulthood. The second corresponds to the transition into later life."] },
      { h: "Why you may have three exact dates", p: ["Saturn appears to move backward for about four and a half months each year. If that retrograde happens while Saturn is at your natal degree, it crosses it forward, then back, then forward again. The calculator lists every pass.", "The effects are usually described as lasting a year or more on either side of the exact dates, which is why people feel it before and after."] },
      { h: "What to do with it", p: ["Look at where your natal Saturn sits by sign and house. Your birth chart shows the house, and the transit calculator shows how Saturn and the other slow planets are touching your chart today."] },
    ],
    faq: [
      { q: "At what age is the first Saturn return?", a: "Between about 27 and 30, centred on 29.5." },
      { q: "How long does a Saturn return last?", a: "Saturn crosses your natal degree over a few months, and astrologers describe the themes as present for roughly two years around that." },
      { q: "Do I need my birth time?", a: "No. Saturn moves slowly, so your birth date gives the dates to within about a day." },
      { q: "Is the Saturn return always difficult?", a: "Not necessarily. It is a time of review and consolidation, and many people describe it as clarifying." },
      { q: "What is a second Saturn return?", a: "The return around ages 57 to 60, when Saturn comes back to your natal degree for the second time." },
    ],
    related: ["/birth-chart", "/transit-calculator", "/chiron-calculator"],
  },
  "/solar-return-calculator": {
    path: "/solar-return-calculator", mode: "none", widget: "solar",
    title: "Solar Return Calculator: Birthday Chart for the Year (Free)", h1: "Solar return calculator", eyebrow: "Solar return",
    description: "Free solar return calculator. Find the exact moment the Sun returns to its birth degree and see your birthday chart: Rising sign, Sun house and Moon.",
    lead: "A solar return chart is cast for the exact moment the Sun returns to its natal degree each year. Enter your birth details to see yours.",
    short: { q: "What is a solar return chart?", a: "A solar return chart is a chart cast for the moment the Sun returns to the exact degree, minute and second it had at your birth. It happens within a day of your birthday. Astrologers read it as a snapshot of the themes of the year ahead." },
    sections: [
      { h: "How to read your solar return", p: ["Start with the solar return Ascendant, which describes your approach to the year. Then look at the house your Sun falls in, which shows where your energy and attention gather, and the Moon's sign and house for the emotional climate.", "Aspects within the return chart, and between it and your natal chart, add detail. This calculator shows the chart, houses and placements."] },
      { h: "Where are you on your birthday?", p: ["Many astrologers cast the solar return for the place where you will be at the moment of the return, not your birthplace, because the angles and houses change with location. If you will be travelling, tick the option above and enter that city.", "The Sun position and sign placements of the planets are the same everywhere. Only the houses and angles change."] },
      { h: "Exact birth time matters", p: ["The return moment is calculated from your natal Sun to the second. If you gave no birth time, we use noon, so the moment can be off by up to about 12 hours."] },
    ],
    faq: [
      { q: "What is a solar return?", a: "The moment each year when the Sun returns to its exact natal position, within a day of your birthday." },
      { q: "Should I use my birthplace or where I am?", a: "Astrologers differ. Many use the place where you are at the moment of the return, and others use the birthplace. The tool lets you try both." },
      { q: "Is a solar return the same as a birthday horoscope?", a: "It is a specific chart for your birthday moment, rather than a general forecast for your Sun sign." },
      { q: "How accurate is the moment?", a: "To about a minute when you give an exact birth time." },
      { q: "What is a lunar return?", a: "The same idea for the Moon, which returns to its natal position about every 27 days." },
    ],
    related: ["/birth-chart", "/transit-calculator", "/saturn-return-calculator"],
  },
  "/transit-calculator": {
    path: "/transit-calculator", mode: "none", widget: "transits",
    title: "Transit Calculator: Today's Transits to Your Birth Chart", h1: "Transit calculator: today's transits to your birth chart", eyebrow: "Transits",
    description: "Free transit chart calculator. See which planets are making aspects to your birth chart today, or on any date, and which houses the slow planets are in.",
    lead: "Transits compare where the planets are in the sky now with your birth chart. Enter your birth details to see what is active today, or pick another date.",
    short: { q: "What is a transit in astrology?", a: "A transit is the current position of a planet compared with your birth chart. When a transiting planet makes an aspect to one of your natal planets or angles, astrologers say it is activating that part of your chart." },
    sections: [
      { h: "How to read your transits", p: ["Pay most attention to slow planets (Jupiter, Saturn, Uranus, Neptune and Pluto), because their transits last months and mark the big themes. Fast planets (Sun, Mercury, Venus, Mars) pass quickly and describe the weather of a few days.", "Conjunctions, squares and oppositions are the most noticeable. Trines and sextiles are smoother and easier to overlook."] },
      { h: "What this tool shows", p: ["We list every aspect within 3 degrees between the sky and your chart, tightest first, plus the house each slow planet is moving through. We leave out the transiting Moon, which changes sign every couple of days.", "If you give a birth time, aspects to your Rising sign and Midheaven and the house placements are included."] },
      { h: "Use it with other tools", p: ["See how long a Saturn transit lasts with the Saturn return calculator, check the current Mercury retrograde, or open today's sky."] },
    ],
    faq: [
      { q: "What are transits?", a: "The current positions of the planets compared with your birth chart." },
      { q: "Do I need my birth time?", a: "No, but it adds your Rising sign, Midheaven and the houses." },
      { q: "Are transits predictions?", a: "No. Astrology is for entertainment and self-reflection. Transits describe themes people have traditionally associated with a period, not guaranteed events." },
      { q: "Can I see transits for a past or future date?", a: "Yes. Pick a date between 1900 and 2100." },
      { q: "Why is the Moon not listed?", a: "It changes sign every two days or so, so its transits pass too fast to list. See today's sky for the Moon." },
    ],
    related: ["/todays-sky", "/mercury-retrograde", "/saturn-return-calculator"],
  },
  "/mercury-retrograde": {
    path: "/mercury-retrograde", mode: "none", widget: "retro-mercury",
    title: "Is Mercury Retrograde Right Now? Dates & Calendar", h1: "Is Mercury retrograde right now?", eyebrow: "Mercury retrograde",
    description: "Check whether Mercury is retrograde today, with exact dates and shadow periods for this year and the next two. Calculated with the Swiss Ephemeris.",
    lead: "Today's status and every Mercury retrograde period for the next three years, with start and end dates and shadow periods.",
    short: { q: "What is Mercury retrograde?", a: "Mercury retrograde is a period of about three weeks, three or four times a year, when Mercury appears to move backward through the zodiac as seen from Earth. It is an optical effect, like a faster car passing a slower one. In astrology it is associated with delays, miscommunication and revisiting old matters." },
    sections: [
      { h: "What astrologers say about it", p: ["Mercury rules communication, travel and technology, so astrologers advise extra care with contracts, travel plans and messages during a retrograde, and suggest it is good for review, repair and reconnecting rather than starting new ventures.", "None of this has been scientifically validated. Treat it as a prompt to slow down and double-check."] },
      { h: "Shadow periods", p: ["Before Mercury turns retrograde, it passes the degree where it will later station direct. This is the pre-shadow. After it turns direct, it travels back over the same degrees, the post-shadow, until it reaches the degree where it began. Some astrologers count the whole span, about eight weeks, as the effective period.", "The dates above list the retrograde itself and the shadow period."] },
      { h: "Mercury retrograde in your chart", p: ["The sign and house where Mercury goes retrograde decide where it is felt. See which house it falls in with the transit calculator, and check your own Mercury sign."] },
    ],
    faq: [
      { q: "How often does Mercury go retrograde?", a: "Three to four times a year, each for about three weeks." },
      { q: "Is Mercury really moving backward?", a: "No. It only appears to, from Earth's point of view, as the planets move at different speeds." },
      { q: "What should I avoid during Mercury retrograde?", a: "Astrologers suggest extra care with major contracts, new purchases of electronics and travel plans. Back up important files and double-check messages." },
      { q: "What is the retrograde shadow?", a: "The weeks before and after the retrograde when Mercury is in the same stretch of the zodiac." },
      { q: "Are the dates in my time zone?", a: "Dates are in UTC. Near the start or end of a day, local dates can differ by one day." },
    ],
    related: ["/retrograde-calendar", "/mercury-sign", "/transit-calculator"],
  },
  "/retrograde-calendar": {
    path: "/retrograde-calendar", mode: "none", widget: "retro-all",
    title: "Planetary Retrograde Calendar: All Planets, Exact Dates", h1: "Planetary retrograde calendar", eyebrow: "Retrogrades",
    description: "Retrograde dates for Mercury, Venus, Mars, Jupiter, Saturn, Uranus, Neptune and Pluto for this year and the next two, calculated with the Swiss Ephemeris.",
    lead: "Exact retrograde periods for every planet, this year and the next two, with the signs where each one starts and ends.",
    short: { q: "What does retrograde mean in astrology?", a: "A planet is retrograde when it appears to move backward through the zodiac as seen from Earth. This is an optical effect of the planets' different orbital speeds. In astrology a retrograde planet is read as turning its themes inward, toward review and reconsideration." },
    sections: [
      { h: "How often does each planet go retrograde?", p: ["Mercury goes retrograde three to four times a year, Venus about every 18 months, and Mars about every two years. Jupiter, Saturn, Uranus, Neptune and Pluto are retrograde every year for roughly four to six months.", "The Sun and Moon never go retrograde."] },
      { h: "Retrograde planets in your birth chart", p: ["A planet retrograde at birth is marked with ℞ in your birth chart. Astrologers read it as an inward or unconventional expression of that planet's themes."] },
    ],
    faq: [
      { q: "Which planets go retrograde?", a: "All planets from Mercury to Pluto. The Sun and Moon do not." },
      { q: "Is retrograde bad?", a: "Not in itself. It is read as a time of review rather than of new beginnings." },
      { q: "How long is Venus retrograde?", a: "About 40 to 43 days, roughly every 18 months." },
      { q: "Do the dates change by time zone?", a: "Dates are in UTC and can differ by a day locally." },
    ],
    related: ["/mercury-retrograde", "/transit-calculator", "/birth-chart"],
  },
  "/todays-sky": {
    path: "/todays-sky", mode: "none", widget: "sky",
    title: "Today's Sky: Planet Positions & Moon Phase Right Now", h1: "Today's sky: planet positions and Moon phase", eyebrow: "Right now",
    description: "Current planetary positions, the Moon sign and phase today, and the next new and full Moon, calculated live with the Swiss Ephemeris.",
    lead: "Where every planet is right now in the tropical zodiac, plus the Moon phase and the next four main phases.",
    short: { q: "What is the Moon sign today?", a: "The Moon changes sign about every two and a quarter days. The table above shows the current Moon sign and when it moves into the next one." },
    sections: [
      { h: "How to use today's sky", p: ["The Moon sets the mood of the day, and fast planets like Mercury, Venus and Mars add colour. The slow planets are the backdrop for months or years.", "To see how today's sky touches your own chart, use the transit calculator."] },
      { h: "Moon phases in astrology", p: ["New Moon is for beginnings and intentions, First Quarter for action, Full Moon for culmination and awareness, and Last Quarter for release. Your own birth Moon phase appears in your birth chart."] },
    ],
    faq: [
      { q: "How often does the Moon change sign?", a: "About every two and a quarter days." },
      { q: "Are these positions tropical?", a: "Yes, as used in Western astrology." },
      { q: "What time zone are the times in?", a: "UTC." },
      { q: "Where can I see how this affects me?", a: "Use the transit calculator with your birth details." },
    ],
    related: ["/transit-calculator", "/mercury-retrograde", "/moon-sign"],
  },
};
