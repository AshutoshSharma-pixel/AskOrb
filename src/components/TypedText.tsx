"use client";
import { useEffect, useState } from "react";

// Types text out once when it first appears.
export default function TypedText({ text, className }: { text: string; className?: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    setN(0);
    const t = setInterval(() => {
      setN((c) => {
        const next = c + Math.max(1, Math.ceil((text.length - c) / 60));
        if (next >= text.length) clearInterval(t);
        return Math.min(next, text.length);
      });
    }, 22);
    return () => clearInterval(t);
  }, [text]);
  return <p className={className}>{text.slice(0, n)}</p>;
}
