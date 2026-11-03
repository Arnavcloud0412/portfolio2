"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState, type ReactNode } from "react";

type Spark = { id: number; x: number; y: number };

type ClickSparkProps = {
  children: ReactNode;
  className?: string;
  color?: string;
};

const RAYS = 9;

/** Wraps children and bursts hand-drawn sparks at the click position. */
export function ClickSpark({ children, className = "", color = "#0d0d0d" }: ClickSparkProps) {
  const [sparks, setSparks] = useState<Spark[]>([]);
  const counter = useRef(0);
  const wrapper = useRef<HTMLSpanElement>(null);

  const burst = (event: React.MouseEvent) => {
    const rect = wrapper.current?.getBoundingClientRect();
    if (!rect) return;
    const id = counter.current++;
    setSparks((prev) => [
      ...prev,
      { id, x: event.clientX - rect.left, y: event.clientY - rect.top },
    ]);
    window.setTimeout(() => setSparks((prev) => prev.filter((s) => s.id !== id)), 650);
  };

  return (
    <span ref={wrapper} onClickCapture={burst} className={`relative inline-block ${className}`}>
      {children}
      <AnimatePresence>
        {sparks.map((spark) => (
          <span
            key={spark.id}
            className="pointer-events-none absolute z-30"
            style={{ left: spark.x, top: spark.y }}
            aria-hidden
          >
            {Array.from({ length: RAYS }).map((_, i) => {
              const angle = (360 / RAYS) * i;
              return (
                <motion.span
                  key={i}
                  className="absolute block h-[3px] w-3 origin-left rounded-full"
                  style={{ backgroundColor: color, rotate: angle }}
                  initial={{ x: 6, opacity: 1, scaleX: 1 }}
                  animate={{ x: 26, opacity: 0, scaleX: 0.4 }}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                />
              );
            })}
          </span>
        ))}
      </AnimatePresence>
    </span>
  );
}
