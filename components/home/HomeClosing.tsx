import { useTranslations } from "next-intl";
import { FramedLandscape } from "@/components/shared/FramedLandscape";

/**
 * Closing: Bomet's farmland framed beside a short identity block and the trust
 * line. A white section, so the iron CTA band above and the iron footer below stay apart.
 */
export function HomeClosing() {
  const t = useTranslations("home.closing");
  const c = useTranslations("common");
  return (
    <section aria-label={t("alt")} className="bg-white">
      <div className="shell grid gap-10 py-[var(--section)] md:grid-cols-12 md:items-center">
        <FramedLandscape
          id="rainbow-farmland"
          sizes="(min-width: 768px) 50vw, 92vw"
          ratio="aspect-[3/2]"
          className="md:col-span-6"
        />
        <div className="md:col-span-6">
          <span className="kicker-bar" aria-hidden />
          <p
            lang="sw"
            className="font-display text-green-deep mt-5 text-[clamp(2rem,1.4rem+2.6vw,3rem)] leading-[1.05] font-semibold"
          >
            <span className="block">{t("line1")}</span>
            <span className="t-second block">{t("line2")}</span>
          </p>
          <p className="text-muted mt-3">{t("who")}</p>
          <p className="caption-bar mt-6 text-lg font-semibold">{c("trust")}</p>
        </div>
      </div>
    </section>
  );
}
