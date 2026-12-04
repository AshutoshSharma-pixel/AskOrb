import { listIndex } from "./reportStore";
import { randomUUID } from "crypto";
import { dbGet, dbSet, dbDelete, hashKey } from "@/lib/db";

export type JournalType = "dream" | "tarot" | "oracle" | "chart" | "note";
export type JournalEntry = { id: string; type: JournalType; title: string; text: string; at: string };

const TYPES: JournalType[] = ["dream", "tarot", "oracle", "chart", "note"];
const MAX_ENTRIES = 300;

// Simple per-process write queue so two quick saves for one user don't clobber each other.
const queues = new Map<string, Promise<unknown>>();
function serial<T>(key: string, fn: () => Promise<T>): Promise<T> {
  const prev = queues.get(key) || Promise.resolve();
  const next = prev.then(fn, fn);
  queues.set(key, next.catch(() => {}));
  return next;
}

export async function listEntries(sub: string): Promise<JournalEntry[]> {
  const v = await dbGet<{ entries: JournalEntry[] }>("journal", hashKey(sub));
  return Array.isArray(v?.entries) ? v!.entries : [];
}

async function write(sub: string, list: JournalEntry[]) {
  await dbSet("journal", hashKey(sub), { entries: list });
}

export function addEntry(sub: string, input: { type: string; title: string; text: string }): Promise<JournalEntry> {
  return serial(sub, async () => {
    const type = (TYPES as string[]).includes(input.type) ? (input.type as JournalType) : "note";
    const entry: JournalEntry = {
      id: randomUUID(),
      type,
      title: String(input.title || "").trim().slice(0, 120) || "Untitled",
      text: String(input.text || "").trim().slice(0, 6000),
      at: new Date().toISOString(),
    };
    const list = await listEntries(sub);
    list.unshift(entry);
    await write(sub, list.slice(0, MAX_ENTRIES));
    return entry;
  });
}

export function removeEntry(sub: string, id: string): Promise<boolean> {
  return serial(sub, async () => {
    const list = await listEntries(sub);
    const next = list.filter((e) => e.id !== id);
    if (next.length === list.length) return false;
    await write(sub, next);
    return true;
  });
}

// ---- Account record: which version of the Terms the person accepted ----
export async function getTerms(sub: string): Promise<{ version: string; at: string } | null> {
  const v = await dbGet<{ terms?: { version: string; at: string } }>("users", hashKey(sub));
  return v?.terms || null;
}

export async function setTerms(sub: string, version: string) {
  await dbSet("users", hashKey(sub), { terms: { version, at: new Date().toISOString() } });
}

// Removes everything stored for one person: journal and account record.
export async function deleteAllFor(sub: string) {
  await serial(sub, async () => {
    await dbDelete("journal", hashKey(sub));
    await dbDelete("users", hashKey(sub));
    for (const it of await listIndex(sub)) await dbDelete("reports", it.id);
    await dbDelete("report_index", hashKey("u:" + sub));
  });
}
