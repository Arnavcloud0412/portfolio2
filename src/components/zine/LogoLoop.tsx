import type { ReactNode } from "react";

type LogoLoopProps = {
  items: ReactNode[];
  className?: string;
  /** Seconds for one full loop. */
  duration?: number;
};

/** Seamless looping strip of logos. Pauses on hover; static for reduced motion. */
export function LogoLoop({ items, className = "", duration = 40 }: LogoLoopProps) {
  return (
    <div className={`logo-loop overflow-hidden ${className}`}>
      <div
        className="logo-loop-track flex w-max items-center gap-4"
        style={{ animationDuration: `${duration}s` }}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center gap-4" aria-hidden={copy > 0}>
            {items.map((item, i) => (
              <div key={i} className="shrink-0">
                {item}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
