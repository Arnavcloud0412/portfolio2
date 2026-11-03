/** Shared hero entrance timing — boot fade and phase-2 motion stay in sync. */

export const heroMotion = {
  /** Wait after `pageReady` before rise / draw animations (ms). */
  startDelayMs: 120,
  /** Opacity + rise duration (seconds). */
  enterDurationS: 0.88,
  /** SVG stroke draw duration when `play` is set (seconds). */
  doodleDurationS: 1.05,
  /** When pointer-reactive name letters turn on (ms from `pageReady`). */
  pressureDelayMs: 2200,
  /** Scroll indicator loop (ms from `pageReady`). */
  scrollCueDelayMs: 1000,
  /** Boot overlay fade-out (seconds) — keep aligned with `startDelayMs`. */
  bootExitDurationS: 0.55,
} as const;

export const HERO_EASE = [0.22, 1, 0.36, 1] as const;
