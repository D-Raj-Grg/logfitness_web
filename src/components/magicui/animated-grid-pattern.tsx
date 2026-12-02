import { useId, type ComponentPropsWithoutRef, type CSSProperties } from "react";

import { cn } from "@/lib/utils";

export interface AnimatedGridPatternProps
  extends ComponentPropsWithoutRef<"svg"> {
  width?: number;
  height?: number;
  x?: number;
  y?: number;
  strokeDasharray?: number;
  numSquares?: number;
  maxOpacity?: number;
  /** Seconds for one fade in + out of a square. */
  duration?: number;
}

/** Small deterministic PRNG so server and client render the same squares. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Grid with squares that pulse in and out. Pure SVG + CSS keyframes
 * (`grid-square-pulse` in globals.css): no JavaScript, compositor-only
 * opacity animation, static under reduced motion.
 */
export function AnimatedGridPattern({
  width = 40,
  height = 40,
  x = -1,
  y = -1,
  strokeDasharray = 0,
  numSquares = 30,
  className,
  maxOpacity = 0.5,
  duration = 4,
  ...props
}: AnimatedGridPatternProps) {
  const id = useId();
  const rand = mulberry32(numSquares * 7919);
  // Cover up to ~1600×1000px; anything outside the box is clipped.
  const squares = Array.from({ length: numSquares }, (_, i) => ({
    i,
    col: Math.floor(rand() * 40),
    row: Math.floor(rand() * 25),
    delay: rand() * duration * 2,
  }));

  return (
    <svg
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full fill-foreground/10 stroke-foreground/10",
        className
      )}
      {...props}
    >
      <defs>
        <pattern
          id={id}
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
          x={x}
          y={y}
        >
          <path
            d={`M.5 ${height}V.5H${width}`}
            fill="none"
            strokeDasharray={strokeDasharray}
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
      <svg x={x} y={y} className="overflow-visible">
        {squares.map((sq) => (
          <rect
            key={sq.i}
            className="grid-square"
            style={
              {
                "--grid-max": maxOpacity,
                animationDuration: `${duration * 2}s`,
                animationDelay: `${sq.delay.toFixed(2)}s`,
              } as CSSProperties
            }
            width={width - 1}
            height={height - 1}
            x={sq.col * width + 1}
            y={sq.row * height + 1}
            fill="currentColor"
            strokeWidth="0"
          />
        ))}
      </svg>
    </svg>
  );
}
