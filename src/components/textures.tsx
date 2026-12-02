import { cn } from "@/lib/utils";

/**
 * Film-grain overlay — a small pre-rendered noise tile, repeated.
 * Gives every surface the matte, screen-printed texture from the brand book
 * without introducing a third colour. (A live SVG feTurbulence filter looked
 * the same but was re-rasterised on every animation frame — seconds of main
 * thread on mid-range phones.)
 */
export function Grain({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none fixed inset-0 z-[70] bg-[url(/images/grain.png)] bg-[length:160px_160px] opacity-[0.05] mix-blend-overlay",
        className
      )}
    />
  );
}
