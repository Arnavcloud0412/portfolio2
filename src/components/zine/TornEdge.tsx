type TornEdgeProps = {
  /** Where the torn edge sits relative to its section. "top" overlaps the previous section. */
  position?: "top" | "bottom";
  /** Colour comes from currentColor — set with a text-* class matching the section background. */
  className?: string;
  seed?: number;
};

const WIDTH = 1200;
const HEIGHT = 40;
const STEP = 20;

function buildPath(seed: number) {
  let s = seed * 9301 + 49297;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };

  const points: string[] = [`M0 ${HEIGHT}`];
  let y = 18 + rand() * 8;
  points.push(`L0 ${y.toFixed(1)}`);
  for (let x = STEP; x <= WIDTH; x += STEP) {
    const jag = rand() > 0.6 ? 14 : 7;
    y = Math.min(HEIGHT - 8, Math.max(3, y + (rand() - 0.5) * jag * 2));
    points.push(`L${x} ${y.toFixed(1)}`);
  }
  points.push(`L${WIDTH} ${HEIGHT} Z`);
  return points.join(" ");
}

/** Jagged torn-paper divider. Needs a `relative` parent section without overflow-hidden. */
export function TornEdge({ position = "top", className = "", seed = 1 }: TornEdgeProps) {
  const isTop = position === "top";

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute left-0 z-10 h-6 w-full md:h-10 ${
        isTop ? "-top-[22px] md:-top-[38px]" : "-bottom-[22px] md:-bottom-[38px]"
      } ${className}`}
      style={isTop ? undefined : { transform: "scaleY(-1)" }}
    >
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="none"
        className="block h-full w-full"
        fill="currentColor"
      >
        <path d={buildPath(seed)} />
      </svg>
    </div>
  );
}
