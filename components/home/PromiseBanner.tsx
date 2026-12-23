import { useTranslations } from "next-intl";
import { BeadBand } from "@/components/brand/BeadBand";

/** The second-term line, said once on the page, on the full-width yellow band (ink text only). */
export function PromiseBanner() {
  const t = useTranslations("common.brand");
  return (
    <section aria-labelledby="second-term-line" className="on-yellow">
      <div className="shell grid gap-6 py-12 sm:py-16 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <p className="t-eyebrow">{t("secondTermLabel")}</p>
          <h2
            id="second-term-line"
            lang="sw"
            className="font-display mt-3 text-[clamp(2.25rem,1.3rem+4vw,4.75rem)] leading-[1.02] italic"
          >
            “{t("secondTerm")}”
          </h2>
          <p lang="en" className="mt-4 text-lg font-semibold sm:text-xl">
            {t("secondTermEn")}
          </p>
        </div>
        <p className="rally text-lg md:col-span-4 md:text-right">
          <span className="block">{t("hashtag1")}</span>
          <span className="block">{t("hashtag2")}</span>
        </p>
      </div>
      <BeadBand />
    </section>
  );
}
