import { cn } from "@/lib/utils";
import { SHIELD_PATH } from "./ShieldEmblem";

/**
 * The simplified mark (shield, ridge and one zigzag) for small sizes: the
 * lockup, favicons, profile pictures and badges. Heavier lines than the emblem.
 */
export function ShieldMark({
  tone = "green",
  className,
}: {
  tone?: "green" | "white";
  className?: string;
}) {
  const line = tone === "white" ? "var(--bg)" : "var(--green-deep)";
  return (
    <svg
      viewBox="0 0 120 240"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn("block", className)}
    >
      <path d="M60 14V88M60 128V226" stroke={line} strokeWidth="9" />
      <polyline
        points="30,118 40,98 50,118 60,98 70,118 80,98 90,118"
        stroke="var(--yellow)"
        strokeWidth="9"
      />
      <path d={SHIELD_PATH} stroke={line} strokeWidth="10" />
    </svg>
  );
}
