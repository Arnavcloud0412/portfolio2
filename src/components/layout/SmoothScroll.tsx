"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { usePageReady } from "@/components/layout/page-ready";
import { registerLenis } from "@/lib/scroll";

/** Inertial, eased wheel scrolling. Skipped for visitors who prefer reduced motion. */
export function SmoothScroll() {
  const ready = usePageReady();

  useEffect(() => {
    if (!ready) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    registerLenis(lenis);

    let frame = requestAnimationFrame(function loop(time) {
      lenis.raf(time);
      frame = requestAnimationFrame(loop);
    });

    return () => {
      cancelAnimationFrame(frame);
      registerLenis(null);
      lenis.destroy();
    };
  }, [ready]);

  return null;
}
