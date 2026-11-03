import type { ReactNode } from "react";

type CircularTextProps = {
  text: string;
  className?: string;
  children?: ReactNode;
};

/** Text set around a slowly rotating circle with optional centre content. */
export function CircularText({ text, className = "", children }: CircularTextProps) {
  const id = `circle-${text.replace(/[^a-z0-9]/gi, "").slice(0, 12)}`;

  return (
    <div className={`relative aspect-square ${className}`}>
      <svg viewBox="0 0 200 200" className="spin-slow h-full w-full" aria-label={text} role="img">
        <defs>
          <path id={id} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text
          className="fill-current font-mono"
          style={{ fontSize: 15, letterSpacing: "0.22em", textTransform: "uppercase" }}
        >
          <textPath href={`#${id}`} startOffset="0" textLength={486} lengthAdjust="spacing">
            {text} ★
          </textPath>
        </text>
      </svg>
      {children && (
        <div className="absolute inset-0 flex items-center justify-center">{children}</div>
      )}
    </div>
  );
}
