import { cn } from "@/lib/utils";

/**
 * Four L-shaped yellow corner marks, like the corners of a station noticeboard.
 * The parent must be `relative`. Decorative only. `tone="iron"` where they sit on yellow.
 */
export function CornerTicks({
  inset = -6,
  size = 18,
  className,
  tone = "yellow",
}: {
  inset?: number;
  size?: number;
  className?: string;
  tone?: "yellow" | "iron";
}) {
  const tick = cn("absolute", tone === "iron" ? "border-iron" : "border-yellow");
  const s = { width: size, height: size };
  return (
    <span aria-hidden className={cn("pointer-events-none absolute inset-0 z-10", className)}>
      <span
        className={cn(tick, "border-t-[3px] border-l-[3px]")}
        style={{ ...s, top: inset, left: inset }}
      />
      <span
        className={cn(tick, "border-t-[3px] border-r-[3px]")}
        style={{ ...s, top: inset, right: inset }}
      />
      <span
        className={cn(tick, "border-b-[3px] border-l-[3px]")}
        style={{ ...s, bottom: inset, left: inset }}
      />
      <span
        className={cn(tick, "border-r-[3px] border-b-[3px]")}
        style={{ ...s, bottom: inset, right: inset }}
      />
    </span>
  );
}
