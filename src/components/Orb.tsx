"use client";

import dynamic from "next/dynamic";

const OrbScene = dynamic(() => import("./OrbScene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 grid place-items-center">
      <div className="h-40 w-40 rounded-full bg-[radial-gradient(circle_at_30%_30%,#8b6cf6,#2a1a78_70%)] opacity-60 blur-sm floaty" />
    </div>
  ),
});

export default function Orb({ className = "" }: { className?: string }) {
  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? "" : "relative"} ${className}`} aria-hidden>
      <OrbScene />
    </div>
  );
}
