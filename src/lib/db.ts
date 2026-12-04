// One tiny document store. On Google Cloud (Cloud Run sets K_SERVICE) it uses Firestore with the
// service's own credentials, so no keys are needed. Locally it falls back to JSON files in ./data.
import { promises as fs } from "fs";
import path from "path";
import { createHash } from "crypto";

const useFirestore = () => process.env.STORE === "firestore" || (!!process.env.K_SERVICE && process.env.STORE !== "files");
export const hashKey = (s: string) => createHash("sha256").update(s).digest("hex").slice(0, 40);

let fsClient: any;
async function firestore() {
  if (!fsClient) {
    const { Firestore } = await import("@google-cloud/firestore");
    fsClient = new Firestore({ projectId: process.env.GCP_PROJECT || undefined, ignoreUndefinedProperties: true });
  }
  return fsClient;
}

const root = () => process.env.DATA_DIR || path.join(process.cwd(), "data");
const file = (coll: string, id: string) => path.join(root(), coll, id.replace(/[^\w.-]/g, "_") + ".json");

export async function dbGet<T>(coll: string, id: string): Promise<T | null> {
  if (useFirestore()) {
    const snap = await (await firestore()).collection(coll).doc(id).get();
    return snap.exists ? (snap.data() as T) : null;
  }
  try { return JSON.parse(await fs.readFile(file(coll, id), "utf8")) as T; } catch { return null; }
}

export async function dbSet(coll: string, id: string, data: object): Promise<void> {
  if (useFirestore()) { await (await firestore()).collection(coll).doc(id).set(data); return; }
  const f = file(coll, id);
  await fs.mkdir(path.dirname(f), { recursive: true });
  const tmp = f + "." + Math.random().toString(36).slice(2, 8) + ".tmp";
  await fs.writeFile(tmp, JSON.stringify(data));
  await fs.rename(tmp, f);
}

export async function dbDelete(coll: string, id: string): Promise<void> {
  if (useFirestore()) { await (await firestore()).collection(coll).doc(id).delete(); return; }
  await fs.rm(file(coll, id), { force: true });
}

/** Creates a document only if it does not exist yet. Returns false when it already did. */
export async function dbCreate(coll: string, id: string, data: object): Promise<boolean> {
  if (useFirestore()) {
    try { await (await firestore()).collection(coll).doc(id).create(data); return true; }
    catch (e: any) { if (e?.code === 6 || /ALREADY_EXISTS/.test(String(e?.message))) return false; throw e; }
  }
  const f = file(coll, id);
  await fs.mkdir(path.dirname(f), { recursive: true });
  try { await fs.writeFile(f, JSON.stringify(data), { flag: "wx" }); return true; }
  catch (e: any) { if (e?.code === "EEXIST") return false; throw e; }
}
