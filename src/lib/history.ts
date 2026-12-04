// What the visitor has explored, kept only in their own browser. It is sent to
// the server only when they ask for their Life Report.
export type HistoryItem = { t: "dream" | "tarot" | "chart" | "ask"; text: string };
const KEY = "orb_history";

export function getHistory(): HistoryItem[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(v) ? v.filter((x) => x && typeof x.text === "string").slice(-20) : [];
  } catch { return []; }
}

export function addHistory(item: HistoryItem) {
  try {
    const text = item.text.trim().slice(0, 400);
    if (!text) return;
    const list = getHistory().filter((h) => !(h.t === item.t && h.text === text));
    list.push({ t: item.t, text });
    localStorage.setItem(KEY, JSON.stringify(list.slice(-20)));
  } catch {}
}

export function clearHistory() { try { localStorage.removeItem(KEY); } catch {} }
