"use client";

import { useReducedMotion } from "framer-motion";
import { useIsMobile } from "@/hooks/useMediaQuery";

/**
 * Topographic stage behind the postcard —
 * uses /organic-topographic-contours.svg (pale lime lines on black).
 */
export function HeroTopoBackground() {
  const reduce = useReducedMotion();
  const mobile = useIsMobile();
  const staticMap = !!reduce || mobile;

  return (
    <div
      className={`hero-topo pointer-events-none absolute inset-0 z-0 overflow-hidden bg-black ${
        staticMap ? "hero-topo--static" : ""
      }`}
      aria-hidden
    >
      <div className="hero-topo__map hero-topo__map--a absolute inset-[-14%]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/organic-topographic-contours.svg"
          alt=""
          className="h-full w-full object-cover"
          draggable={false}
        />
      </div>

      <div className="hero-topo__map hero-topo__map--b absolute inset-[-18%]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/organic-topographic-contours.svg"
          alt=""
          className="h-full w-full object-cover"
          draggable={false}
        />
      </div>

      <div className="hero-topo__map hero-topo__map--c absolute inset-[-22%]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/organic-topographic-contours.svg"
          alt=""
          className="h-full w-full object-cover"
          draggable={false}
        />
      </div>

      <div className="hero-topo__vignette absolute inset-0" />
    </div>
  );
}
