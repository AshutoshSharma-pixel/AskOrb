"use client";
import { useEffect, useRef, useState } from "react";

export type Geo = { label: string; lat: number; lon: number; timezone: string };

// Birth-city field with live suggestions. Picking one fixes the exact place
// (so "Jaipur" cannot be mistaken for another Jaipur).
export default function CityInput({
  value, onChange, onGeo, placeholder = "Start typing your city", className = "field",
}: {
  value: string; onChange: (v: string) => void; onGeo: (g: Geo | null) => void; placeholder?: string; className?: string;
}) {
  const [items, setItems] = useState<Geo[]>([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [loading, setLoading] = useState(false);
  const [picked, setPicked] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const seq = useRef(0);

  useEffect(() => {
    if (picked || value.trim().length < 2) { setItems([]); setLoading(false); return; }
    const id = ++seq.current;
    setLoading(true);
    const t = setTimeout(async () => {
      try {
        const r = await fetch(`/api/places?q=${encodeURIComponent(value.trim())}`);
        const j = await r.json();
        if (id === seq.current) { setItems(j.places || []); setActive(-1); if (box.current?.contains(document.activeElement)) setOpen(true); }
      } catch { if (id === seq.current) setItems([]); }
      finally { if (id === seq.current) setLoading(false); }
    }, 250);
    return () => clearTimeout(t);
  }, [value, picked]);

  useEffect(() => {
    const h = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  function pick(g: Geo) {
    setPicked(true); onChange(g.label); onGeo(g); setOpen(false); setItems([]);
  }

  return (
    <div ref={box} className="relative">
      <input
        className={className}
        required
        autoComplete="off"
        placeholder={placeholder}
        value={value}
        onChange={(e) => { setPicked(false); onGeo(null); onChange(e.target.value); setOpen(true); }}
        onFocus={() => items.length && setOpen(true)}
        onKeyDown={(e) => {
          if (!open || !items.length) return;
          if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => (a + 1) % items.length); }
          else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => (a <= 0 ? items.length - 1 : a - 1)); }
          else if (e.key === "Enter" && active >= 0) { e.preventDefault(); pick(items[active]); }
          else if (e.key === "Escape") setOpen(false);
        }}
      />
      {open && !picked && value.trim().length >= 2 && (
        <ul data-lenis-prevent className="absolute z-30 mt-2 max-h-72 w-full overflow-auto rounded-2xl border border-[var(--line)] bg-[rgba(13,11,24,0.97)] p-1 shadow-2xl backdrop-blur-xl">
          {items.map((g, i) => (
            <li key={g.label + g.lat}>
              <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => pick(g)} onMouseEnter={() => setActive(i)}
                className={`w-full rounded-xl px-4 py-2.5 text-left text-sm transition-colors ${i === active ? "bg-white/10 text-white" : "text-[#d8d3e6] hover:bg-white/5"}`}>
                {g.label}
              </button>
            </li>
          ))}
          {!items.length && <li className="px-4 py-3 text-sm text-[var(--muted)]">{loading ? "Searching..." : "No matching places. Try the city name only."}</li>}
        </ul>
      )}
    </div>
  );
}
