"use client";
import { useTranslations } from "next-intl";
import { useCountdown } from "@/lib/hooks/useCountdown";
import { Link } from "@/lib/i18n/navigation";

/**
 * Slim bar above the header: live days-left + Donate.
 * At 375px it collapses to "D-xxx · Donate"; the full date shows from sm up.
 */
export function TopStrip() {
  const t = useTranslations("common.topStrip");
  const state = useCountdown(60_000);
  const days = state?.phase === "before" ? state.remaining.days : null;
  return (
    <div className="on-yellow border-iron border-b-2">
      <div className="shell flex h-11 items-center justify-between gap-4 text-sm sm:justify-center sm:gap-6">
        <Link
          href="/elections"
          className="inline-flex min-h-11 items-center gap-3 font-semibold tabular-nums"
        >
          <span className="sr-only">{t("label")}: </span>
          <span>{days !== null ? t("daysLeft", { days }) : "10.08.2027"}</span>
          <span className="hidden font-normal sm:inline">{t("date")}</span>
        </Link>
        <Link
          href="/get-involved#donate"
          className="inline-flex min-h-11 items-center px-1 font-semibold underline decoration-2 underline-offset-4"
        >
          {t("donate")} →
        </Link>
      </div>
    </div>
  );
}
