type TapeProps = {
  color?: "white" | "pink" | "yellow";
  className?: string;
  rotate?: number;
};

const COLORS = {
  white: "bg-white/75",
  pink: "bg-pink/80",
  yellow: "bg-acid/80",
} as const;

/** Translucent masking tape strip. Position it with className (absolute + offsets). */
export function Tape({ color = "white", className = "", rotate = -6 }: TapeProps) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute z-20 block h-6 w-20 border border-ink/10 shadow-[0_1px_0_rgba(0,0,0,0.12)] backdrop-blur-[1px] md:h-7 md:w-24 ${COLORS[color]} ${className}`}
      style={{
        transform: `rotate(${rotate}deg)`,
        clipPath:
          "polygon(0 8%, 4% 0, 8% 10%, 12% 0, 16% 8%, 20% 0, 100% 0, 100% 100%, 20% 100%, 16% 92%, 12% 100%, 8% 90%, 4% 100%, 0 92%)",
      }}
    />
  );
}
