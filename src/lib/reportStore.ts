// Durable storage for paid reports. A report is written under the order that paid for it, so a dropped
// connection never loses it: repeating the same request returns the stored report (or "still writing").
import { dbGet, dbSet, hashKey } from "./db";
import type { ReportData, ReportText, ReportKind } from "./reports";

export type StoredReport = {
  id: string; kind: ReportKind; status: "writing" | "done" | "failed";
  inputHash: string; owner?: string; created: number; updated: number;
  data?: ReportData; text?: ReportText;
};
type IndexItem = { id: string; kind: ReportKind; title: string; created: number };

export const WRITING_STALE_MS = 5 * 60 * 1000;
export const reportDocId = (source: string) => hashKey(source);
export const getReport = (id: string) => dbGet<StoredReport>("reports", id);
export const putReport = (r: StoredReport) => dbSet("reports", r.id, r);

export async function addToIndex(owner: string, item: IndexItem) {
  const key = hashKey("u:" + owner);
  const cur = (await dbGet<{ items: IndexItem[] }>("report_index", key)) || { items: [] };
  const items = [item, ...cur.items.filter((x) => x.id !== item.id)].slice(0, 60);
  await dbSet("report_index", key, { items });
}
export async function listIndex(owner: string): Promise<IndexItem[]> {
  return (await dbGet<{ items: IndexItem[] }>("report_index", hashKey("u:" + owner)))?.items || [];
}
