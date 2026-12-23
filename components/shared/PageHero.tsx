import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { BeadBand } from "@/components/brand/BeadBand";
import { FramedLandscape } from "./FramedLandscape";

type Props = {
  /** Message namespace holding hero.title / hero.lead (and optional hero.eyebrow). */
  ns: string;
  /** Optional photo, framed on a Ngao-green panel beside the title (each photo once per page). */
  image?: string;
  eyebrow?: string;
  children?: React.ReactNode;
};

/**
 * Inner-page opening on white: beadwork strip, eyebrow, title, lead. With a photo,
 * a flat Ngao-green panel holds it (right on md, below on phones); without one,
 * a beadwork band closes the hero.
 */
export function PageHero({ ns, image, eyebrow, children }: Props) {
  const t = useTranslations(ns);
  return (
    <section
      aria-labelledby="page-title"
      className={cn("relative isolate overflow-hidden bg-white")}
    >
      {image && (
        <span
          aria-hidden
          className="bg-green-deep absolute inset-x-0 bottom-0 -z-10 h-56 md:inset-y-0 md:right-0 md:left-auto md:h-auto md:w-[44%]"
        />
      )}
      <div
        className={cn(
          "shell grid gap-10 py-14 md:py-20",
          image && "md:grid-cols-12 md:items-center",
        )}
      >
        <div className={cn("flex flex-col gap-4", image && "md:col-span-7")}>
          <span className="kicker-bar" aria-hidden />
          {eyebrow && <p className="t-eyebrow">{eyebrow}</p>}
          <h1 id="page-title" className="t-h1 text-green-deep max-w-[18ch]">
            {t("hero.title")}
          </h1>
          <p className="t-lead text-muted max-w-[52ch]">{t("hero.lead")}</p>
          {children}
        </div>
        {image && (
          <FramedLandscape
            id={image}
            sizes="(min-width: 768px) 36vw, 92vw"
            priority
            ratio="aspect-[4/3]"
            tone="dark"
            className="md:col-span-5"
          />
        )}
      </div>
      {!image && <BeadBand />}
    </section>
  );
}
