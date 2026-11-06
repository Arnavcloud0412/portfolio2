"use client";

import { motion, useReducedMotion } from "framer-motion";
import pathsData from "@/data/arnav-deka-paths.json";

const [vbX, vbY, vbW, vbH] = pathsData.viewBox;
const PATHS = pathsData.paths;

/** When post-logo Lottie text originally appeared (frame 226.2 @ 60fps). */
export const HANDWRITE_START_S = pathsData.timing?.startSec ?? 226.2 / 60;

/** Original Lottie text on-screen span (before we added hold). */
const LOTTIE_TEXT_DURATION_S = pathsData.timing?.durationSec ?? (385.8 - 226.2) / 60;

/** Extra beat after the write finishes, before fade-out. */
export const HANDWRITE_HOLD_AFTER_S = 1.5;

/** Full overlay lifetime: write window + hold + shared fade. */
export const HANDWRITE_DURATION_S = LOTTIE_TEXT_DURATION_S + HANDWRITE_HOLD_AFTER_S;

export const HANDWRITE_END_S = HANDWRITE_START_S + HANDWRITE_DURATION_S;

type Props = {
  /** When true, the write sequence may run (after startDelay). */
  play: boolean;
};

/**
 * Post-logo name: Ananda Black stroke-write, timed to the original
 * Lottie text block, then held ~1.5s before fading.
 * Ink starts black and shifts to white toward the end of the window.
 */
export function HandwrittenName({ play }: Props) {
  const reduce = useReducedMotion();
  const pathCount = PATHS.length;

  const fadeOutDur = 0.45;
  // Keep the write itself inside the original Lottie text span
  const writeBudget = Math.max(0.8, LOTTIE_TEXT_DURATION_S - 0.35);
  const stagger = writeBudget / (pathCount + 1.5);
  const strokeEach = Math.min(0.45, stagger * 2.2);
  const fillLag = strokeEach * 0.55;
  const holdUntilFade = HANDWRITE_DURATION_S - fadeOutDur;

  const active = play && !reduce;

  return (
    <motion.div
      className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={
        reduce
          ? { opacity: play ? 1 : 0 }
          : play
            ? { opacity: [0, 1, 1, 0] }
            : { opacity: 0 }
      }
      transition={
        reduce
          ? { duration: 0 }
          : play
            ? {
                duration: HANDWRITE_DURATION_S,
                delay: HANDWRITE_START_S,
                times: [0, 0.03, holdUntilFade / HANDWRITE_DURATION_S, 1],
                ease: "linear",
              }
            : { duration: 0 }
      }
      aria-hidden
    >
      <motion.svg
        viewBox={`${vbX} ${vbY} ${vbW} ${vbH}`}
        className="h-auto w-[min(82vw,32rem)] overflow-visible md:w-[min(70vw,32rem)]"
        initial={{ color: "#000000" }}
        animate={
          reduce
            ? { color: "#ffffff" }
            : play
              ? { color: ["#000000", "#000000", "#ffffff"] }
              : { color: "#000000" }
        }
        transition={
          reduce
            ? { duration: 0 }
            : play
              ? {
                  duration: HANDWRITE_DURATION_S,
                  delay: HANDWRITE_START_S,
                  // Black through write + hold, white just before fade
                  times: [0, 0.72, 0.9],
                  ease: "easeInOut",
                }
              : { duration: 0 }
        }
      >
        {PATHS.map((d, i) => {
          const strokeDelay = active ? HANDWRITE_START_S + i * stagger : 0;
          const fillAt = strokeDelay + fillLag;

          return (
            <g key={i}>
              <motion.path
                d={d}
                fill="none"
                stroke="currentColor"
                strokeWidth={3}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={reduce ? { pathLength: 1, opacity: 0 } : { pathLength: 0, opacity: 1 }}
                animate={
                  play || reduce
                    ? {
                        pathLength: 1,
                        opacity: reduce ? 0 : [1, 1, 0],
                      }
                    : { pathLength: 0, opacity: 1 }
                }
                transition={
                  reduce
                    ? { duration: 0 }
                    : {
                        pathLength: {
                          duration: strokeEach,
                          delay: strokeDelay,
                          ease: [0.45, 0.05, 0.55, 0.95],
                        },
                        opacity: {
                          duration: 0.35,
                          delay: fillAt + 0.15,
                          times: [0, 0.55, 1],
                        },
                      }
                }
              />
              <motion.path
                d={d}
                fill="currentColor"
                stroke="none"
                initial={{ opacity: reduce ? 1 : 0 }}
                animate={{ opacity: play || reduce ? 1 : 0 }}
                transition={{
                  duration: reduce ? 0 : 0.35,
                  delay: reduce ? 0 : fillAt,
                  ease: "easeOut",
                }}
              />
            </g>
          );
        })}
      </motion.svg>
      <span className="sr-only">{pathsData.text}</span>
    </motion.div>
  );
}
