import { cn } from "@/lib/utils";

const SLEEPERS = Array.from({ length: 64 }, (_, i) => i);

/**
 * A row of railway sleepers (24 × 6 dashes): the Reli section divider.
 * Flat blocks, clipped to the width it is given. Decorative only.
 */
export function SleeperDivider({
  className,
  tone = "yellow",
}: {
  className?: string;
  tone?: "yellow" | "iron";
}) {
  return (
    <span aria-hidden className={cn("flex h-1.5 w-full gap-4 overflow-hidden", className)}>
      {SLEEPERS.map((i) => (
        <span
          key={i}
          className={cn("h-full w-6 shrink-0", tone === "yellow" ? "bg-yellow" : "bg-iron")}
        />
      ))}
    </span>
  );
}
