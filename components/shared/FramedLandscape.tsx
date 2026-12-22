import { useLocale } from "next-intl";
import { CornerTicks } from "@/components/brand/CornerTicks";
import { getPhoto } from "@/data/photos";
import { pick } from "@/data/types";
import { cn } from "@/lib/utils";
import { Landscape } from "./Landscape";

/**
 * A landscape in an iron frame with yellow corner ticks, and its honest caption
 * and credit under a yellow caption bar. Used where text used to sit over a photo.
 */
export function FramedLandscape({
  id,
  sizes,
  priority,
  ratio = "aspect-[4/3]",
  position,
  className,
  tone = "light",
}: {
  id: string;
  sizes: string;
  priority?: boolean;
  /** Aspect-ratio class for the frame. */
  ratio?: string;
  position?: string;
  className?: string;
  /** "onYellow": the caption may sit on a yellow block, so it is iron with an iron bar. */
  tone?: "light" | "dark" | "onYellow";
}) {
  const locale = useLocale();
  const photo = getPhoto(id);
  return (
    <figure className={cn("relative", className)}>
      <div className="relative">
        <CornerTicks tone={tone === "onYellow" ? "iron" : "yellow"} />
        <Landscape
          id={id}
          sizes={sizes}
          priority={priority}
          position={position}
          className={cn("border-2", tone === "dark" ? "border-white" : "border-iron", ratio)}
        />
      </div>
      <figcaption
        className={cn(
          "caption-bar mt-3 text-sm",
          tone === "dark"
            ? "text-white/85"
            : tone === "onYellow"
              ? "border-iron text-iron"
              : "text-muted",
        )}
      >
        {pick(photo.caption, locale)}
        {photo.credit && <span className="block text-xs">{photo.credit}</span>}
      </figcaption>
    </figure>
  );
}
