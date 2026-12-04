"use client";
import { useId } from "react";
import CityInput, { type Geo } from "@/components/CityInput";

export type BirthForm = { date: string; time: string; unknown: boolean; place: string; geo: Geo | null };
export const emptyBirth: BirthForm = { date: "", time: "", unknown: false, place: "", geo: null };

/** Date, optional time and city fields shared by the calculators. */
export default function BirthFields({ value, onChange, title, needTime = false }: { value: BirthForm; onChange: (v: BirthForm) => void; title?: string; needTime?: boolean }) {
  const id = useId();
  const set = (p: Partial<BirthForm>) => onChange({ ...value, ...p });
  return (
    <fieldset className="grid gap-4 sm:grid-cols-2">
      {title && <legend className="font-display mb-2 text-lg">{title}</legend>}
      <label className="block"><span className="eyebrow">Birth date</span>
        <input required type="date" min="1900-01-01" max="2100-12-31" className="field mt-2" value={value.date} onChange={(e) => set({ date: e.target.value })} /></label>
      <div className="block">
        <label htmlFor={`${id}-t`} className="eyebrow">Birth time</label>
        <input id={`${id}-t`} type="time" className="field mt-2" value={value.time} disabled={value.unknown} required={!value.unknown} onChange={(e) => set({ time: e.target.value })} />
        {!needTime && <label className="mt-2 flex cursor-pointer items-center gap-2 text-sm text-[var(--muted)]"><input type="checkbox" checked={value.unknown} onChange={(e) => set({ unknown: e.target.checked })} /> I don&apos;t know the birth time</label>}
      </div>
      <label className="block sm:col-span-2"><span className="eyebrow">Birth city</span>
        <div className="mt-2"><CityInput value={value.place} onChange={(v) => set({ place: v })} onGeo={(g) => set({ geo: g })} placeholder="Start typing, then pick the city" /></div></label>
    </fieldset>
  );
}

export const payload = (f: BirthForm) => ({ date: f.date, time: f.time, unknownTime: f.unknown || !f.time, place: f.place, geo: f.geo });

export async function post<T>(url: string, body: unknown): Promise<T> {
  const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || "Something went wrong");
  return j as T;
}
