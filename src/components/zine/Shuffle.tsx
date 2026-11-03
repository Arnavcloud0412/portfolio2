"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

const POOL = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@%&?!";

type ShuffleProps = {
  text: string;
  className?: string;
};

/** Characters scramble before settling on the real text. Re-runs on hover. */
export function Shuffle({ text, className = "" }: ShuffleProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(text);
  const timer = useRef<number | null>(null);

  const run = useCallback(() => {
    if (reduce) return;
    if (timer.current) window.clearInterval(timer.current);
    let tick = 0;
    timer.current = window.setInterval(() => {
      tick += 1;
      setDisplay(
        Array.from(text)
          .map((char, i) => {
            if (char === " ") return " ";
            if (tick > i * 2 + 4) return char;
            return POOL[Math.floor(Math.random() * POOL.length)];
          })
          .join("")
      );
      if (tick > text.length * 2 + 6 && timer.current) {
        window.clearInterval(timer.current);
        timer.current = null;
        setDisplay(text);
      }
    }, 40);
  }, [text, reduce]);

  useEffect(() => {
    if (inView) run();
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [inView, run]);

  return (
    <span ref={ref} className={className} onMouseEnter={run} aria-label={text}>
      <span aria-hidden>{display}</span>
    </span>
  );
}
