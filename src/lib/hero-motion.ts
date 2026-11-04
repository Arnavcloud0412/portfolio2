/** Shared hero entrance timing — boot fade and phase-2 motion stay in sync. */

export const heroMotion = {
  /** Wait after `pageReady` before rise / draw animations (ms). */
  startDelayMs: 80,
  /** Opacity + rise duration (seconds) — UI chrome. */
  enterDurationS: 0.88,
  /** SVG stroke draw duration when `play` is set (seconds). */
  doodleDurationS: 1.05,
  /** When pointer-reactive name letters turn on (ms from `pageReady`). */
  pressureDelayMs: 2200,
  /** Scroll indicator loop (ms from `pageReady`). */
  scrollCueDelayMs: 2400,
  /** Boot overlay fade-out (seconds) — keep aligned with `startDelayMs`. */
  bootExitDurationS: 0.55,

  /** Scenic stack: backdrop → mountain → headline (seconds from motionPlay). */
  backdropDelayS: 0,
  backdropDurationS: 1.2,
  mountainDelayS: 0.48,
  mountainDurationS: 1.05,
  fogDelayS: 0.62,
  fogDurationS: 1.1,
  /** Mist continuous left → right loop (seconds per segment). */
  fogDriftDurationS: 40,
  textDelayS: 0.98,
  textDurationS: 0.95,
  /** UI chrome after the headline settles. */
  uiDelayS: 1.45,
  chromeDelayS: 1.62,
} as const;

export const HERO_EASE = [0.22, 1, 0.36, 1] as const;
