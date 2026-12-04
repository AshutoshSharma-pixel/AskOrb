import { promises as fs } from "fs";
import path from "path";
import { createHash, randomUUID } from "crypto";

export type JournalType = "dream" | "tarot" | "oracle" | "chart" | "note";
export type JournalEntry = { id: string; type: JournalType; title: string; text: string; at: string };

const TYPES: JournalType[] = ["dream", "tarot", "oracle", "chart", "note"];
const MAX_ENTRIES = 300;
const dir = () => process.env.DATA_DIR || path.join(process.cwd(), "data", "journal");
const fileFor = (sub: string) => path.join(dir(), createHash("sha256").update(sub).digest("hex").slice(0, 40) + ".json");

// Simple per-process write queue so two quick saves for one user don't clobber each other.
const queues = new Map<string, Promise<unknown>>();
function serial<T>(key: string, fn: () => Promise<T>): Promise<T> {
  const prev = queues.get(key) || Promise.resolve();
  const next = prev.then(fn, fn);
  queues.set(key, next.catch(() => {}));
  return next;
}

export async function listEntries(sub: string): Promise<JournalEntry[]> {
  try {
    const v = JSON.parse(await fs.readFile(fileFor(sub), "utf8"));
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

async function write(sub: string, list: JournalEntry[]) {
  await fs.mkdir(dir(), { recursive: true });
  const f = fileFor(sub);
  const tmp = f + "." + randomUUID().slice(0, 8) + ".tmp";
  await fs.writeFile(tmp, JSON.stringify(list));
  await fs.rename(tmp, f);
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
const udir = () => process.env.DATA_DIR ? path.join(process.env.DATA_DIR, "..", "users") : path.join(process.cwd(), "data", "users");
const ufile = (sub: string) => path.join(udir(), createHash("sha256").update(sub).digest("hex").slice(0, 40) + ".json");

export async function getTerms(sub: string): Promise<{ version: string; at: string } | null> {
  try { return JSON.parse(await fs.readFile(ufile(sub), "utf8")).terms || null; } catch { return null; }
}

export async function setTerms(sub: string, version: string) {
  await fs.mkdir(udir(), { recursive: true });
  await fs.writeFile(ufile(sub), JSON.stringify({ terms: { version, at: new Date().toISOString() } }));
}

// Removes everything stored for one person: journal and account record.
export async function deleteAllFor(sub: string) {
  await serial(sub, async () => {
    await fs.rm(fileFor(sub), { force: true });
    await fs.rm(ufile(sub), { force: true });
  });
}
