"use client";

import { useEffect, useRef } from "react";

type PressureTextProps = {
  text: string;
  className?: string;
  /** Radius (px) around the pointer in which letters react. */
  radius?: number;
  /** When false, renders plain text (avoids layout work during hero reveal). */
  active?: boolean;
};

/**
 * Pointer-reactive display text: letters swell and tilt as the cursor gets close.
 * Disabled on touch devices and when reduced motion is requested.
 */
export function PressureText({ text, className = "", radius = 260, active = true }: PressureTextProps) {
  const refs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (!active) return;
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || reduced) return;

    let frame = 0;
    let pointer = { x: -9999, y: -9999 };

    const update = () => {
      frame = 0;
      refs.current.forEach((el) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = pointer.x - cx;
        const dy = pointer.y - cy;
        const dist = Math.hypot(dx, dy);
        const force = Math.max(0, 1 - dist / radius);
        const eased = force * force;
        const scaleY = 1 + eased * 0.32;
        const scaleX = 1 + eased * 0.06;
        const tilt = (-dx / radius) * eased * 10;
        el.style.transform = `rotate(${tilt.toFixed(2)}deg) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`;
      });
    };

    const onMove = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY };
      if (!frame) frame = requestAnimationFrame(update);
    };

    const onLeave = () => {
      pointer = { x: -9999, y: -9999 };
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [active, radius]);

  if (!active) {
    return (
      <span className={`inline-block ${className}`} aria-label={text}>
        {text}
      </span>
    );
  }

  return (
    <span className={`inline-block ${className}`} aria-label={text}>
      {Array.from(text).map((char, i) => (
        <span
          key={`${char}-${i}`}
          ref={(el) => {
            refs.current[i] = el;
          }}
          aria-hidden
          className="inline-block origin-bottom"
          style={{ transition: "transform 0.22s ease-out" }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}
