// Full 78-card Rider-Waite-Smith deck: 22 Major Arcana + 56 Minor Arcana.
import { MAJOR_ARCANA, type Card } from "./tarot";

type Row = [string[], string, string]; // keywords, upright, reversed

const RANKS = ["Ace", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Page", "Knight", "Queen", "King"];

const SUITS: Record<string, Row[]> = {
  Wands: [
    [["inspiration", "spark", "potential"], "A spark of inspiration and a fresh chance to begin something with energy.", "An idea that is not ready yet, or delays and distractions that dim the spark."],
    [["planning", "decision", "horizon"], "You stand at the edge of the familiar, planning your next move and weighing what lies ahead.", "Fear of the unknown or too little planning. Clarify your own goals before you leap."],
    [["expansion", "foresight", "progress"], "Your plans are moving. Look ahead, because what you set in motion is beginning to return.", "Playing small or unexpected delays. Widen your view and be patient with the timing."],
    [["celebration", "harmony", "home"], "A moment to celebrate and feel at home. Stability and joy after effort.", "Tension at home, a celebration that feels hollow, or a time of transition between places."],
    [["conflict", "competition", "friction"], "Clashing views and competing energies. The friction is real but can sharpen everyone.", "Inner conflict, avoiding a confrontation, or tension finally easing."],
    [["victory", "recognition", "confidence"], "Success and recognition earned through effort. Let yourself be seen.", "Success that goes unseen, ego getting in the way, or a stumble after public praise."],
    [["defence", "perseverance", "stand"], "You hold the high ground and must defend it. Stand firm in what you believe.", "Exhaustion and feeling overwhelmed. Decide whether this fight is worth the cost."],
    [["speed", "movement", "messages"], "Things move quickly. News, travel and progress arrive all at once.", "Delays and frustration, or resisting a change that is already underway."],
    [["resilience", "boundaries", "persistence"], "Battered but standing. You are close to the end, so stay guarded and keep going.", "Running on empty, defensiveness, or seeing threats everywhere. Rest before you press on."],
    [["burden", "responsibility", "effort"], "You are carrying too much. The work is nearly done, but the load needs sharing.", "Trying to do everything alone. Delegate, put something down, or release what is not yours."],
    [["curiosity", "enthusiasm", "message"], "A spirited beginner with a new idea or message. Explore with open curiosity.", "An idea not yet formed, scattered effort, or self-limiting beliefs."],
    [["passion", "action", "adventure"], "Fiery, fast and daring. Great energy for action, though impatience can run ahead.", "Haste, scattered energy or frustration. Slow down enough to finish things."],
    [["confidence", "warmth", "independence"], "Confident, warm and magnetic. She leads by being fully herself.", "Self-doubt, withdrawal, or rebuilding your sense of self before stepping forward."],
    [["vision", "leadership", "honour"], "A natural leader with vision and integrity who turns ideas into reality.", "Impulsiveness, unrealistic expectations or a heavy-handed use of power."],
  ],
  Cups: [
    [["new love", "compassion", "creativity"], "An overflowing of feeling: new love, compassion or a creative opening.", "Emotions held back or blocked. Self-love may need to come before anything new."],
    [["partnership", "attraction", "mutual respect"], "A meeting of hearts. Mutual attraction and a balanced, honest connection.", "Imbalance or distrust in a bond, or a break in communication."],
    [["friendship", "celebration", "community"], "Joy shared with friends and community. Celebrate and support one another.", "Overindulgence, gossip or feeling left out of the circle."],
    [["apathy", "contemplation", "reevaluation"], "Turned inward and uninterested in what is offered. Pause, but notice what you are overlooking.", "Coming out of withdrawal and noticing new offers again."],
    [["loss", "regret", "grief"], "Grief and a focus on what has spilled. Two cups still stand behind you.", "Moving on, accepting the loss and turning toward what remains."],
    [["nostalgia", "childhood", "innocence"], "Gentle memories, kindness and old connections. Joy from simple, familiar things.", "Stuck in the past or idealizing it. Take what you learned and move forward."],
    [["choices", "fantasy", "illusion"], "Many tempting options, some dreams and some illusions. Look closely before you choose.", "Clarity arrives, or you finally commit. Avoiding choice only prolongs the fog."],
    [["walking away", "searching", "disappointment"], "You leave something behind in search of deeper meaning. It is hard but necessary.", "Fear of leaving, drifting aimlessly, or returning to what you have outgrown."],
    [["contentment", "wish fulfilled", "gratitude"], "Satisfaction and a wish come true. Enjoy what you have built.", "Smugness, dissatisfaction despite having plenty, or chasing pleasures that do not fill you."],
    [["harmony", "family", "fulfilment"], "Emotional fulfilment and a loving home. The heart's long-held picture of happiness.", "Strained family bonds or a gap between the ideal and the reality. Rebuild with honesty."],
    [["intuition", "sensitivity", "new feelings"], "A gentle message arrives. Creative, tender and open to what the heart suggests.", "Emotional immaturity, creative blocks or doubting your intuition."],
    [["romance", "charm", "offer"], "A romantic or creative offer arrives. Follow your heart with grace.", "Moodiness, unrealistic promises or a charming surface hiding indecision."],
    [["compassion", "intuition", "emotional depth"], "Deeply intuitive and caring. She feels with you and keeps her own balance.", "Overwhelmed by feeling, martyrdom or emotional manipulation. Tend to your own cup."],
    [["emotional balance", "diplomacy", "wisdom"], "Calm mastery of the heart. He feels deeply and still stays steady.", "Suppressed or volatile emotion, or using feelings as leverage."],
  ],
  Swords: [
    [["clarity", "breakthrough", "truth"], "A clear, cutting insight. A breakthrough in thought and a new idea that rings true.", "Confusion or clouded judgement. Rethink before acting on the idea."],
    [["indecision", "stalemate", "avoidance"], "A blocked, balanced standoff. You avoid choosing because choosing hurts.", "Information overload or confusion, or the standoff finally breaking."],
    [["heartbreak", "grief", "sorrow"], "Pain that is real and sharp. Let the hurt be felt so it can pass.", "Slowly releasing pain, forgiving, or replaying old hurt."],
    [["rest", "recovery", "stillness"], "Retreat and recover. Rest is the work right now.", "Burnout, restlessness or returning to action before you are ready."],
    [["conflict", "defeat", "hollow victory"], "A win that costs too much. Notice whether the fight was worth it.", "Making amends, letting resentment go or ending a pointless battle."],
    [["transition", "moving on", "calmer waters"], "Leaving rough waters for calmer ones. A passage that is bittersweet but healing.", "Resisting the move or carrying unfinished business with you."],
    [["strategy", "deception", "stealth"], "Cleverness, secrecy or going it alone. Ask whether the shortcut is honest.", "Conscience catching up. Come clean or stop deceiving yourself."],
    [["restriction", "trapped", "self-limiting"], "Feeling bound, though the restraints are loose. Your thoughts are the cage.", "Freeing yourself, seeing a new perspective and taking the first step out."],
    [["anxiety", "worry", "sleepless nights"], "Fear and worry at their loudest, often worse in the dark than in daylight.", "Facing deep fears, reaching out for help and the worry beginning to ease."],
    [["painful ending", "rock bottom", "release"], "A painful ending, and also the end. It cannot get lower, so the dawn can begin.", "Slow recovery, refusing to let it end, or lessons from a hard chapter."],
    [["curiosity", "ideas", "vigilance"], "Bright, curious and eager to learn. New ideas and sharp questions.", "Speaking before thinking, gossip, or talk without action."],
    [["drive", "directness", "speed"], "Charges ahead with sharp focus and determination. Ambitious but sometimes blunt.", "Rash, unfocused or burning out. Aim before you charge."],
    [["clarity", "independence", "honesty"], "Clear-eyed and direct, with firm boundaries and truthful words.", "Coldness, bitterness or being swayed by emotion over reason."],
    [["authority", "intellect", "truth"], "Mastery of the mind. Fair judgement and clear, principled leadership.", "Misuse of power, manipulation or harsh logic with no heart."],
  ],
  Pentacles: [
    [["opportunity", "prosperity", "new start"], "A tangible new beginning in work, money or health. Plant the seed.", "A missed opportunity or poor planning that wastes a good start."],
    [["balance", "juggling", "adaptability"], "Juggling priorities with grace. Stay flexible and keep your rhythm.", "Overcommitted and disorganised. Reprioritise before something drops."],
    [["teamwork", "skill", "collaboration"], "Good work grows through collaboration and honest feedback.", "Poor teamwork, misalignment or a lack of effort from someone."],
    [["security", "saving", "control"], "Holding on tightly to what you have. Security is good, but clutching can isolate you.", "Letting go of control, overspending, or greed. Find a healthier middle."],
    [["hardship", "loss", "isolation"], "Hard times and feeling left out in the cold. Help is nearby if you look up.", "Recovery after a hard stretch and finally accepting help."],
    [["generosity", "giving", "fairness"], "Giving and receiving in balance. Generosity flows both ways.", "One-sided giving, strings attached or debts unpaid."],
    [["patience", "investment", "assessment"], "Pause to assess your growing work. Patient effort pays off over time.", "Impatience, poor returns or doubting work that simply needs time."],
    [["craft", "diligence", "mastery"], "Dedicated, focused practice. Mastery is built through repetition.", "Perfectionism, burnout or effort aimed in the wrong direction."],
    [["independence", "luxury", "self-sufficiency"], "Comfort and independence you built yourself. Enjoy the fruit of your effort.", "Overworking to prove your worth, or financial dependence. Look at your self-worth."],
    [["legacy", "family wealth", "stability"], "Lasting security, family and legacy. The long view pays off.", "Family friction over money, or instability in what was meant to last."],
    [["study", "opportunity", "grounded start"], "A diligent student of the material world. A promising practical start.", "Procrastination or lack of focus. Learn from setbacks and begin again."],
    [["reliability", "routine", "patience"], "Slow, steady and dependable. He finishes what he starts.", "Stuck in routine, boredom or perfectionism that stalls progress."],
    [["nurture", "practical", "abundance"], "Warm, practical and generous, creating comfort and security for others.", "Neglecting self-care, work-home imbalance or smothering control."],
    [["wealth", "stability", "leadership"], "Steady, abundant and generous. A builder of lasting security.", "Greed, rigidity or measuring worth by status and wealth."],
  ],
};

const MINORS: Card[] = Object.entries(SUITS).flatMap(([suit, rows]) =>
  rows.map(([keywords, upright, reversed], i) => ({
    name: `${RANKS[i]} of ${suit}`,
    numeral: suit,
    suit,
    keywords,
    upright,
    reversed,
  }))
);

export const DECK: Card[] = [...MAJOR_ARCANA.map((c) => ({ ...c, suit: "Major Arcana" })), ...MINORS];

export const CELTIC_POSITIONS = [
  { short: "Present", long: "The heart of the matter", hint: "where you are right now" },
  { short: "Challenge", long: "What crosses you", hint: "the obstacle or tension at play" },
  { short: "Root", long: "Your foundation", hint: "what lies beneath this situation" },
  { short: "Past", long: "The recent past", hint: "what is passing away" },
  { short: "Aim", long: "What you aim for", hint: "your conscious goal or best hope" },
  { short: "Next", long: "The near future", hint: "what is approaching" },
  { short: "You", long: "Yourself", hint: "your stance and attitude" },
  { short: "Around you", long: "Outside influences", hint: "people and surroundings" },
  { short: "Hopes and fears", long: "Hopes and fears", hint: "what you want and dread" },
  { short: "Outcome", long: "The likely outcome", hint: "where the current path leads" },
];
