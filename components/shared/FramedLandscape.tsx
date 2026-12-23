import { useLocale } from "next-intl";
import { BeadBand } from "@/components/brand/BeadBand";
import { getPhoto } from "@/data/photos";
import { pick } from "@/data/types";
import { cn } from "@/lib/utils";
import { Landscape } from "./Landscape";

/**
 * A photo in a thin frame resting on a beadwork band, and its honest caption and
 * credit beside a bead-red edge. Used where text used to sit over a photo.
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
  /** "dark": on a green band, so the frame and caption are white. "onYellow": ink caption. */
  tone?: "light" | "dark" | "onYellow";
}) {
  const locale = useLocale();
  const photo = getPhoto(id);
  return (
    <figure className={cn("relative", className)}>
      <div className={cn("border-2", tone === "dark" ? "border-white" : "border-ink")}>
        <Landscape
          id={id}
          sizes={sizes}
          priority={priority}
          position={position}
          className={ratio}
        />
        <BeadBand />
      </div>
      <figcaption
        className={cn(
          "caption-bar mt-3 text-sm",
          tone === "dark"
            ? "border-yellow text-white/85"
            : tone === "onYellow"
              ? "border-ink text-ink"
              : "text-muted",
        )}
      >
        {pick(photo.caption, locale)}
        {photo.credit && <span className="block text-xs">{photo.credit}</span>}
      </figcaption>
    </figure>
  );
}
