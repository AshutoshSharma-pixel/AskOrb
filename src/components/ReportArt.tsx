"use client";

import { useState } from "react";
import type { ReportKind } from "@/lib/reports";

// Hand-built cover art for each report. Pure SVG, no assets, prints in colour.
function stars(seed: number, n: number, w: number, h: number) {
  let s = seed;
  const r = () => ((s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296);
  return Array.from({ length: n }, () => ({ x: r() * w, y: r() * h, r: 0.4 + r() * 1.3, o: 0.25 + r() * 0.65 }));
}

export default function ReportArt({ kind, className = "" }: { kind: ReportKind; className?: string }) {
  const [photo, setPhoto] = useState(true);
  const id = `art-${kind}`;
  const st = stars(kind.length * 977 + 13, 70, 400, 300);
  return (
    <div className={`report-art relative overflow-hidden ${className}`}>
    <svg viewBox="0 0 400 300" className="block h-full w-full" role="img" aria-label={`${kind} report artwork`} preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id={`${id}-bg`} cx="50%" cy="45%" r="75%">
          <stop offset="0%" stopColor={kind === "pastlife" ? "#2a1f5e" : kind === "soulmate" ? "#3a1b47" : kind === "marriage" ? "#3a2440" : "#231a52"} />
          <stop offset="100%" stopColor="#07060d" />
        </radialGradient>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#f6e7bf" /><stop offset="100%" stopColor="#c9a45c" /></linearGradient>
        <linearGradient id={`${id}-rose`} x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#ffc2d6" /><stop offset="100%" stopColor="#e0527e" /></linearGradient>
        <linearGradient id={`${id}-vio`} x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#d6c9ff" /><stop offset="100%" stopColor="#6d4df0" /></linearGradient>
        <radialGradient id={`${id}-glow`}><stop offset="0%" stopColor="#fff" stopOpacity="0.9" /><stop offset="100%" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <filter id={`${id}-blur`}><feGaussianBlur stdDeviation="7" /></filter>
      </defs>
      <rect width="400" height="300" fill={`url(#${id}-bg)`} />
      {st.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={s.o} />)}

      {kind === "marriage" && (
        <g>
          <circle cx="150" cy="150" r="70" fill="#e9cf98" opacity="0.12" filter={`url(#${id}-blur)`} />
          <circle cx="250" cy="150" r="70" fill="#f08fb0" opacity="0.14" filter={`url(#${id}-blur)`} />
          <circle cx="165" cy="150" r="58" fill="none" stroke={`url(#${id}-gold)`} strokeWidth="7" />
          <circle cx="235" cy="150" r="58" fill="none" stroke={`url(#${id}-rose)`} strokeWidth="7" />
          <circle cx="165" cy="150" r="48" fill="none" stroke="#fff" strokeOpacity="0.12" />
          <circle cx="235" cy="150" r="48" fill="none" stroke="#fff" strokeOpacity="0.12" />
          <path d="M200 98 L206 112 L221 114 L210 124 L213 139 L200 131 L187 139 L190 124 L179 114 L194 112 Z" fill={`url(#${id}-gold)`} transform="translate(0 -6) scale(1)" />
          <circle cx="200" cy="150" r="3" fill="#fff" />
          <path d="M60 232 Q200 262 340 232" fill="none" stroke="#e9cf98" strokeOpacity="0.35" strokeDasharray="2 7" />
        </g>
      )}

      {kind === "pastlife" && (
        <g>
          {[110, 86, 62, 40].map((r, i) => <circle key={r} cx="200" cy="150" r={r} fill="none" stroke="#b9a6ff" strokeOpacity={0.12 + i * 0.07} strokeDasharray={i % 2 ? "3 6" : "none"} />)}
          <path d="M200 150 m0 0 a14 14 0 0 1 28 0 a30 30 0 0 1 -58 0 a46 46 0 0 1 90 0 a62 62 0 0 1 -122 0 a78 78 0 0 1 154 0" fill="none" stroke={`url(#${id}-vio)`} strokeWidth="2.5" strokeLinecap="round" opacity="0.95" />
          <circle cx="200" cy="150" r="30" fill="#6d4df0" opacity="0.28" filter={`url(#${id}-blur)`} />
          <path d="M268 78 a38 38 0 1 0 28 66 a30 30 0 1 1 -28 -66z" fill={`url(#${id}-gold)`} />
          <text x="96" y="232" fill="#e9cf98" fontSize="22" opacity="0.8">☋</text>
          <text x="292" y="232" fill="#b9a6ff" fontSize="22" opacity="0.9">☊</text>
          <path d="M112 226 Q200 262 288 226" fill="none" stroke="#e9cf98" strokeOpacity="0.35" strokeDasharray="2 6" />
        </g>
      )}

      {kind === "soulmate" && (
        <g>
          <ellipse cx="200" cy="150" rx="150" ry="52" fill="none" stroke="#fff" strokeOpacity="0.1" transform="rotate(-18 200 150)" />
          <ellipse cx="200" cy="150" rx="150" ry="52" fill="none" stroke="#fff" strokeOpacity="0.08" transform="rotate(18 200 150)" />
          <path d="M112 168 C 160 90, 240 210, 288 132" fill="none" stroke={`url(#${id}-rose)`} strokeWidth="2" strokeLinecap="round" />
          <path d="M112 168 C 160 90, 240 210, 288 132" fill="none" stroke="#fff" strokeOpacity="0.25" strokeWidth="6" strokeLinecap="round" filter={`url(#${id}-blur)`} />
          <circle cx="112" cy="168" r="34" fill="#e9cf98" opacity="0.2" filter={`url(#${id}-blur)`} />
          <circle cx="288" cy="132" r="34" fill="#f08fb0" opacity="0.25" filter={`url(#${id}-blur)`} />
          <circle cx="112" cy="168" r="17" fill={`url(#${id}-gold)`} />
          <circle cx="288" cy="132" r="17" fill={`url(#${id}-rose)`} />
          <circle cx="107" cy="162" r="5" fill="#fff" opacity="0.7" />
          <circle cx="283" cy="126" r="5" fill="#fff" opacity="0.7" />
          <path d="M200 140 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3 z" fill="#fff" />
        </g>
      )}

      {kind === "compat" && (
        <g>
          <circle cx="200" cy="150" r="112" fill="none" stroke="#e9cf98" strokeOpacity="0.25" />
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i * 30 * Math.PI) / 180;
            const round = (n: number) => Math.round(n * 100) / 100;
            return (
              <line
                key={i}
                x1={round(200 + 104 * Math.cos(a))}
                y1={round(150 + 104 * Math.sin(a))}
                x2={round(200 + 118 * Math.cos(a))}
                y2={round(150 + 118 * Math.sin(a))}
                stroke="#e9cf98"
                strokeOpacity="0.5"
              />
            );
          })}
          <circle cx="170" cy="150" r="68" fill="#e9cf98" opacity="0.1" />
          <circle cx="230" cy="150" r="68" fill="#8b6cf6" opacity="0.16" />
          <circle cx="170" cy="150" r="68" fill="none" stroke={`url(#${id}-gold)`} strokeWidth="2.5" />
          <circle cx="230" cy="150" r="68" fill="none" stroke={`url(#${id}-vio)`} strokeWidth="2.5" />
          <path d="M200 90.6 a68 68 0 0 1 0 118.8 a68 68 0 0 1 0 -118.8z" fill="#fff" opacity="0.14" />
          <circle cx="200" cy="150" r="5" fill="#fff" />
          <circle cx="200" cy="150" r="18" fill="url(#art-compat-glow)" opacity="0.6" />
        </g>
      )}
      <rect width="400" height="300" fill="none" stroke="#fff" strokeOpacity="0.08" />
    </svg>
    {photo && (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={`/reports/${kind}.jpg`} alt="" loading="lazy" onError={() => setPhoto(false)} className="absolute inset-0 h-full w-full object-cover" />
    )}
    </div>
  );
}
