// Long-form angel number content. Interpretations are traditional and offered for reflection.
export type AngelExtra = {
  meaning: string[];
  single: string;
  together: string;
  twin: string;
  career: string;
  money: string;
  spiritual: string;
  actions: string[];
  faqs: { q: string; a: string }[];
};

export const ANGEL_EXTRA: Record<string, AngelExtra> = {
  "000": {
    meaning: [
      "000 is the number of the clean slate. Zero is the only digit that stands for nothing and for everything at once, and tripling it is read as a pause between one cycle and the next: something has wrapped up, and the next thing has not taken shape yet.",
      "People often notice 000 at a reset point, such as a new job, the end of a relationship or a move, or when a meter or odometer rolls over. The usual reading is that the gap is not empty. It is room to choose what comes next on purpose instead of by habit.",
    ],
    single: "A reset in how you date. Notice which patterns you keep repeating and decide which ones you are done with before you start something new.",
    together: "A chance to start a chapter fresh as a couple: drop an old argument, change a routine or have the conversation you have both been postponing.",
    twin: "In twin flame language, 000 is read as a pause or reset in the connection, a time to focus on yourself rather than chase the other person.",
    career: "A natural point to rethink direction. Treat it as permission to start a project, change a habit or take a course, not as a sign that you must quit.",
    money: "A good moment to look at your money from zero: list what comes in and goes out, and decide what you would build if you started today.",
    spiritual: "Zero is read as wholeness and potential. Many people use 000 as a cue for quiet, meditation or simply noticing what they want before acting.",
    actions: ["Write down one thing that has ended and one thing you want to begin.", "Clear something physical: a drawer, an inbox, a calendar.", "Pick one small first step and do it within a day."],
    faqs: [
      { q: "Is 000 a bad sign?", a: "No. It is usually read as a reset or a blank page, not a warning. Endings and beginnings are both part of its meaning." },
      { q: "Why do I see 000 on clocks?", a: "On a 24-hour clock 00:00 shows once a day at midnight. On most 12-hour clocks it never appears, so people more often see 000 on receipts, odometers and order numbers." },
    ],
  },
  "111": {
    meaning: [
      "111 is the number of first steps. One stands for the self, beginnings and will, and repeating it three times is read as a strong nudge that your thoughts and intentions are shaping what happens next.",
      "People often report seeing 111 when they are about to start something, or when they keep circling an idea they have not acted on. The usual reading is: pay attention to what you focus on, because that is where your energy is going.",
    ],
    single: "Be clear about what you want in a partner and say it, first to yourself. 111 is read as a sign that a new connection can start from a single honest step.",
    together: "Look at what you each want next. 111 suggests renewing intentions as a couple, such as a shared goal or a fresh start after a rough patch.",
    twin: "111 is often read as an early sign in twin flame stories: a sudden recognition or a meeting that feels significant from the first moment.",
    career: "A good time to start: pitch the idea, apply for the role, open the document. Ones favour action and independence over waiting for permission.",
    money: "Start the habit you keep postponing, such as a savings transfer, a budget or a side project, even at a small scale.",
    spiritual: "Read as alignment between thought and action. Some people treat 111 as a reminder to replace a worry with a clear intention.",
    actions: ["Write one intention in a single sentence.", "Notice the thought you had just before you saw 111.", "Take the first concrete step within 24 hours."],
    faqs: [
      { q: "What does 111 mean in love?", a: "A new beginning or a clearer intention: knowing what you want and taking the first step toward it." },
      { q: "Is 111 a manifestation number?", a: "Many people use it that way, as a reminder that focus shapes action. Treat it as a prompt to act on your intention, not as a guarantee." },
    ],
  },
  "222": {
    meaning: [
      "222 is the number of balance and patience. Two stands for partnership, cooperation and duality, and repeated it is read as a reassurance that things are coming together, even if slowly.",
      "It tends to appear when people feel impatient or unsure whether a plan or relationship is working. The traditional message is to keep tending it: trust the process, listen and stay steady rather than force an outcome.",
    ],
    single: "A sign to stay open and patient. 222 is read as the right connection growing at its own pace, often through friends or shared interests.",
    together: "Give and take. 222 asks for listening, fairness and small acts of cooperation that keep a partnership balanced.",
    twin: "In twin flame language, 222 is read as harmony and reunion energy, a sign that two people are moving back toward balance.",
    career: "Teamwork over solo effort. Good for negotiation, partnerships and collaboration rather than going it alone.",
    money: "Balance spending and saving. 222 favours steady, shared plans, such as a joint budget, over risky moves.",
    spiritual: "Read as trust. Many people use 222 as a cue to slow down, breathe and stop forcing things.",
    actions: ["Name one relationship that needs more listening and less talking.", "Make one cooperative move at work.", "Let one situation unfold for a week without pushing it."],
    faqs: [
      { q: "What does 222 mean for twin flames?", a: "It is usually read as balance and reunion energy: the connection moving toward harmony." },
      { q: "Why do I keep seeing 2:22?", a: "It shows twice a day on a 12-hour clock. If you check the time often, you will catch it now and then by chance, and noticing it once makes you more likely to notice it again." },
    ],
  },
  "333": {
    meaning: [
      "333 is the number of expression and support. Three stands for creativity, communication and growth, and tripling it is read as encouragement to speak, create and share.",
      "People often notice 333 when they are holding back an idea or a feeling. The traditional reading is that you are supported, so you can afford to be seen: say it, make it, put it out there.",
    ],
    single: "Let people see more of your personality. 333 favours meeting someone through creativity, humour or a shared project.",
    together: "Communicate openly and bring play back into the relationship. 333 is read as warmth growing through honest conversation.",
    twin: "Read as growth and support in the connection: both people expanding, often through communication.",
    career: "Share your ideas, write, present or teach. Threes favour visible, creative work and collaboration with support around you.",
    money: "Growth through creativity: a side project, freelance work or an idea worth pitching.",
    spiritual: "Read as being supported and guided. Many people take 333 as encouragement to trust their voice.",
    actions: ["Share one idea you have been sitting on.", "Make something small this week, just to make it.", "Tell someone what you appreciate about them."],
    faqs: [
      { q: "What does 333 mean spiritually?", a: "It is read as support and encouragement to express yourself: creativity, communication and growth." },
      { q: "What is 333 in numerology?", a: "3 + 3 + 3 = 9, the number of completion, so 333 is also read as growth leading toward a natural finish." },
    ],
  },
  "444": {
    meaning: [
      "444 is the number of foundations and protection. Four stands for structure, stability and hard work, like the four corners of a building, and tripled it is read as reassurance that you are on solid ground.",
      "It often appears when people are working steadily on something long term and wondering whether it is worth it. The usual message: keep building, you are protected, and the work is adding up.",
    ],
    single: "Look for steadiness rather than sparks. 444 favours a relationship built slowly on trust and shared values.",
    together: "Commitment and security. 444 is read as a good sign for building something lasting, such as moving in or making long-term plans.",
    twin: "Read as a stable phase in the connection, built on patience and practical effort rather than intensity.",
    career: "Discipline pays off. Good for systems, routines, qualifications and steady progress rather than shortcuts.",
    money: "Build the base: an emergency fund, a plan, sensible structure. 444 is read as slow, reliable growth.",
    spiritual: "Read as protection and grounding. Many people use 444 as a cue to steady themselves and keep going.",
    actions: ["Pick one routine to strengthen this week.", "Finish a task you have half built.", "Write down what is already stable in your life."],
    faqs: [
      { q: "Is 444 a warning?", a: "It is usually read as reassurance and protection, not a warning: you are building on solid ground." },
      { q: "What does 444 mean in love?", a: "Stability and commitment: trust built day by day and a relationship with a strong foundation." },
    ],
  },
  "555": {
    meaning: [
      "555 is the number of change. Five stands for movement, freedom and adventure, and tripled it is read as a sign that a shift is arriving or already under way.",
      "People often notice 555 before or during a big transition, such as a move, a job change or a breakup. The traditional message is to stay flexible: the change is making room for something that fits better.",
    ],
    single: "Expect the unexpected. 555 is read as new people and fresh experiences arriving, especially through travel or a change of routine.",
    together: "The relationship is evolving. Let it change shape instead of holding on to how it used to be.",
    twin: "Read as a turning point, a phase of change that moves the connection forward or redefines it.",
    career: "A new direction, role or opportunity may open. Stay adaptable and be ready to say yes to something different.",
    money: "Changes in income or spending. Keep some flexibility and avoid locking yourself in just before a shift.",
    spiritual: "Read as freedom and growth through change. Many people take 555 as a cue to let go of control.",
    actions: ["Name the change you are resisting.", "Say yes to one new experience this week.", "Loosen one plan that no longer fits."],
    faqs: [
      { q: "Is 555 good or bad?", a: "Neither. It is read as change, which can feel uncomfortable but usually brings something that fits better." },
      { q: "What does 555 mean in love?", a: "A relationship or your view of love is changing. Let it evolve rather than forcing it to stay the same." },
    ],
  },
  "666": {
    meaning: [
      "666 has a scary reputation from pop culture, but in angel number tradition it is read as a call to rebalance, not as anything sinister. Six stands for home, care, responsibility and the material world.",
      "Seeing 666 is usually read as a nudge that worry, work or material concerns have taken over, and that it is time to bring attention back to the people you love and to your own well-being.",
    ],
    single: "Check whether fear or old hurt is shaping your choices. 666 asks you to look after yourself first.",
    together: "Rebalance home life. 666 is read as a reminder to give time and care to the relationship, not just to logistics.",
    twin: "Read as a call to heal and rebalance within yourself before the connection can move forward.",
    career: "Overwork or overthinking. Step back, rest and reset your priorities.",
    money: "Money worries may be crowding out everything else. Make a plan, then put the worry down.",
    spiritual: "Read as a return to centre: balance between body, mind and the material world.",
    actions: ["Name the worry that has taken over.", "Spend unhurried time with someone you love.", "Rest without guilt for one evening."],
    faqs: [
      { q: "Is 666 an evil number?", a: "Not in angel number tradition. It is read as a nudge to rebalance your priorities, especially between worry, work and the people you care about." },
      { q: "Why do I see 666?", a: "It never appears on a standard clock, so people usually see it on receipts, prices and plates. Its reputation makes it stand out more than other numbers." },
    ],
  },
  "777": {
    meaning: [
      "777 is the number of insight and inner wisdom. Seven is linked with study, reflection and the search for meaning, and tripled it is read as a sign that you are on the right track in your learning.",
      "People often see 777 during a period of reflection, study or spiritual curiosity. The usual message is to trust your intuition and keep learning, because quiet progress counts.",
    ],
    single: "Know yourself first. 777 favours depth over quantity in dating, and connections that grow through real conversation.",
    together: "Understanding deepens the bond. 777 is read as a time to talk about meaning, values and what you each want from life.",
    twin: "Read as a spiritual phase in the connection, with learning and insight on both sides.",
    career: "Study, research and refining your expertise. Good for courses, deep work and trusting your own judgement.",
    money: "Learn before you act: read, compare and research decisions instead of following the crowd.",
    spiritual: "One of the most spiritual numbers in the tradition, read as alignment with intuition and inner guidance.",
    actions: ["Spend an hour learning something you are curious about.", "Write down a gut feeling you keep ignoring.", "Take a quiet walk without your phone."],
    faqs: [
      { q: "Is 777 lucky?", a: "It is widely seen as lucky, but in angel number tradition it means insight and inner wisdom more than chance." },
      { q: "What does 777 mean spiritually?", a: "Alignment with intuition, learning and inner guidance: a sign that reflection is paying off." },
    ],
  },
  "888": {
    meaning: [
      "888 is the number of abundance and flow. Eight is linked with power, resources and cycles, and on its side it looks like the infinity sign. Tripled, it is read as effort and reward coming into balance.",
      "People often notice 888 after a long stretch of work, when results start to show. The traditional message is that what you have put in is coming back, so receive it and keep the flow going.",
    ],
    single: "Value yourself. 888 is read as attracting partners who match your worth when you stop settling.",
    together: "Generosity and reciprocity. 888 favours fair exchange and mutual support in a relationship.",
    twin: "Read as a cycle completing and renewing, karmic balance in the connection.",
    career: "Recognition, promotion or stability after sustained effort. Good for negotiating your worth.",
    money: "Abundance and financial flow. A good time to plan, invest sensibly and share what you can.",
    spiritual: "Read as infinite flow, the idea that what you give and what you receive are connected.",
    actions: ["Ask for what your work is worth.", "Accept one offer of help.", "Give something away to someone who needs it."],
    faqs: [
      { q: "Does 888 mean money is coming?", a: "It is read as abundance and reward for effort, often including money, but treat it as encouragement rather than a prediction." },
      { q: "What does 888 mean in love?", a: "Balance, generosity and a relationship where both people give and receive fairly." },
    ],
  },
  "999": {
    meaning: [
      "999 is the number of completion. Nine is the last single digit, linked with endings, wisdom and service, and tripled it is read as a chapter closing so that another can begin.",
      "People often see 999 at the end of something, such as a job, a relationship or a phase of life. The usual message is to finish well, with gratitude, and to make space for what is next.",
    ],
    single: "Let go of an old story about love. 999 is read as clearing space before something new can arrive.",
    together: "A phase of the relationship is ending. That can mean a natural transition to a new stage, not necessarily a breakup.",
    twin: "Read as the end of one cycle in the connection, often a release that brings closure or a new start.",
    career: "Finish what you started, tie up loose ends and get ready for a new role or direction.",
    money: "Close old accounts, clear debts or end spending that no longer serves you.",
    spiritual: "Read as wisdom, release and a call to serve others with what you have learned.",
    actions: ["Name one thing that is finished.", "Thank someone who was part of a chapter that is closing.", "Clear one obligation off your list."],
    faqs: [
      { q: "Does 999 mean a breakup?", a: "Not necessarily. It is read as completion: one phase ending so another can begin, which can be a new stage of the same relationship." },
      { q: "What is 999 in numerology?", a: "9 + 9 + 9 = 27, and 2 + 7 = 9, so it reinforces the theme of completion." },
    ],
  },
  "1010": {
    meaning: [
      "1010 combines one, the number of beginnings, with zero, potential, twice over. It is read as a call to step forward on your path with confidence, and a reminder that you have support for what you start.",
      "People often see 10:10 on clocks during a period of personal growth. The traditional message is to keep going, stay positive and trust that you are moving in the right direction.",
    ],
    single: "Put yourself out there a little more than usual. 1010 favours courage and a bit of vulnerability.",
    together: "Grow together. 1010 is read as a sign to support each other's goals and step into a new stage.",
    twin: "Read as spiritual growth in the connection, with each person stepping into a new level of awareness.",
    career: "Take the initiative. Momentum follows a first decisive move.",
    money: "Start the plan and trust it. 1010 favours consistent action over waiting for perfect timing.",
    spiritual: "Read as awakening and personal development: you are growing into a new version of yourself.",
    actions: ["Take the step you have been rehearsing.", "Write down how you have grown this year.", "Ask for support with one goal."],
    faqs: [
      { q: "What does 10:10 mean on a clock?", a: "It is read as encouragement to step forward and keep growing. It shows twice a day on a 12-hour clock and once on a 24-hour clock." },
      { q: "What is 1010 in numerology?", a: "1 + 0 + 1 + 0 = 2, the number of balance and partnership." },
    ],
  },
  "1111": {
    meaning: [
      "1111 is the best known angel number. Four ones in a row are read as a moment of awareness: a doorway where your thoughts, intentions and actions line up. Many people make a wish when they see 11:11.",
      "People notice 1111 at moments of change or clarity. The traditional message is to pay attention to what you are thinking and choose your focus deliberately, because this is a moment to set intentions.",
    ],
    single: "Be clear about what you will and will not accept. 1111 is read as a strong sign for a meaningful new connection.",
    together: "Recommit with intention. 1111 suggests aligning your goals as a couple.",
    twin: "1111 is the number most linked with twin flames, read as recognition, awakening or the start of the connection.",
    career: "Align your work with what you really want. A good moment to set a clear goal and act on it.",
    money: "Decide what you are building and why. 1111 favours intentional choices over impulse.",
    spiritual: "Read as an awakening code, a reminder that you are aware and that this moment matters.",
    actions: ["Make one clear wish or intention and write it down.", "Notice what you were thinking at 11:11.", "Drop one goal that is not really yours."],
    faqs: [
      { q: "Why do people make a wish at 11:11?", a: "It is a popular tradition that treats 11:11 as a moment of alignment. The wish works best as a clear intention you then act on." },
      { q: "What does 1111 mean for twin flames?", a: "It is the number most linked with twin flames, read as recognition, awakening or the beginning of the connection." },
    ],
  },
  "1212": {
    meaning: [
      "1212 combines one, new beginnings, with two, balance and partnership. It is read as encouragement to keep faith in your path and to stay positive while you build something new.",
      "People often see 12:12 when they are in the middle of a project and losing steam. The usual message: keep going, support is near, and you are closer than it feels.",
    ],
    single: "Trust the pace. 1212 is read as a sign that the right person is coming as you grow into your own life.",
    together: "Support each other through change. 1212 favours patience and teamwork in a relationship.",
    twin: "Read as encouragement to trust the connection's timing and keep growing individually.",
    career: "Keep building and stay optimistic. Momentum is closer than it looks.",
    money: "Steady progress. Keep going with your plan instead of switching strategy out of impatience.",
    spiritual: "Read as faith: trust that your efforts are adding up and that you are supported.",
    actions: ["List three things that are going right.", "Take one more step on a stalled project.", "Ask someone for encouragement."],
    faqs: [
      { q: "What does 12:12 mean?", a: "It is read as encouragement to keep faith and keep building. It shows twice a day on a 12-hour clock and once on a 24-hour clock." },
      { q: "What is 1212 in numerology?", a: "1 + 2 + 1 + 2 = 6, the number of home, care and responsibility." },
    ],
  },
  "1234": {
    meaning: [
      "1234 is the number of simple next steps. The sequence counts upward, and it is read as a reminder that progress happens one step after another, in order.",
      "People often notice 12:34 when they feel overwhelmed or stuck at the start of something big. The traditional message is to simplify: break it down, begin with the first step and let momentum build.",
    ],
    single: "Take things in order. 1234 favours letting a connection unfold naturally without rushing.",
    together: "Progress step by step. Good for planning your next stage as a couple, one decision at a time.",
    twin: "Read as gradual progress in the connection, each phase building on the last.",
    career: "Break the goal into steps and start with the first one. Small actions add up.",
    money: "Simple systems work best: one account, one budget, one goal at a time.",
    spiritual: "Read as trust in the process: life moving forward in its natural order.",
    actions: ["Write the next three steps of a goal.", "Do step one today.", "Remove one complication from your plans."],
    faqs: [
      { q: "What does 12:34 mean on a clock?", a: "It is read as a reminder to take things one step at a time. It shows twice a day on a 12-hour clock and once on a 24-hour clock." },
      { q: "What is 1234 in numerology?", a: "1 + 2 + 3 + 4 = 10, and 1 + 0 = 1, the number of new beginnings." },
    ],
  },
};
