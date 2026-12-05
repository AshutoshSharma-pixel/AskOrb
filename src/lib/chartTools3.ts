// Copy for the third wave of free tools. Western tropical astrology only.
import type { ToolPageDef } from "./chartTools";

const std = (extra: { q: string; a: string }[]) => [
  ...extra,
  { q: "Does this use the tropical or sidereal zodiac?", a: "Tropical, the Western astrology standard. Sidereal zodiacs, which some traditions use, sit about 24 degrees behind the tropical one, so many placements would fall in a different sign." },
  { q: "Is this calculator free?", a: "Yes. No sign-up or email is needed, and your birth details are not saved to our database." },
];
const OK = "Astrology is offered for entertainment and self-reflection and is not scientifically validated.";

type Ast = { path: string; key: string; name: string; year: string; goddess: string; themes: string; motion: string; related: string[] };
const ASTEROIDS: Ast[] = [
  { path: "/ceres-sign", key: "Ceres", name: "Ceres", year: "1801", goddess: "the Roman goddess of agriculture and motherly care", themes: "how you nurture, what makes you feel nourished, and how you give and receive care", motion: "Ceres orbits the Sun in about 4.6 years and stays in a sign for several months, so many people born within a year or so of each other share a Ceres sign.", related: ["/juno-sign", "/vesta-sign", "/birth-chart"] },
  { path: "/pallas-sign", key: "Pallas", name: "Pallas", year: "1802", goddess: "Pallas Athena, the Greek goddess of wisdom and strategy", themes: "strategy, pattern recognition, creative intelligence and how you solve problems", motion: "Pallas orbits the Sun in about 4.6 years on a steeply tilted path, so it spends very uneven stretches in different signs, from a few months to well over a year.", related: ["/ceres-sign", "/mercury-sign", "/birth-chart"] },
  { path: "/juno-sign", key: "Juno", name: "Juno", year: "1804", goddess: "the Roman goddess of marriage", themes: "commitment, partnership and what you need from a long-term bond", motion: "Juno orbits the Sun in about 4.4 years and spends from a few months to about a year in a sign, so it changes sign several times within a decade.", related: ["/venus-sign", "/compatibility-calculator", "/vesta-sign"] },
  { path: "/vesta-sign", key: "Vesta", name: "Vesta", year: "1807", goddess: "the Roman goddess of the hearth and its sacred flame", themes: "devotion, focus and what you dedicate yourself to", motion: "Vesta orbits the Sun in about 3.6 years, so it moves through the zodiac faster than the other three main asteroids and can stay in a sign for only a few months.", related: ["/ceres-sign", "/juno-sign", "/birth-chart"] },
];
const ast = (a: Ast): ToolPageDef => ({
  path: a.path, mode: "focus", focus: a.key, title: `${a.name} Sign Calculator: Find Your ${a.name} Sign (Free)`, h1: `${a.name} calculator: find your ${a.name} sign`, eyebrow: `${a.name} in astrology`,
  description: `Free ${a.name} sign calculator. Find your ${a.name} sign and house from your birth date, with the meaning of your placement. No sign-up.`,
  lead: `${a.name} is one of the four main asteroids astrologers use. Your ${a.name} sign shows ${a.themes}. Enter your birth details to find it.`,
  short: { q: `What is ${a.name} in astrology?`, a: `${a.name} is an asteroid (discovered in ${a.year}) named after ${a.goddess}. Astrologers read its sign and house as ${a.themes}. ${a.motion}` },
  sections: [
    { h: `What ${a.name} means in a birth chart`, p: [`Ceres, Pallas, Juno and Vesta are the four largest asteroids in the main belt between Mars and Jupiter, and they have been used in Western astrology since the 1970s. ${a.name} is named after ${a.goddess}, and astrologers read it as ${a.themes}.`, `Asteroids are a finer layer than the planets. They add detail to a chart rather than replacing the Sun, Moon and Rising sign, so read ${a.name} after you know your Big 3.`] },
    { h: `How long does ${a.name} stay in a sign?`, p: [a.motion, `If ${a.name} changed sign on your birth date, the calculator tells you and shows the time of the change in your local time, so you can check it against your birth record.`] },
    { h: `${a.name} with the rest of your chart`, p: [`Sign shows the style and house shows the area of life, when your birth time is known. See ${a.name} alongside every planet in the free birth chart calculator, or begin with your Big 3. ${OK}`] },
  ],
  faq: std([
    { q: `What is my ${a.name} sign?`, a: `Enter your birth date, time and city in the calculator above. It returns your ${a.name} sign, degree and, with a birth time, the house.` },
    { q: "Do I need my birth time?", a: `Usually not, since ${a.name} changes sign slowly. The tool warns you if it changed sign on your birth date. A birth time adds your ${a.name} house.` },
    { q: `Is ${a.name} a planet?`, a: a.key === "Ceres" ? "Ceres is classified as a dwarf planet and is also the largest object in the asteroid belt." : "No. It is an asteroid in the main belt between Mars and Jupiter, though astrologers treat it as a chart point." },
    { q: "How many asteroids do astrologers use?", a: "The four classic ones are Ceres, Pallas, Juno and Vesta. Chiron, which this site also calculates, is often added." },
  ]),
  related: a.related,
});

type Ret = { path: string; widget: "return-jupiter" | "return-chiron" | "return-node"; name: string; short: string; h1: string; title: string; ages: string; orbit: string; themes: string; body: string; related: string[] };
const RETURNS: Ret[] = [
  { path: "/jupiter-return-calculator", widget: "return-jupiter", name: "Jupiter", title: "Jupiter Return Calculator: When Is My Jupiter Return? (Free)", h1: "Jupiter return calculator", short: "Jupiter return",
    ages: "about 12, 24, 36, 48, 60, 72 and 84", orbit: "Jupiter takes about 11.9 years to orbit the Sun, so it returns to your natal position roughly every 12 years.", themes: "growth, expansion, optimism and the search for meaning",
    body: "Jupiter is the planet of growth, luck and belief. When it returns to its birth position, astrologers describe a fresh cycle of expansion: a good time to set larger goals, study, travel or take opportunities that widen your life.", related: ["/saturn-return-calculator", "/transit-calculator", "/birth-chart"] },
  { path: "/chiron-return-calculator", widget: "return-chiron", name: "Chiron", title: "Chiron Return Calculator: When Is My Chiron Return? (Free)", h1: "Chiron return calculator", short: "Chiron return",
    ages: "around 50", orbit: "Chiron orbits the Sun in about 50 years, so most people have one Chiron return, around the age of 50.", themes: "old wounds, sensitivity and the capacity to help others",
    body: "Chiron is called the wounded healer. At the Chiron return astrologers describe a reckoning with an old vulnerability, often followed by a sense of acceptance or the urge to help others with what you have learned.", related: ["/chiron-calculator", "/saturn-return-calculator", "/birth-chart"] },
  { path: "/north-node-return-calculator", widget: "return-node", name: "North Node", title: "North Node Return Calculator: Nodal Return Dates (Free)", h1: "North Node return (nodal return) calculator", short: "nodal return",
    ages: "about 18.6, 37, 56, 74 and 93", orbit: "The Nodes take about 18.6 years to travel around the zodiac, so your North Node returns to its natal position about every 18.6 years.", themes: "direction, purpose and the sense of fate",
    body: "The North Node marks the direction a chart points toward. Astrologers call each return a nodal return: a point where life's direction tends to be reviewed, often with a sense that a chapter is closing and another opening.", related: ["/north-node-calculator", "/saturn-return-calculator", "/birth-chart"] },
];
const ret = (r: Ret): ToolPageDef => ({
  path: r.path, mode: "none", widget: r.widget, title: r.title, h1: r.h1, eyebrow: r.short.replace(/^./, (c) => c.toUpperCase()),
  description: `Free ${r.name} return calculator. Enter your birth date to see the exact dates of every ${r.short}, including retrograde passes.`,
  lead: `Your ${r.short} happens when ${r.name} comes back to the degree it occupied at your birth. Enter your birth date to see the exact dates.`,
  short: { q: `When is my ${r.short}?`, a: `${r.orbit} The ages are ${r.ages}. Because ${r.name} can turn retrograde, it sometimes crosses your natal degree two or three times in a row.` },
  sections: [
    { h: `What a ${r.short} is`, p: [`${r.body}`, `The return is when the transiting ${r.name} reaches the exact degree and sign it held when you were born. ${OK}`] },
    { h: "Why you may see more than one date", p: [`${r.name} appears to move backward for part of each year. If that retrograde happens while ${r.name} is at your natal degree, it crosses it forward, back and forward again. The calculator lists every pass.`, "Astrologers usually describe the themes as present for months on either side of the exact dates."] },
    { h: "What to do with it", p: [`Look at where your natal ${r.name} sits by sign and house in your birth chart, and use the transit calculator to see what else is touching your chart around the dates. The themes of the return are ${r.themes}.`] },
  ],
  faq: [
    { q: `At what age is the ${r.short}?`, a: `${r.ages.replace(/^./, (c) => c.toUpperCase())}.` },
    { q: "Do I need my birth time?", a: "No. Only your birth date is needed, and the dates are accurate to about a day." },
    { q: "What is the difference between a return and a transit?", a: `A transit is any aspect the moving ${r.name} makes to your chart. A return is the special case of ${r.name} making a conjunction with its own natal position.` },
    { q: "Are the dates in my time zone?", a: "Dates are in UTC. Near midnight the local date can differ by one day." },
  ],
  related: r.related,
});

export const WAVE3_DEFS: Record<string, ToolPageDef> = {
  "/moon-phase-calendar": {
    path: "/moon-phase-calendar", mode: "none", widget: "moonphases",
    title: "Moon Phase Calendar: Full & New Moon Dates (Free)", h1: "Moon phase calendar: full moon and new moon dates", eyebrow: "Moon phases",
    description: "Full Moon and New Moon dates for the next 12 months, with the zodiac sign of each phase and the Moon today. Calculated with the Swiss Ephemeris.",
    lead: "Every Full Moon, New Moon and quarter Moon for the next year, with the exact time and the zodiac sign each one falls in.",
    short: { q: "When is the next Full Moon?", a: "The next Full Moon and New Moon are shown at the top of the calendar above. A full cycle of phases takes about 29.5 days, so there are twelve or thirteen Full Moons a year." },
    sections: [
      { h: "How the lunar phases work", p: ["The Moon goes through its phases as it moves around the Earth. At the New Moon the Sun and Moon are in the same sign and the Moon is dark. At the Full Moon they are in opposite signs and the whole face is lit. The First and Last Quarter fall halfway between.", "One cycle from New Moon to New Moon lasts about 29.5 days. Because a calendar month is slightly longer than that, a month occasionally has two Full Moons, and the second is called a Blue Moon."] },
      { h: "Moon phases in astrology", p: ["Astrologers read the New Moon as a time for beginnings and intentions, the First Quarter as a time for action, the Full Moon as a point of culmination and awareness, and the Last Quarter as a time for release.", "The sign matters too. A Full Moon in Leo is read through Leo's themes, and the opposite Sun sign, Aquarius, supplies the other pole. These readings are traditional, and " + OK.toLowerCase()] },
      { h: "Your own Moon phase", p: ["The phase you were born under is part of your chart. The free birth chart calculator shows your birth Moon phase, and the Moon sign calculator finds the sign the Moon was in. To see how the current sky touches your chart, use the transit calculator."] },
    ],
    faq: [
      { q: "How often is there a Full Moon?", a: "About every 29.5 days, which is twelve or thirteen times a year." },
      { q: "Why do the dates differ by a day in my country?", a: "Times are in UTC. Near midnight, the local date can be a day earlier or later." },
      { q: "What is a Blue Moon?", a: "The second Full Moon in a calendar month. It happens about once every two to three years." },
      { q: "What sign is the Full Moon in?", a: "The calendar lists the zodiac sign and degree of each Full Moon. The Full Moon is always opposite the Sun's sign." },
      { q: "Are these tropical positions?", a: "Yes, as used in Western astrology." },
    ],
    related: ["/todays-sky", "/void-of-course-moon", "/moon-sign"],
  },
  "/void-of-course-moon": {
    path: "/void-of-course-moon", mode: "none", widget: "voc",
    title: "Void of Course Moon Today: Times & Calendar (Free)", h1: "Void-of-course Moon: today and the next two weeks", eyebrow: "Void of course Moon",
    description: "Is the Moon void of course right now? Exact void-of-course start and end times for the next 14 days, calculated with the Swiss Ephemeris.",
    lead: "Whether the Moon is void of course right now, and the exact start and end times of every void period for the next two weeks.",
    short: { q: "What does void of course Moon mean?", a: "The Moon is void of course from the time of its last exact major aspect to a planet until it enters the next sign. It happens many times a month and lasts from a few minutes to more than a day. Traditional astrologers advise against starting important new things in that window." },
    sections: [
      { h: "How a void-of-course period works", p: ["The Moon changes sign about every two and a quarter days. Before it leaves a sign it makes a last exact conjunction, sextile, square, trine or opposition to one of the planets. After that aspect, and until it enters the next sign, it is void of course.", "This calculator counts aspects to the Sun, Mercury, Venus, Mars, Jupiter, Saturn, Uranus, Neptune and Pluto. Some astrologers use only the traditional planets from the Sun to Saturn, which makes some periods longer, so you may see different times elsewhere."] },
      { h: "What astrologers advise", p: ["The tradition says that matters begun in a void Moon tend to go nowhere, so it is a time for routine work, rest, review and finishing things rather than for launches, signings or big purchases. Others note that the Moon is only a background influence and ignore it.", OK] },
      { h: "Using the times", p: ["Times are in UTC, so convert them to your own time zone. See the Moon sign and phase right now on the today's sky page, or check the Moon phase calendar for upcoming New and Full Moons."] },
    ],
    faq: [
      { q: "How long does a void-of-course Moon last?", a: "From a few minutes to more than a day. The average is a few hours." },
      { q: "How often is the Moon void of course?", a: "Every sign change, so about once every two to three days." },
      { q: "Can I do things when the Moon is void of course?", a: "Yes. Astrologers suggest it is better for routine tasks than for new beginnings, but it is a tradition and not a rule." },
      { q: "Why do other sites show different times?", a: "Some use only the Sun to Saturn, some include the outer planets, and some count only major aspects. Ours uses the five major aspects to the Sun through Pluto." },
    ],
    related: ["/todays-sky", "/moon-phase-calendar", "/moon-sign"],
  },
  "/eclipse-calendar": {
    path: "/eclipse-calendar", mode: "none", widget: "eclipses",
    title: "Eclipse Calendar: Solar & Lunar Eclipse Dates + Signs", h1: "Eclipse calendar: solar and lunar eclipses with zodiac signs", eyebrow: "Eclipses",
    description: "Solar and lunar eclipse dates for the next four years with the type and zodiac sign of each one. Calculated with astronomy-engine and the Swiss Ephemeris.",
    lead: "Every solar and lunar eclipse for the next four years, with the type, the peak time and the zodiac degree where it falls.",
    short: { q: "When is the next eclipse?", a: "The next eclipse is shown at the top of the calendar above. There are between four and seven eclipses a year, in two seasons about six months apart, always at a New Moon (solar) or Full Moon (lunar) near the Moon's nodes." },
    sections: [
      { h: "Why eclipses come in seasons", p: ["A solar eclipse happens at a New Moon and a lunar eclipse at a Full Moon, but only when the Moon is close to one of its nodes, the points where its orbit crosses the Sun's path. That happens twice a year for a few weeks, which is why eclipses come in two seasons about six months apart.", "The nodes move backward through the zodiac in about 18.6 years, so each eclipse season occurs a little earlier in the year than the last."] },
      { h: "Eclipses in astrology", p: ["Astrologers see eclipses as stronger versions of the New and Full Moon: solar eclipses for new chapters and lunar eclipses for endings and revelations. The sign and degree show the theme, and the eclipse is read most strongly when it falls on a planet or angle in your birth chart.", OK] },
      { h: "Eclipses and your chart", p: ["Use the transit calculator to see what eclipse degrees and planets are touching your birth chart, and the North Node calculator to find your own nodes. For regular Moon dates, see the Moon phase calendar."] },
    ],
    faq: [
      { q: "How many eclipses are there each year?", a: "Between four and seven in total, counting solar and lunar eclipses." },
      { q: "What is the difference between a total and an annular eclipse?", a: "In a total solar eclipse the Moon fully covers the Sun. In an annular one it is too far away and leaves a ring of light." },
      { q: "Will I see these eclipses?", a: "Only from the region of Earth where the eclipse is visible. Solar eclipses are seen in a narrow path, while a lunar eclipse is seen from the whole night side." },
      { q: "Why does astrology care about eclipses?", a: "They are the most dramatic New and Full Moons and occur at the nodes. It is a tradition and not a measured effect." },
    ],
    related: ["/moon-phase-calendar", "/north-node-calculator", "/transit-calculator"],
  },
  "/sun-sign-calculator": {
    path: "/sun-sign-calculator", mode: "none", widget: "sunsign",
    title: "Western Sun Sign Calculator: Exact Sign and Cusp Check", h1: "Western Sun sign calculator: tropical sign, degree and exact change time", eyebrow: "Sun sign",
    description: "Free Western tropical Sun sign calculator. Get your zodiac sign and exact degree, and see the exact moment the Sun changed sign if you were born on a cusp.",
    lead: "Enter your date of birth to find your Sun sign. If the Sun changed sign on your birthday, you see both signs and the exact moment of the change instead of a guess.",
    short: { q: "What is my Sun sign?", a: "Your Sun sign is the zodiac sign the Sun was in when you were born. The usual dates are Aries 21 March to 19 April, Taurus 20 April to 20 May, Gemini 21 May to 20 June, Cancer 21 June to 22 July, Leo 23 July to 22 August, Virgo 23 August to 22 September, Libra 23 September to 22 October, Scorpio 23 October to 21 November, Sagittarius 22 November to 21 December, Capricorn 22 December to 19 January, Aquarius 20 January to 18 February and Pisces 19 February to 20 March. The Sun changes sign on about 3% of dates, and on those days the exact time and time zone decide." },
    sections: [],
    faq: [
      { q: "How do I find my Sun sign?", a: "Enter your birth date in the calculator above. It finds the Sun tropical zodiac position at your birth with the Swiss Ephemeris and returns the sign and exact degree. If the Sun changed sign on your birthday, it shows both signs and the moment of the change." },
      { q: "Do I need my birth time to find my Sun sign?", a: "Not on about 97% of dates. The Sun changes sign on only 12 days a year, so on every other day the date alone decides. On a change day you need the local birth time and city, because the sign depends on which side of the change you were born." },
      { q: "What if I was born on the cusp?", a: "You have one Sun sign, never two. The calculator shows the exact moment the Sun changed sign in UTC and in your birthplace local time. If you were born before it, you have the earlier sign, and if after, the later one. Use the local time on your birth record and the real birthplace." },
      { q: "Are cusp signs real?", a: "Not as a second Sun sign, because the Sun is in exactly one sign at any moment. The feeling of being between two signs is often explained by Mercury or Venus sitting in the neighbouring sign, since both stay close to the Sun, or by the degree of your Sun being very early or very late in its sign." },
      { q: "Why do zodiac date lists disagree?", a: "The Sun enters each sign at a different moment each year, and lists round that to a whole day. In our sample of 76 years the Sun entered Leo on 22 July in half of them and on 23 July in the other half, so no single date is right every year." },
      { q: "Do Sun sign dates change every year?", a: "Yes, by up to a day. The seasonal year is about 365.2422 days, so the moment of each change drifts about six hours later each year and resets after a leap day. Our sample of 76 years shows each sign starting on one of two or three dates." },
      { q: "Which birthdays are never on a cusp?", a: "In our 1950 to 2025 sample the Sun changed sign on only 28 different calendar dates in UTC. Every other date in a normal year is certain from the date alone. The twelve usual cusp areas are around 19 to 24 of each month, with the exact days varying by sign." },
      { q: "Is my Sun sign the same as my zodiac sign?", a: "Yes. Sun sign, star sign, birth sign and zodiac sign all mean the sign the Sun was in at your birth. Your Moon sign and Rising sign are separate placements that astrologers read alongside it." },
      { q: "Why does my Sun sign not feel like me?", a: "A Sun sign is one placement out of many. Your Moon sign, Rising sign, the planets near your Sun and the houses all change how it shows up. Many people feel closer to their Moon or Rising sign, and the Big 3 calculator shows all three." },
      { q: "How accurate is this Sun sign calculator?", a: "The astronomy is accurate to a small fraction of a degree. Our 2025 equinox and solstice times match the US Naval Observatory table to the minute. The real limit is the birth record: a one-day error changes the sign for about 1 person in 30, and a missed daylight saving hour matters only on a change day." },
      { q: "Is there a 13th zodiac sign?", a: "No. The Sun passes through the constellation Ophiuchus for about 18 days, but Western astrology uses twelve equal sectors measured from the March equinox, not the constellations, so there are twelve signs." },
      { q: "Does my birth city matter for my Sun sign?", a: "Only through the time zone. The Sun position is geocentric, so the place does not move it directly, but the place sets the time zone and daylight saving rule that convert your clock time to Universal Time, which matters on a change day." },
      { q: "What is the degree of my Sun sign?", a: "It shows how far into the sign the Sun was, from 0 to 30 degrees. The Sun covers about one degree a day, so the degree tells you roughly how many days after the change you were born. It also gives your decan, which is the ten degree third of the sign." },
      { q: "Is this Sun sign calculator free?", a: "Yes. It is free with no sign-up, and your details are used only to calculate your result." },
    ],
    related: ["/big-3", "/moon-sign", "/rising-sign", "/decan-calculator", "/birth-chart", "/chart-ruler-calculator", "/compatibility-calculator"],
  },
  "/chart-ruler-calculator": {
    path: "/chart-ruler-calculator", mode: "ruler", title: "Western Chart Ruler Calculator: Ruling Planet, Sign and House", h1: "Western chart ruler calculator: your ruling planet, its sign and house", eyebrow: "Chart ruler",
    description: "Find your chart ruler, the planet that rules your Rising sign, with its tropical sign, house, dignity and traditional and modern versions. Free, no sign-up.",
    lead: "Your chart ruler is the planet that rules your Rising sign. Enter your birth details to find it, see the sign and house it sits in, and read what that placement means.",
    short: { q: "What is my chart ruler?", a: "Your chart ruler is the planet that rules your Rising sign (Ascendant). Aries Rising has Mars, Taurus and Libra have Venus, Gemini and Virgo have Mercury, Cancer has the Moon, Leo has the Sun, Sagittarius has Jupiter and Capricorn has Saturn. Scorpio, Aquarius and Pisces Rising have two: Mars or Pluto, Saturn or Uranus, and Jupiter or Neptune. You need an exact birth time to know your Rising sign." },
    sections: [],
    faq: [
      { q: "What is a chart ruler in astrology?", a: "The chart ruler is the planet that rules the sign on your Ascendant, your Rising sign. Western astrologers treat it as the planet that steers the whole chart, and its sign, house and aspects show where your chart directs its energy." },
      { q: "How do I find my chart ruler?", a: "Find your Rising sign from your birth date, exact time and city, then match it to its ruling planet. Libra Rising has Venus, Capricorn Rising has Saturn. Then look at where that planet sits in your chart. The calculator on this page does all three steps." },
      { q: "Is the chart ruler the same as the ruler of my Sun sign?", a: "No. The chart ruler comes from your Rising sign and needs a birth time. The ruler of your Sun sign comes from your birth date alone, for example Mercury for Gemini. Many websites use the two terms loosely, but they are different placements." },
      { q: "Can I find my chart ruler without my birth time?", a: "Not accurately. The Rising sign changes about every two hours, and almost every sign boundary changes the ruling planet. Without a time you could have any of the twelve Rising signs, so you can check the Sun and Moon rulers but not the chart ruler." },
      { q: "Which ruler do I use for Scorpio, Aquarius or Pisces Rising?", a: "Traditional astrology uses Mars, Saturn and Jupiter. Modern astrology uses Pluto, Uranus and Neptune. Both are shown. A good method is to read both and give more weight to the one that is better placed, for example in an angular house or closely aspecting the Sun or Moon." },
      { q: "Does my chart ruler ever change?", a: "No. Your Rising sign is fixed at birth, so your chart ruler is fixed for life. What changes is which planets transit over it, and in relocation astrology the Rising sign, and so the ruler, changes with the city you stand in." },
      { q: "What does it mean if my chart ruler is in the 12th house?", a: "Astrologers read it as a chart that works inward. Solitude, imagination, rest and behind-the-scenes work matter, and the ruler often acts through influence more than display. It is a tendency, not a verdict." },
      { q: "What if my chart ruler is retrograde?", a: "A retrograde ruler is read as a planet whose energy turns inward before it expresses outward. It is common: in our sample about 37 percent of Saturn rulers and 31 percent of Jupiter rulers were retrograde, against about 7 percent for Venus. The Sun and Moon never retrograde." },
      { q: "What does it mean if my chart ruler is in its own sign?", a: "A planet in its own sign is in domicile and is read as working at home, so the chart tends to run smoothly. In our sample about 15 percent of chart rulers were in domicile and about 7 percent were exalted." },
      { q: "Is my chart ruler the same as my dominant planet?", a: "Not always. The chart ruler is fixed by the Rising sign. A dominant planet is scored by a weighting method such as angularity, dignity and aspects, and astrologers use different methods, so the two sometimes agree and often do not." },
      { q: "How accurate does my birth time need to be?", a: "More than for most placements. In our runs at New York, a 4 minute error changes the Rising sign in about 3 percent of births, 10 minutes in about 8 percent and 30 minutes in about 25 percent. Aries and Pisces Rising are the most sensitive because they rise fastest." },
      { q: "Is this chart ruler calculator free and tropical?", a: "Yes, it is free with no sign-up. It uses the Swiss Ephemeris and the tropical zodiac of standard Western astrology, with whole sign houses for the house reading." },
    ],
    related: ["/rising-sign", "/birth-chart", "/big-3", "/house-calculator", "/natal-retrograde-calculator", "/sun-sign-calculator", "/transit-calculator"],
  },
  "/element-balance-calculator": {
    path: "/element-balance-calculator", mode: "elements", title: "Element Balance Calculator: Fire, Earth, Air, Water (Free)", h1: "Element and modality balance calculator", eyebrow: "Elements",
    description: "See how many of your planets are in fire, earth, air and water signs, and cardinal, fixed and mutable. Find your dominant element. Free, no sign-up.",
    lead: "Count your planets by element and modality to find your dominant element and what your chart may be missing.",
    short: { q: "What is my dominant element in astrology?", a: "Count the planets, Sun to Pluto, by the element of their sign: fire (Aries, Leo, Sagittarius), earth (Taurus, Virgo, Capricorn), air (Gemini, Libra, Aquarius) and water (Cancer, Scorpio, Pisces). The element with the most planets is your dominant one." },
    sections: [
      { h: "The four elements", p: ["Fire signs are energetic and impulsive, earth signs practical and steady, air signs mental and social, and water signs emotional and intuitive. Each element appears in three signs, one for each modality.", "A chart with several planets in one element is read as having a strong theme, and an element with no planets is read as a gap you may fill through other people or work to develop."] },
      { h: "Cardinal, fixed and mutable", p: ["The modalities describe how a sign acts. Cardinal signs (Aries, Cancer, Libra, Capricorn) start things, fixed signs (Taurus, Leo, Scorpio, Aquarius) sustain them and mutable signs (Gemini, Virgo, Sagittarius, Pisces) adapt and change. The calculator counts both."] },
      { h: "Limits of the count", p: ["The balance is a simple count, so it treats the Moon and Pluto equally. For a fuller reading, look at the Sun, Moon and Rising sign, which many astrologers weight more heavily, and at the full birth chart.", OK] },
    ],
    faq: [
      { q: "What if I have no planets in an element?", a: "It is common. Astrologers read it as a quality you may find less natural or may seek in other people." },
      { q: "Does the count include the Rising sign?", a: "No. This tool counts the ten planets from the Sun to Pluto, so no birth time is needed." },
      { q: "Is the dominant element the same as my Sun element?", a: "Not always. Your Sun sign is one placement, while the dominant element comes from all ten." },
      { q: "What do the four elements mean in western astrology?", a: "Fire signs (Aries, Leo, Sagittarius) are energetic and expressive, earth signs (Taurus, Virgo, Capricorn) practical and steady, air signs (Gemini, Libra, Aquarius) social and mental, and water signs (Cancer, Scorpio, Pisces) emotional and intuitive. The balance in your chart shows which style you lean on." },
    ],
    related: ["/birth-chart", "/big-3", "/natal-retrograde-calculator"],
  },
  "/natal-retrograde-calculator": {
    path: "/natal-retrograde-calculator", mode: "retro", title: "Retrograde Planets in My Birth Chart Calculator (Free)", h1: "Which planets were retrograde at my birth?", eyebrow: "Natal retrogrades",
    description: "Find which planets were retrograde at your birth, with the sign, house and meaning of each. Free natal retrograde calculator, no sign-up.",
    lead: "Enter your birth details to see which planets were retrograde when you were born and what astrologers say it means.",
    short: { q: "What does a retrograde planet in my birth chart mean?", a: "A planet that is retrograde at birth appeared to move backward as seen from Earth. Astrologers read it as expressing that planet's themes in a more inward, delayed or unconventional way. It is marked ℞ in a chart. Having several retrograde planets is common." },
    sections: [
      { h: "How common are natal retrogrades?", p: ["Mercury is retrograde about a fifth of the time, Venus about seven percent and Mars about nine percent. Jupiter and Saturn are retrograde roughly a third of the time and the outer planets Uranus, Neptune and Pluto roughly two fifths. Most people are born with at least one or two retrograde planets.", "The Sun and Moon are never retrograde."] },
      { h: "How astrologers read them", p: ["The traditional view is that a retrograde planet works internally first and shows its themes later, or in a less obvious way. Retrograde Mercury is associated with a reflective mind, and retrograde Saturn with self-made discipline. The meanings are interpretations and not predictions, and " + OK.toLowerCase()] },
      { h: "Check your Mercury and the current sky", p: ["Find out when the next Mercury retrograde happens with the Mercury retrograde tracker, or see all upcoming retrogrades in the retrograde calendar. For your chart as a whole, use the free birth chart calculator."] },
    ],
    faq: [
      { q: "Is a retrograde planet bad?", a: "No. It is read as a different style rather than a weakness." },
      { q: "Do I need my birth time?", a: "No. Retrograde status depends on the date. A time adds the houses." },
      { q: "Is the planet really moving backward?", a: "No. It is an optical effect caused by the difference between Earth's speed and the planet's." },
      { q: "What if I have no retrograde planets?", a: "That is uncommon and means all ten planets were moving forward when you were born." },
    ],
    related: ["/mercury-retrograde", "/retrograde-calendar", "/birth-chart"],
  },
  "/planetary-hours-calculator": {
    path: "/planetary-hours-calculator", mode: "none", widget: "hours", title: "Planetary Hours Calculator: Today's Hours by City (Free)", h1: "Planetary hours calculator", eyebrow: "Planetary hours",
    description: "Free planetary hours calculator. See the ruling planet of every hour of the day and night for your city, based on local sunrise and sunset.",
    lead: "Find the ruling planet of each hour of the day for your city, with the current hour highlighted.",
    short: { q: "What are planetary hours?", a: "Planetary hours are an ancient system that divides the time from sunrise to sunset, and from sunset to the next sunrise, into twelve equal parts each. Each hour is ruled by one of the seven traditional planets in the Chaldean order, starting with the ruler of the day." },
    sections: [
      { h: "How planetary hours are calculated", p: ["The day is divided into twelve hours from sunrise to sunset and the night into twelve hours from sunset to the next sunrise. In summer the day hours are longer than 60 minutes and the night hours shorter, and in winter the reverse.", "The first hour after sunrise belongs to the ruler of the day: the Sun on Sunday, the Moon on Monday, Mars on Tuesday, Mercury on Wednesday, Jupiter on Thursday, Venus on Friday and Saturn on Saturday. The following hours run in the order Saturn, Jupiter, Mars, Sun, Venus, Mercury, Moon, and then repeat."] },
      { h: "Traditional uses", p: ["Planetary hours come from medieval and Renaissance astrology. The tradition links each hour to activities of its ruler, for example Mercury hours to writing and study, Venus hours to love and money, and Mars hours to exercise and competition. Today it is used as a way of choosing a moment for an activity. It is a tradition, and " + OK.toLowerCase()] },
      { h: "Cities and time zones", p: ["Sunrise and sunset are calculated for the exact place you pick, and times are shown in that city's local time zone. Cities inside the polar circles have no regular sunrise and sunset in part of the year, so they are not supported."] },
    ],
    faq: [
      { q: "Why are the hours not 60 minutes long?", a: "Each is one twelfth of the daylight or of the night, so they vary with the season and latitude." },
      { q: "What is the ruler of the first hour of the day?", a: "The ruler of the weekday: Sun, Moon, Mars, Mercury, Jupiter, Venus or Saturn." },
      { q: "Does the day start at midnight?", a: "No. The planetary day starts at sunrise." },
      { q: "Do planetary hours affect me?", a: "There is no scientific evidence for this. It is a traditional framework used for planning." },
    ],
    related: ["/todays-sky", "/void-of-course-moon", "/moon-phase-calendar"],
  },
  "/vertex-calculator": {
    path: "/vertex-calculator", mode: "focus", focus: "Vertex", title: "Vertex Calculator: Find Your Vertex Sign (Free)", h1: "Vertex calculator: find your Vertex sign", eyebrow: "Vertex", 
    description: "Free Vertex calculator. Find your Vertex sign and house from your exact birth time and place, with its meaning. No sign-up.",
    lead: "The Vertex is a sensitive point on the western side of the chart, linked to fated-feeling meetings. Enter your exact birth details to find it.",
    short: { q: "What is the Vertex in astrology?", a: "The Vertex is a calculated point in the western half of the chart, where the prime vertical crosses the ecliptic. It is usually found near the 7th house cusp, and astrologers link it to fated-feeling meetings, turning points and encounters that arrive through other people." },
    sections: [
      { h: "How the Vertex is defined", p: ["The Vertex is where the prime vertical, the great circle running east to west through the point overhead, crosses the Sun's path (the ecliptic) in the west. Like the Rising sign, it depends on your exact birth time and place.", "The point opposite it is the Anti-Vertex, which is in the east. The Vertex is a modern point, used in Western astrology since the twentieth century, and it is not part of traditional astrology."] },
      { h: "What astrologers say it means", p: ["In synastry, a planet of one person on the other's Vertex is read as a sign of a meeting that feels fated. In a single chart, the Vertex sign and house are read as the area where life brings significant encounters or events you did not plan.", OK] },
      { h: "Vertex and the rest of your chart", p: ["See where your Vertex sits among the planets in your birth chart, and compare two charts with the compatibility calculator. The Vertex needs your birth time, because it moves through a sign in only a couple of hours."] },
    ],
    faq: [
      { q: "Do I need my birth time for the Vertex?", a: "Yes. It changes sign about every two hours, so an exact time and place are needed." },
      { q: "Which house system does the Vertex use?", a: "It is calculated by the Swiss Ephemeris. The Vertex does not depend on the house system." },
      { q: "Is the Vertex a planet?", a: "No. It is a mathematical point in the chart, like the Ascendant and Midheaven." },
      { q: "What is the Anti-Vertex?", a: "The point exactly opposite the Vertex, in the east of the chart." },
    ],
    related: ["/rising-sign", "/midheaven-calculator", "/compatibility-calculator"],
  },
  "/part-of-fortune-calculator": {
    path: "/part-of-fortune-calculator", mode: "focus", focus: "Part of Fortune", title: "Part of Fortune Calculator: Find Your Lot of Fortune", h1: "Part of Fortune calculator", eyebrow: "Part of Fortune",
    description: "Free Part of Fortune (Lot of Fortune) calculator. Find its sign and house from your exact birth time and place, with its meaning. No sign-up.",
    lead: "The Part of Fortune is a calculated point that astrologers have used for two thousand years. Enter your exact birth details to find yours.",
    short: { q: "What is the Part of Fortune?", a: "The Part of Fortune (Lot of Fortune) is a point found from the Ascendant, Sun and Moon. In a day chart it is Ascendant plus Moon minus Sun, and in a night chart it is Ascendant plus Sun minus Moon. Astrologers read its sign and house as where ease, luck and natural well-being tend to show up." },
    sections: [
      { h: "How the Lot of Fortune is calculated", p: ["The Part of Fortune is a Hellenistic point, one of the Arabic or Greek lots, and it reflects the relation of the Moon to the Sun measured from the Ascendant. Because it uses the Ascendant it requires an exact birth time.", "The formula depends on whether you were born in the day (Sun above the horizon) or at night. The calculator picks the right one."] },
      { h: "What it means", p: ["Hellenistic astrologers linked the Part of Fortune to the body and material circumstances, and the Sun-based Lot of Spirit to the mind and purpose. Modern astrologers read it as a place of natural flow: the house it falls in is where things tend to come more easily.", OK] },
      { h: "Reading it in your chart", p: ["Look at the sign and house in the result, then see the whole chart in the free birth chart calculator. The ruler of the sign is read as the planet that supports it."] },
    ],
    faq: [
      { q: "Do I need my birth time?", a: "Yes, because the Part of Fortune uses the Ascendant, which changes sign every couple of hours." },
      { q: "Is the formula different at night?", a: "Yes. At night the Sun and Moon swap places in the formula." },
      { q: "Is the Part of Fortune a planet?", a: "No. It is a calculated point, not a body in the sky." },
      { q: "What is the Lot of Spirit?", a: "The companion lot, calculated with the Sun and Moon reversed. This calculator shows the Part of Fortune only." },
    ],
    related: ["/rising-sign", "/vertex-calculator", "/birth-chart"],
  },
  "/composite-chart-calculator": {
    path: "/composite-chart-calculator", mode: "none", widget: "synastry", title: "Composite Chart Calculator: Relationship Chart (Free)", h1: "Composite chart calculator", eyebrow: "Composite chart",
    description: "Free composite chart calculator. Combine two birth charts into a midpoint chart that shows the relationship's Sun, Moon and Rising sign. No sign-up.",
    lead: "Enter two birth dates to see the composite chart of your relationship, along with the synastry links between you.",
    short: { q: "What is a composite chart?", a: "A composite chart is a single chart built from the midpoints between each pair of planets in two people's birth charts. It describes the relationship as its own entity: the composite Sun is its purpose, the composite Moon its emotional climate and the composite Rising sign how it looks from outside." },
    sections: [
      { h: "How a composite chart is made", p: ["For each planet, the composite takes the midpoint of the two natal positions, along the shorter arc. The Sun of one person and the Sun of the other produce the composite Sun, and so on for every planet. The results are a chart that belongs to neither person.", "The Rising sign and Midheaven are built from the midpoints of the two people's angles, so they need both birth times. Without them the angles are left out."] },
      { h: "Composite versus synastry", p: ["Synastry compares the two charts, asking how one person's planets touch the other's. The composite treats the pair as a third chart. Astrologers often use both, since synastry describes how two people feel with each other and the composite how the relationship works.", "The calculator shows both from the same entry: a composite Sun, Moon and Rising sign, and the strongest links between the charts."] },
      { h: "A word of caution", p: ["A composite chart is a way to describe a relationship, not a verdict on it. Any combination has strengths and challenges, and " + OK.toLowerCase()] },
    ],
    faq: [
      { q: "Do I need both birth times?", a: "No, but the Moon is approximate without them and the composite Rising sign needs both times." },
      { q: "What is the difference between composite and Davison charts?", a: "A composite uses midpoints of planet positions. A Davison chart uses the midpoint of the two birth dates, times and places, which gives a real chart for a real moment. This calculator uses the composite." },
      { q: "What does the composite Sun mean?", a: "The purpose or central theme of the relationship." },
      { q: "Is a composite chart accurate?", a: "It is a mathematically exact midpoint chart. Whether it describes a relationship is a matter of interpretation." },
    ],
    related: ["/compatibility-calculator", "/venus-sign", "/birth-chart"],
  },
  "/draconic-chart-calculator": {
    path: "/draconic-chart-calculator", mode: "draconic", title: "Draconic Chart Calculator: Your Soul Chart (Free)", h1: "Draconic chart calculator", eyebrow: "Draconic chart",
    description: "Free draconic chart calculator. See your planets measured from the North Node, the chart astrologers call the soul chart. No sign-up.",
    lead: "Enter your birth details to see your draconic chart, with every planet measured from your North Node.",
    short: { q: "What is a draconic chart?", a: "A draconic chart is made by setting your North Node at 0° Aries and moving every planet back by the same amount, so every position is measured from the Node. Some astrologers read it as a chart of the soul or deeper purpose, set against the birth chart, which is read as the personality." },
    sections: [
      { h: "How the draconic chart is calculated", p: ["The word draconic refers to the dragon, the traditional symbol of the lunar nodes. Each placement in your chart is moved back by the longitude of your North Node, so that the North Node falls at 0° Aries. Each planet keeps its angle to the Node and to every other planet.", "The calculator uses the True North Node. The Ascendant and Midheaven are moved the same way and need a birth time."] },
      { h: "How astrologers use it", p: ["Draconic astrology is a modern technique. Astrologers who use it compare the draconic and tropical positions, and look for planets that are in the same sign in both, or draconic planets that conjunct tropical ones, as places where soul and personality line up.", OK] },
      { h: "Keep it in perspective", p: ["The draconic zodiac is a niche, optional lens. Your Sun, Moon and Rising sign in the standard birth chart remain the core of a Western reading. Compare the two in the table, and see the rest of your chart in the free birth chart calculator."] },
    ],
    faq: [
      { q: "Do I need my birth time?", a: "Not for the planets. The Ascendant and Midheaven in the draconic chart need your birth time." },
      { q: "Which North Node is used?", a: "The True North Node. The Mean Node differs from it by up to about 1.5 degrees." },
      { q: "Is the draconic chart the same as the sidereal chart?", a: "No. The sidereal zodiac shifts everything by about 24 degrees, while the draconic shifts it by the position of your North Node." },
      { q: "What does a draconic Sun mean?", a: "Followers of the technique read it as the soul's purpose or essential identity." },
    ],
    related: ["/north-node-calculator", "/birth-chart", "/north-node-return-calculator"],
  },
  "/decan-calculator": {
    path: "/decan-calculator", mode: "decans", title: "Decan Calculator: Find Your Zodiac Decans (Free)", h1: "Decan calculator: what is my decan?", eyebrow: "Decans",
    description: "Find the decan of your Sun, Moon and every planet, with the Chaldean decan ruler of each. Free zodiac decan calculator, no sign-up.",
    lead: "Each sign is divided into three decans of ten degrees. Enter your birth details to find the decan and decan ruler of your Sun and planets.",
    short: { q: "What is a decan in astrology?", a: "A decan is a ten-degree third of a zodiac sign, so each sign has three. In the Chaldean system the decans are ruled in order by the seven traditional planets, starting with Mars at 0° Aries. A decan adds a second planetary flavour to a sign placement." },
    sections: [
      { h: "How the decans are counted", p: ["The first decan covers 0 to 9 degrees of a sign, the second 10 to 19 degrees and the third 20 to 29 degrees. A Sun at 14° Leo is in the second decan of Leo.", "The Chaldean decans use the order Saturn, Jupiter, Mars, Sun, Venus, Mercury, Moon, repeated around the zodiac from 0° Aries, which gives Mars, Sun and Venus to the three decans of Aries."] },
      { h: "Two systems", p: ["The Chaldean decans are the traditional ones, dating to Hellenistic astrology. Many modern books use a different system, the triplicity decans, in which the three decans of a sign are ruled by that sign and the next two signs of the same element. This calculator uses the Chaldean decans, and a double check with a book using the other system may differ."] },
      { h: "Using your decan", p: ["The decan ruler is read as a secondary influence on the sign: a Leo Sun in the third decan, for example, is described as having a Mars flavour on top of Leo's Sun rulership. It is a refinement, not a replacement for the sign. " + OK] },
    ],
    faq: [
      { q: "What is the decan of 15 degrees Aries?", a: "The second decan, which is ruled by the Sun in the Chaldean system." },
      { q: "Do I need my birth time?", a: "No for planets other than the Moon, which can change decan within a day. A time adds the Ascendant and Midheaven." },
      { q: "What is the difference between Chaldean and triplicity decans?", a: "The Chaldean decans follow the order of the seven planets. The triplicity decans use the signs of the same element." },
      { q: "How are decans used in western astrology?", a: "A decan is a ten-degree slice of a sign, so each sign has three. Each decan carries a sub-ruling planet, which adds a second flavour to the sign and helps tell apart people who share a Sun sign." },
    ],
    related: ["/sun-sign-calculator", "/big-3", "/birth-chart"],
  },
};
for (const a of ASTEROIDS) WAVE3_DEFS[a.path] = ast(a);
for (const r of RETURNS) WAVE3_DEFS[r.path] = ret(r);
