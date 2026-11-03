"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/** Points for a jagged starburst polygon centred in a 200x200 box. */
function burstPoints(spikes: number, outer: number, inner: number) {
  const pts: string[] = [];
  for (let i = 0; i < spikes * 2; i++) {
    const angle = (Math.PI * i) / spikes - Math.PI / 2;
    const r = i % 2 === 0 ? outer : inner;
    pts.push(`${(100 + r * Math.cos(angle)).toFixed(1)},${(100 + r * Math.sin(angle)).toFixed(1)}`);
  }
  return pts.join(" ");
}

const BURST = burstPoints(14, 96, 78);

type StickerArtProps = { className?: string };

/** Loud starburst price-tag sticker with a short message. */
export function StarburstSticker({
  className = "",
  top = "Open to",
  bottom = "projects",
}: StickerArtProps & { top?: string; bottom?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.svg
      viewBox="0 0 200 200"
      className={`overflow-visible ${className}`}
      role="img"
      aria-label={`${top} ${bottom}`}
      animate={reduce ? undefined : { rotate: [0, 6, -4, 0] }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
    >
      <polygon points={BURST} transform="translate(7 7)" fill="#0d0d0d" />
      <polygon points={BURST} fill="#ff3b1f" stroke="#0d0d0d" strokeWidth="5" strokeLinejoin="round" />
      <text
        x="100"
        y="92"
        textAnchor="middle"
        className="font-display"
        fontSize="30"
        fill="#fff"
        letterSpacing="1"
      >
        {top.toUpperCase()}
      </text>
      <text
        x="100"
        y="132"
        textAnchor="middle"
        className="font-display"
        fontSize="38"
        fill="#d4ff2a"
        letterSpacing="1"
      >
        {bottom.toUpperCase()}
      </text>
    </motion.svg>
  );
}

/** Pink coffee mug with steam, the fuel behind most commits. */
export function CoffeeSticker({ className = "" }: StickerArtProps) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 160 170" className={`overflow-visible ${className}`} role="img" aria-label="Cup of coffee">
      {/* steam */}
      {[52, 78, 104].map((x, i) => (
        <motion.path
          key={x}
          d={`M${x} 40 C ${x - 10} 28, ${x + 10} 18, ${x} 4`}
          fill="none"
          stroke="#0d0d0d"
          strokeWidth="5"
          strokeLinecap="round"
          animate={reduce ? undefined : { y: [0, -6, 0], opacity: [0.9, 0.35, 0.9] }}
          transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.35, ease: "easeInOut" }}
        />
      ))}
      {/* shadow */}
      <path d="M26 56 H 126 V 126 Q 126 158 94 158 H 58 Q 26 158 26 126 Z" transform="translate(7 7)" fill="#0d0d0d" />
      {/* handle */}
      <path d="M126 70 H 142 Q 156 70 156 92 Q 156 116 134 116 H 124" fill="none" stroke="#0d0d0d" strokeWidth="8" strokeLinecap="round" />
      {/* cup */}
      <path
        d="M26 56 H 126 V 126 Q 126 158 94 158 H 58 Q 26 158 26 126 Z"
        fill="#ff9ad5"
        stroke="#0d0d0d"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <ellipse cx="76" cy="56" rx="50" ry="8" fill="#0d0d0d" />
      <text x="76" y="112" textAnchor="middle" className="font-display" fontSize="30" fill="#0d0d0d">
        16 CUPS
      </text>
      <text x="76" y="138" textAnchor="middle" className="font-mono" fontSize="11" fill="#0d0d0d" letterSpacing="2">
        PER BUILD
      </text>
    </svg>
  );
}

/** Pointer arrow with a name tag, like a multiplayer cursor. */
export function CursorSticker({ className = "", label = "hi, I'm Arnav" }: StickerArtProps & { label?: string }) {
  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 48 60" className="h-12 w-10 overflow-visible" aria-hidden>
        <path d="M6 4 L6 48 L18 37 L27 56 L35 52 L26 33 L42 32 Z" transform="translate(4 4)" fill="#0d0d0d" />
        <path
          d="M6 4 L6 48 L18 37 L27 56 L35 52 L26 33 L42 32 Z"
          fill="#fff"
          stroke="#0d0d0d"
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </svg>
      <span className="print-shadow-sm absolute top-9 left-7 rounded-full border-[3px] border-ink bg-cobalt px-3 py-1 font-mono text-[11px] font-medium tracking-[0.08em] whitespace-nowrap text-white">
        {label}
      </span>
    </div>
  );
}

/** Lightning-bolt sticker. */
export function BoltSticker({ className = "" }: StickerArtProps) {
  return (
    <svg viewBox="0 0 120 150" className={`overflow-visible ${className}`} role="img" aria-label="Lightning bolt">
      <path d="M72 6 L18 86 H54 L40 144 L102 56 H64 Z" transform="translate(7 7)" fill="#0d0d0d" />
      <path
        d="M72 6 L18 86 H54 L40 144 L102 56 H64 Z"
        fill="#fff"
        stroke="#0d0d0d"
        strokeWidth="5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Wide-eyed smiley sticker. */
export function SmileySticker({ className = "" }: StickerArtProps) {
  return (
    <svg viewBox="0 0 120 120" className={`overflow-visible ${className}`} role="img" aria-label="Smiley face">
      <circle cx="60" cy="60" r="52" transform="translate(6 6)" fill="#0d0d0d" />
      <circle cx="60" cy="60" r="52" fill="#ff9ad5" stroke="#0d0d0d" strokeWidth="5" />
      <ellipse cx="42" cy="48" rx="7" ry="11" fill="#0d0d0d" />
      <ellipse cx="78" cy="48" rx="7" ry="11" fill="#0d0d0d" />
      <path d="M32 72 Q 60 104 88 72" fill="none" stroke="#0d0d0d" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

/** Live Mumbai clock chip. Empty until mounted so SSR and client markup match. */
export function LiveClock({ className = "" }: { className?: string }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 15_000);
    return () => window.clearInterval(id);
  }, []);

  const time = now
    ? new Intl.DateTimeFormat("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: "Asia/Kolkata",
      }).format(now)
    : "--:--";

  const hour = now
    ? Number(
        new Intl.DateTimeFormat("en-GB", { hour: "numeric", hour12: false, timeZone: "Asia/Kolkata" }).format(now)
      )
    : 12;
  const mood = hour >= 23 || hour < 5 ? "peak coding hours" : hour < 12 ? "coffee o'clock" : hour < 18 ? "deep work" : "evening shift";

  return (
    <p
      className={`inline-flex items-center gap-2 rounded-full border-[3px] border-ink bg-offwhite px-4 py-2 font-mono text-[11px] tracking-[0.1em] uppercase md:text-xs ${className}`}
    >
      <span suppressHydrationWarning>Mumbai {time}</span>
      <span className="text-ink-muted">· {mood}</span>
    </p>
  );
}
