"use client";

import { motion, MotionValue, useReducedMotion, useTransform } from "framer-motion";
import pathsData from "@/data/arnav-deka-paths.json";

const [vbX, vbY, vbW, vbH] = pathsData.viewBox;
const PATHS = pathsData.paths;

/** Signature spans this multiple of the finished postcard width. */
const SIGN_TO_POSTCARD = 1.48;

type StrokeProps = {
  d: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reduce: boolean | null;
};

function SignatureGlyph({ d, index, total, progress, reduce }: StrokeProps) {
  const start = index / (total + 0.35);
  const end = Math.min(1, (index + 1.35) / (total + 0.35));
  const mid = start + (end - start) * 0.55;

  const pathLength = useTransform(progress, [start, end], [0, 1]);
  // Solid fill locks in as the stroke finishes each glyph.
  const fillOpacity = useTransform(progress, [mid, end], [0, 1]);

  if (reduce) {
    return (
      <path
        d={d}
        fill="currentColor"
        stroke="none"
      />
    );
  }

  return (
    <g>
      <motion.path
        d={d}
        fill="none"
        stroke="currentColor"
        strokeWidth={2.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ pathLength }}
      />
      <motion.path
        d={d}
        fill="currentColor"
        stroke="none"
        style={{ opacity: fillOpacity }}
      />
    </g>
  );
}

type Props = {
  /** 0–1 draw progress across the whole signature. */
  drawProgress: MotionValue<number>;
  /** Finished postcard width in px — signature renders wider than this. */
  postcardWidthPx: number;
  /** Skip stroke-write — show solid name (mobile / lite). */
  staticFill?: boolean;
};

/**
 * Intro “Arnav Deka” stroke write → solid fill, superimposed over the postcard.
 * Wider than the postcard so the sign frames the card.
 */
export function HeroPostcardSignature({
  drawProgress,
  postcardWidthPx,
  staticFill = false,
}: Props) {
  const reduce = useReducedMotion();
  const staticName = staticFill || !!reduce;
  const opacity = useTransform(drawProgress, [0, 0.06, 1], [0, 1, 1]);

  return (
    <motion.div
      className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center"
      style={{ opacity: staticName ? 1 : opacity }}
      aria-hidden
    >
      <svg
        viewBox={`${vbX} ${vbY} ${vbW} ${vbH}`}
        className="overflow-visible text-white"
        style={{
          width: `min(94vw, ${postcardWidthPx * SIGN_TO_POSTCARD}px)`,
          height: "auto",
          filter: "drop-shadow(0 2px 18px rgba(0,0,0,0.55))",
        }}
      >
        {PATHS.map((d, i) => (
          <SignatureGlyph
            key={i}
            d={d}
            index={i}
            total={PATHS.length}
            progress={drawProgress}
            reduce={staticName}
          />
        ))}
      </svg>
      <span className="sr-only">{pathsData.text}</span>
    </motion.div>
  );
}
