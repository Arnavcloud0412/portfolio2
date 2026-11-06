/** Shared WebGL perf helpers — keep canvases light on scroll-heavy pages. */

export const WEBGL_MAX_DPR = 1;

/** Cap device pixel ratio for background fields. */
export function cappedDpr(requested?: number): number {
  const base = requested ?? (typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1);
  return Math.min(Math.max(base, 0.75), WEBGL_MAX_DPR);
}

/**
 * ~24fps throttle for ambient backgrounds.
 * Returns true when this frame should draw.
 */
export function shouldDrawFrame(lastDrawMs: { current: number }, now: number, fps = 24): boolean {
  const minDelta = 1000 / fps;
  if (now - lastDrawMs.current < minDelta) return false;
  lastDrawMs.current = now;
  return true;
}
