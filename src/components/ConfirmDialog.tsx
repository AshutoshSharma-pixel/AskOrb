"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  open: boolean;
  title: string;
  body: string;
  confirmLabel: string;
  confirmWord?: string;
  busy?: boolean;
  error?: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export default function ConfirmDialog({ open, title, body, confirmLabel, confirmWord, busy, error, onConfirm, onCancel }: Props) {
  const [typed, setTyped] = useState("");
  const cancelRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    setTyped("");
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => cancelRef.current?.focus(), 30);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && !busy) onCancel(); };
    window.addEventListener("keydown", onKey);
    return () => { clearTimeout(t); window.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open, busy, onCancel]);

  if (!open) return null;
  const ready = !confirmWord || typed.trim().toUpperCase() === confirmWord.toUpperCase();

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-5" role="presentation">
      <div className="absolute inset-0 bg-[#05030f]/80 backdrop-blur-md" onClick={() => !busy && onCancel()} />
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        aria-describedby="confirm-body"
        className="relative w-full max-w-md rounded-3xl border border-white/10 bg-[linear-gradient(180deg,#171132,#0d0a1c)] p-8 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.8)]"
      >
        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#ff9aa8]/30 bg-[#ff9aa8]/10 text-[#ff9aa8]">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6" />
          </svg>
        </div>
        <h2 id="confirm-title" className="font-display text-center text-2xl">{title}</h2>
        <p id="confirm-body" className="mt-3 text-center text-sm leading-relaxed text-[var(--muted)]">{body}</p>

        {confirmWord && (
          <div className="mt-5">
            <label className="block text-xs text-[var(--muted)]" htmlFor="confirm-word">
              Type <span className="font-semibold text-white">{confirmWord}</span> to confirm
            </label>
            <input
              id="confirm-word"
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              autoComplete="off"
              disabled={busy}
              className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm outline-none focus:border-[#ff9aa8]/60"
            />
          </div>
        )}

        {error && <p className="mt-4 text-center text-sm text-[#ff9aa8]" role="alert">{error}</p>}

        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-center">
          <button ref={cancelRef} type="button" onClick={onCancel} disabled={busy} className="btn btn-ghost sm:min-w-[8rem]">Cancel</button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={!ready || busy}
            className="inline-flex items-center justify-center rounded-full bg-[#ff9aa8] px-6 py-3 text-sm font-semibold text-[#2a0b12] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40 sm:min-w-[8rem]"
          >
            {busy ? "Deleting..." : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
