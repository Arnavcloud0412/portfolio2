"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type CountUpProps = {
  /** e.g. "1000+", "5+", "3" */
  value: string;
  className?: string;
  duration?: number;
};

export function CountUp({ value, className = "", duration = 1.8 }: CountUpProps) {
  const match = value.match(/^(\d+)(.*)$/);
  const isNumeric = match !== null;
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : "";

  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const reduce = useReducedMotion();
  const [current, setCurrent] = useState(reduce ? target : 0);

  useEffect(() => {
    if (!inView || reduce || !isNumeric) return;
    const controls = animate(0, target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setCurrent(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, reduce, target, duration, isNumeric]);

  if (!isNumeric) return <span className={className}>{value}</span>;

  return (
    <span ref={ref} className={className}>
      {current}
      {suffix}
    </span>
  );
}
