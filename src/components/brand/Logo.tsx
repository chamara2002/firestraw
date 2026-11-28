"use client";

import { useId } from "react";

/** FIRESTRAW monogram strokes (100×100 grid) — F and S, optically centred. */
export const F_PATH = "M23 76V32c0-4 2-6 6-6h15M23 51h15";
export const S_PATH = "M78 33c-3-6-23-7-23 5s23 9 23 22c0 15-24 16-29 7";

type MarkProps = { className?: string; title?: string };

/**
 * FIRESTRAW "FS" monogram — a cream F and an ember S, centred on a
 * char badge so it stays legible on every flavour background.
 */
export function LogoMark({ className = "h-10 w-10", title }: MarkProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <rect width="100" height="100" rx="28" fill="#17100D" />
      <g transform="translate(-.4 -.9)">
        <path d={F_PATH} fill="none" stroke="#FFF5E9" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
        <path d={S_PATH} fill="none" stroke="#FF4A1C" strokeWidth="12" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return <span className={`font-display text-[1.6rem] leading-none tracking-[-0.01em] ${className}`}>FIRESTRAW</span>;
}

export function Logo({ className = "", markClass = "h-9 w-9 sm:h-10 sm:w-10", wordClass = "" }: { className?: string; markClass?: string; wordClass?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className={markClass} />
      <Wordmark className={wordClass} />
    </span>
  );
}

/**
 * Round sticker printed on every FIRESTRAW cup.
 * Text runs around the ring; the monogram sits in the middle.
 */
export function CupBadge({ className = "" }: { className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const top = `rt${uid}`;
  const bottom = `rb${uid}`;
  const shade = `bs${uid}`;
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <defs>
        <path id={top} d="M30 100a70 70 0 0 1 140 0" />
        <path id={bottom} d="M36 100a64 64 0 0 0 128 0" />
        <radialGradient id={shade} cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#ff6a3d" />
          <stop offset="0.65" stopColor="#ff4a1c" />
          <stop offset="1" stopColor="#c8350d" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="96" fill={`url(#${shade})`} />
      <circle cx="100" cy="100" r="84" fill="none" stroke="#FFF5E9" strokeOpacity=".55" strokeWidth="1.5" />
      <text fill="#FFF5E9" fontFamily="Bricolage Grotesque Variable, sans-serif" fontWeight="800" fontSize="22" letterSpacing="5">
        <textPath href={`#${top}`} startOffset="50%" textAnchor="middle">
          FIRESTRAW
        </textPath>
      </text>
      <text fill="#FFF5E9" fillOpacity=".9" fontFamily="Onest Variable, sans-serif" fontWeight="600" fontSize="12" letterSpacing="4">
        <textPath href={`#${bottom}`} startOffset="50%" textAnchor="middle" dominantBaseline="hanging">
          IGNITE YOUR TASTE
        </textPath>
      </text>
      <g transform="translate(63.7 63.4) scale(.74)">
        <path d={F_PATH} fill="none" stroke="#FFF5E9" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
        <path d={S_PATH} fill="none" stroke="#17100D" strokeWidth="12" strokeLinecap="round" />
      </g>
    </svg>
  );
}
