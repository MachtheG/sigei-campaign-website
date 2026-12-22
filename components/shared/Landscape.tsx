import Image from "next/image";
import { getPhoto } from "@/data/photos";
import { cn } from "@/lib/utils";

type Props = {
  /** A context photo id from data/photos.ts. Never a portrait of the Senator. */
  id: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  position?: string;
};

/**
 * A landscape or atmosphere photo in full colour, exactly as taken: no tint,
 * no scrim, and no text on top (Reli: text sits on flat colour beside the photo).
 * Decorative: alt="" (the credit lives in the footer and on /gallery).
 */
export function Landscape({ id, sizes, priority, className, position }: Props) {
  const photo = getPhoto(id);
  if (photo.kind === "senator") throw new Error(`Landscape is for places only, not "${id}"`);
  return (
    <div className={cn("bg-soft relative overflow-hidden", className)}>
      {photo.src && (
        <Image
          src={photo.src}
          alt=""
          fill
          sizes={sizes}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          quality={60}
          className="object-cover"
          style={{ objectPosition: position }}
        />
      )}
    </div>
  );
}
