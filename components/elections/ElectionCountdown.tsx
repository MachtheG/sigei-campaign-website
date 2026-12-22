import { useTranslations } from "next-intl";
import { Countdown } from "@/components/shared/Countdown";
import { SourceBadge } from "@/components/shared/SourceBadge";
import { buttonVariants } from "@/components/ui/button";
import { ELECTION, IEBC_LINKS } from "@/data/election";

export function ElectionCountdown() {
  const t = useTranslations("elections.countdown");
  const c = useTranslations("common.countdown");
  return (
    <section aria-labelledby="el-countdown" className="on-yellow border-iron border-y-2">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-24 lg:px-8">
        <h2 id="el-countdown" className="t-h2">
          {t("title")}
        </h2>
        <Countdown variant="large" className="mt-8" />
        <p className="text-iron/80 mt-4">{c("date")}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href="/api/election.ics"
            className={buttonVariants({ size: "lg", variant: "secondary" })}
          >
            {t("calendar")}
          </a>
          <a
            href={IEBC_LINKS.verify}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({
              size: "lg",
              variant: "outline",
              className: "text-iron",
            })}
          >
            {t("registered")} ↗
          </a>
          <a
            href={IEBC_LINKS.home}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({
              size: "lg",
              variant: "ghost",
              className: "text-iron",
            })}
          >
            {t("iebc")} ↗
          </a>
        </div>
        <p className="text-iron/80 mt-6 max-w-[60ch] text-sm">{t("note")}</p>
        <SourceBadge ids={ELECTION.sourceIds} className="mt-1 -ml-3" />
      </div>
    </section>
  );
}
