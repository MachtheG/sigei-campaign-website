import { useLocale, useTranslations } from "next-intl";
import { constituencies } from "@/data/record/constituencies";
import { sources } from "@/data/sources";
import { pick } from "@/data/types";
import { formatNumber } from "@/lib/format";

/** Name, 2022 register size and share of the county, with the IEBC source visible. */
export function ConstituencyHero({ id }: { id: string }) {
  const t = useTranslations("bomet.place");
  const locale = useLocale();
  const ranked = [...constituencies].sort((a, b) => b.voters2022 - a.voters2022);
  const index = ranked.findIndex((c) => c.id === id);
  const c = ranked[index];
  const total = ranked.reduce((n, x) => n + x.voters2022, 0);
  const share = new Intl.NumberFormat(locale === "sw" ? "sw-KE" : "en-KE", {
    style: "percent",
    maximumFractionDigits: 1,
  }).format(c.voters2022 / total);
  const name = pick(c.name, locale);
  const src = sources["iebc-voters-2022"];
  return (
    <section aria-labelledby="page-title" className="border-yellow border-b-[6px] bg-white">
      <div className="shell flex flex-col gap-4 py-14 md:py-20">
        <span className="kicker-bar" aria-hidden />
        <p className="t-eyebrow">{t("eyebrow", { n: index + 1 })}</p>
        <h1 id="page-title" className="t-display text-green-deep">
          {t("title", { name })}
        </h1>
        <p className="t-lead text-muted max-w-[52ch]">
          {t("lead", {
            name,
            voters: formatNumber(c.voters2022, locale),
            share,
            total: formatNumber(total, locale),
          })}
        </p>
        <p className="t-figure text-green-deep text-6xl sm:text-7xl">
          <span className="figure-bar">{formatNumber(c.voters2022, locale)}</span>
        </p>
        <a
          href={src.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-green inline-flex min-h-11 items-center text-sm font-semibold underline-offset-4 hover:underline"
        >
          {t("source")} ↗
        </a>
      </div>
    </section>
  );
}
