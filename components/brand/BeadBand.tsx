import { cn } from "@/lib/utils";

/**
 * The beadwork band as a divider: a zigzag of UDA yellow and green between thin
 * bead-red edges, in the pattern of women's beadwork. Decorative only.
 */
export function BeadBand({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "block h-2.5 w-full bg-[url('/brand/bead-strip.svg')] bg-[length:auto_100%] bg-repeat-x",
        className,
      )}
    />
  );
}
