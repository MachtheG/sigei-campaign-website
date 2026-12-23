import Image from "next/image";
import { useLocale } from "next-intl";
import { getPhoto } from "@/data/photos";
import { pick } from "@/data/types";
import { cn } from "@/lib/utils";

type Props = {
  /** A photo id from data/photos.ts. */
  id: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  position?: string;
};

/**
 * A photo in full colour, exactly as taken: no tint, no scrim, and no text on
 * top (Ngao: text sits on flat colour beside the photo). Places are decorative
 * (alt=""; the caption sits beside them); photos of the Senator keep their alt text.
 */
export function Landscape({ id, sizes, priority, className, position }: Props) {
  const locale = useLocale();
  const photo = getPhoto(id);
  return (
    <div className={cn("bg-soft relative overflow-hidden", className)}>
      {photo.src && (
        <Image
          src={photo.src}
          alt={photo.kind === "senator" ? pick(photo.alt, locale) : ""}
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
