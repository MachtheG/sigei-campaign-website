import { useTranslations } from "next-intl";
import { SleeperDivider } from "@/components/brand/SleeperDivider";

/** Splits "Sauti ya Bomet. Kazi Iendelee." into its two sentences; the second is set in italic. */
const split = (line: string) => {
  const i = line.indexOf(". ");
  return i === -1 ? [line, ""] : [line.slice(0, i + 1), line.slice(i + 2)];
};

/** The campaign's one line (Checkpoint 2: option 3), said once on the page, on the full-width yellow band. */
export function PromiseBanner() {
  const t = useTranslations("common.promise");
  const [sw1, sw2] = split(t("sw"));
  return (
    <section aria-label={t("en")} className="on-yellow">
      <div className="shell py-12 sm:py-16">
        <p
          lang="sw"
          className="font-display text-[clamp(2.25rem,1.3rem+4vw,4.5rem)] leading-[1.02] font-semibold"
        >
          <span className="block">{sw1}</span>
          {sw2 && <span className="t-second text-green-deep block">{sw2}</span>}
        </p>
        <p lang="en" className="mt-4 text-lg font-semibold sm:text-xl">
          {t("en")}
        </p>
        <SleeperDivider tone="iron" className="mt-8 max-w-[20rem]" />
      </div>
    </section>
  );
}
