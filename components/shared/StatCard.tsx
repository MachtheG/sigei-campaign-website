import { useLocale, useTranslations } from "next-intl";
import { type Stat, statValue } from "@/data/record/stats";
import { sources } from "@/data/sources";
import { pick } from "@/data/types";
import { formatDate, formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";
import { ShareButton } from "./ShareButton";
import { SourceBadge } from "./SourceBadge";
import { StatCounter } from "./StatCounter";

type Props = { stat: Stat; className?: string; tone?: "paper" | "white" | "onYellow" };

const precision = (d: string) => (d.length === 4 ? "year" : d.length === 7 ? "month" : "day");

/**
 * One sourced figure: count-up number, careful label, its basis, a VISIBLE
 * "Outlet · date" source line, an as-of date for running counts, and WhatsApp share.
 */
export function StatCard({ stat, className, tone = "paper" }: Props) {
  const locale = useLocale();
  const t = useTranslations("common");
  const value = statValue(stat);
  const label = pick(stat.label, locale);
  const lead = sources[stat.sourceIds[0]];
  const asOf = stat.asOf ?? (stat.computed ? new Date().toISOString().slice(0, 10) : undefined);
  const leadDate = lead?.date || lead?.accessed;
  return (
    <article
      id={`stat-${stat.id}`}
      className={cn(
        "flex scroll-mt-32 flex-col gap-2.5 border-2 p-5 sm:p-6",
        tone === "onYellow"
          ? "border-iron bg-white"
          : tone === "paper"
            ? "border-rule bg-white"
            : "border-rule bg-soft",
        className,
      )}
    >
      <p className="t-figure text-green-deep text-[2.75rem] sm:text-5xl">
        <span className="figure-bar">
          <StatCounter value={value} decimals={stat.decimals} suffix={stat.suffix} />
        </span>
      </p>
      <h3 className="mt-1 font-sans text-base leading-snug font-semibold tracking-normal">
        {label}
      </h3>
      <p className="text-muted">{pick(stat.note, locale)}</p>
      {asOf && (
        <p className="text-muted text-sm">{t("stat.asOf", { date: formatDate(asOf, locale) })}</p>
      )}
      <div className="border-rule mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t pt-2">
        {lead && (
          <a
            href={lead.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-green inline-flex min-h-11 items-center text-sm font-semibold underline-offset-4 hover:underline"
          >
            {lead.outlet}
            {leadDate ? ` · ${formatDate(leadDate, locale, precision(leadDate))}` : ""} ↗
          </a>
        )}
        <ShareButton
          text={t("share.statText", {
            label,
            value: formatNumber(value, locale, stat.decimals ?? 0) + (stat.suffix ?? ""),
            source: [lead?.outlet, asOf && t("stat.asOf", { date: formatDate(asOf, locale) })]
              .filter(Boolean)
              .join(", "),
          })}
          url={`/${locale}/record#stat-${stat.id}`}
          label={t("stat.share")}
          className="-mr-3"
        />
      </div>
      {stat.sourceIds.some((id) => !sources[id]?.verified) && (
        <p className="text-sm font-semibold">{t("source.notVerified")}</p>
      )}
      {stat.sourceIds.length > 1 && <SourceBadge ids={stat.sourceIds} className="-ml-3" />}
    </article>
  );
}
