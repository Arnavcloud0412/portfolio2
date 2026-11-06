"use client";

import { useEffect, useState } from "react";

/**
 * @param ssrMatch — value before the first media query read (hydration-safe default).
 * Prefer `true` for mobile-lite gates so phones don't briefly mount heavy FX.
 */
export function useMediaQuery(query: string, ssrMatch = false): boolean {
  const [matches, setMatches] = useState(ssrMatch);

  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);

    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);

  return matches;
}

export function useIsDesktop(): boolean {
  return useMediaQuery("(min-width: 768px)");
}

export function useIsLargeDesktop(): boolean {
  return useMediaQuery("(min-width: 1024px)");
}

/** Phones / narrow viewports — SSR assumes mobile to keep first paint light. */
export function useIsMobile(): boolean {
  return useMediaQuery("(max-width: 767px)", true);
}
