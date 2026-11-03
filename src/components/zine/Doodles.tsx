"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { heroMotion } from "@/lib/hero-motion";

type DoodleProps = {
  className?: string;
  strokeWidth?: number;
  delay?: number;
  /** When set, the stroke draws on this flag instead of when it scrolls into view. */
  play?: boolean;
  /** Skip path animation — render the stroke immediately (better for hero first paint). */
  instant?: boolean;
};

const DRAW_EASE = [0.45, 0.05, 0.2, 1] as const;

function Draw({
  d,
  delay = 0,
  strokeWidth,
  play,
  instant = false,
}: {
  d: string;
  delay?: number;
  strokeWidth: number;
  play?: boolean;
  instant?: boolean;
}) {
  const reduce = useReducedMotion();
  if (instant || reduce) {
    return <path d={d} className="doodle" strokeWidth={strokeWidth} />;
  }
  const drawn = play !== false;
  const controlled = play !== undefined;

  return (
    <motion.path
      d={d}
      className="doodle"
      strokeWidth={strokeWidth}
      initial={{ pathLength: reduce ? 1 : 0 }}
      {...(controlled
        ? { animate: drawn ? { pathLength: 1 } : { pathLength: 0 } }
        : {
            whileInView: { pathLength: 1 },
            viewport: { once: true, margin: "0px 0px -8% 0px" },
          })}
      transition={{
        duration: reduce ? 0 : controlled ? heroMotion.doodleDurationS : 1.05,
        delay: reduce ? 0 : delay,
        ease: DRAW_EASE,
      }}
    />
  );
}

function Svg({
  viewBox,
  className,
  children,
}: {
  viewBox: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <svg
      viewBox={viewBox}
      className={`pointer-events-none overflow-visible ${className ?? ""}`}
      aria-hidden
    >
      {children}
    </svg>
  );
}

/** Loose hand-drawn loop to circle something. */
export function ScribbleCircle({
  className = "",
  strokeWidth = 4,
  delay = 0,
  play,
  instant,
}: DoodleProps) {
  return (
    <Svg viewBox="0 0 200 100" className={className}>
      <Draw
        strokeWidth={strokeWidth}
        delay={delay}
        play={play}
        instant={instant}
        d="M24 58 C 8 24, 88 4, 150 14 C 196 24, 196 80, 130 90 C 70 98, 8 84, 18 44 C 24 26, 70 10, 118 8"
      />
    </Svg>
  );
}

export function Arrow({ className = "", strokeWidth = 4, delay = 0, play, instant }: DoodleProps) {
  return (
    <Svg viewBox="0 0 120 80" className={className}>
      <Draw strokeWidth={strokeWidth} delay={delay} play={play} instant={instant} d="M6 72 C 28 22, 70 8, 106 30" />
      <Draw strokeWidth={strokeWidth} delay={delay + 0.35} play={play} instant={instant} d="M84 16 L108 31 L88 50" />
    </Svg>
  );
}

export function Star({ className = "", strokeWidth = 4, delay = 0 }: DoodleProps) {
  return (
    <Svg viewBox="0 0 100 100" className={className}>
      <Draw
        strokeWidth={strokeWidth}
        delay={delay}
        d="M50 5 L61 38 L96 37 L68 59 L79 93 L50 72 L21 93 L32 59 L4 37 L39 38 Z"
      />
    </Svg>
  );
}

export function Squiggle({ className = "", strokeWidth = 5, delay = 0 }: DoodleProps) {
  return (
    <Svg viewBox="0 0 200 20" className={className}>
      <Draw
        strokeWidth={strokeWidth}
        delay={delay}
        d="M3 12 Q 15 1 27 12 T 51 12 T 75 12 T 99 12 T 123 12 T 147 12 T 171 12 T 197 12"
      />
    </Svg>
  );
}

export function SadFace({ className = "", strokeWidth = 4, delay = 0 }: DoodleProps) {
  return (
    <Svg viewBox="0 0 120 120" className={className}>
      <Draw
        strokeWidth={strokeWidth}
        delay={delay}
        d="M60 8 C 92 6, 114 30, 112 60 C 110 92, 84 114, 58 112 C 28 110, 6 86, 8 58 C 10 28, 32 10, 60 8"
      />
      <Draw strokeWidth={strokeWidth} delay={delay + 0.5} d="M36 44 L50 58 M50 44 L36 58" />
      <Draw strokeWidth={strokeWidth} delay={delay + 0.6} d="M70 44 L84 58 M84 44 L70 58" />
      <Draw strokeWidth={strokeWidth} delay={delay + 0.8} d="M38 90 C 50 70, 74 70, 86 90" />
    </Svg>
  );
}

export function Burst({ className = "", strokeWidth = 4, delay = 0 }: DoodleProps) {
  return (
    <Svg viewBox="0 0 100 100" className={className}>
      <Draw strokeWidth={strokeWidth} delay={delay} d="M50 8 L50 30" />
      <Draw strokeWidth={strokeWidth} delay={delay + 0.1} d="M50 70 L50 92" />
      <Draw strokeWidth={strokeWidth} delay={delay + 0.2} d="M8 50 L30 50" />
      <Draw strokeWidth={strokeWidth} delay={delay + 0.3} d="M70 50 L92 50" />
      <Draw strokeWidth={strokeWidth} delay={delay + 0.4} d="M20 20 L35 35" />
      <Draw strokeWidth={strokeWidth} delay={delay + 0.5} d="M65 65 L80 80" />
      <Draw strokeWidth={strokeWidth} delay={delay + 0.6} d="M80 20 L65 35" />
      <Draw strokeWidth={strokeWidth} delay={delay + 0.7} d="M35 65 L20 80" />
    </Svg>
  );
}

/** Thick hand-drawn underline stroke. */
export function Underline({ className = "", strokeWidth = 6, delay = 0, play, instant }: DoodleProps) {
  return (
    <Svg viewBox="0 0 200 24" className={className}>
      <Draw strokeWidth={strokeWidth} delay={delay} play={play} instant={instant} d="M4 16 C 50 6, 100 20, 150 10 S 188 8, 196 5" />
      <Draw strokeWidth={strokeWidth - 2} delay={delay + 0.2} play={play} instant={instant} d="M30 21 C 80 15, 130 22, 176 17" />
    </Svg>
  );
}

/** Solid four-point sparkle. */
export function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={`pointer-events-none ${className}`} aria-hidden>
      <path
        d="M50 0 C 53 30 70 47 100 50 C 70 53 53 70 50 100 C 47 70 30 53 0 50 C 30 47 47 30 50 0 Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Paper plane. */
export function PlaneDoodle({ className = "", strokeWidth = 4, delay = 0 }: DoodleProps) {
  return (
    <Svg viewBox="0 0 100 80" className={className}>
      <Draw strokeWidth={strokeWidth} delay={delay} d="M6 38 L94 6 L68 74 L48 50 Z" />
      <Draw strokeWidth={strokeWidth} delay={delay + 0.4} d="M48 50 L94 6 M48 50 L46 70" />
    </Svg>
  );
}

/** Wire globe. */
export function GlobeDoodle({ className = "", strokeWidth = 4, delay = 0 }: DoodleProps) {
  return (
    <Svg viewBox="0 0 100 100" className={className}>
      <Draw strokeWidth={strokeWidth} delay={delay} d="M50 6 a44 44 0 1 0 0.01 0" />
      <Draw strokeWidth={strokeWidth} delay={delay + 0.4} d="M50 6 C 22 30, 22 70, 50 94 C 78 70, 78 30, 50 6" />
      <Draw strokeWidth={strokeWidth} delay={delay + 0.7} d="M6 50 H94 M14 28 H86 M14 72 H86" />
    </Svg>
  );
}

/** Sketched film camera. */
export function CameraDoodle({ className = "", strokeWidth = 4, delay = 0 }: DoodleProps) {
  return (
    <Svg viewBox="0 0 120 90" className={className}>
      <Draw strokeWidth={strokeWidth} delay={delay} d="M8 26 H36 L44 12 H76 L84 26 H112 V80 H8 Z" />
      <Draw strokeWidth={strokeWidth} delay={delay + 0.4} d="M60 36 a22 22 0 1 0 0.01 0" />
      <Draw strokeWidth={strokeWidth} delay={delay + 0.7} d="M60 46 a12 12 0 1 0 0.01 0 M96 36 h6" />
    </Svg>
  );
}

/** Happy face doodle. */
export function HappyFace({ className = "", strokeWidth = 4, delay = 0 }: DoodleProps) {
  return (
    <Svg viewBox="0 0 120 120" className={className}>
      <Draw
        strokeWidth={strokeWidth}
        delay={delay}
        d="M60 8 C 92 6, 114 30, 112 60 C 110 92, 84 114, 58 112 C 28 110, 6 86, 8 58 C 10 28, 32 10, 60 8"
      />
      <Draw strokeWidth={strokeWidth} delay={delay + 0.5} d="M42 44 V54 M78 44 V54" />
      <Draw strokeWidth={strokeWidth} delay={delay + 0.8} d="M34 70 C 46 92, 74 92, 86 70" />
    </Svg>
  );
}

/** Double chevron pointing right. */
export function Chevrons({ className = "", strokeWidth = 5, delay = 0, play, instant }: DoodleProps) {
  return (
    <Svg viewBox="0 0 80 60" className={className}>
      <Draw strokeWidth={strokeWidth} delay={delay} play={play} instant={instant} d="M8 8 L36 30 L8 52" />
      <Draw strokeWidth={strokeWidth} delay={delay + 0.12} play={play} instant={instant} d="M40 8 L68 30 L40 52" />
    </Svg>
  );
}
