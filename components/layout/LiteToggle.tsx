"use client";
import { useTranslations } from "next-intl";
import { useLite } from "@/components/shared/LiteProvider";
import { cn } from "@/lib/utils";

export function LiteToggle({ tone = "default" }: { tone?: "default" | "light" }) {
  const t = useTranslations("common.lite");
  const { lite, setLite } = useLite();
  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        role="switch"
        aria-checked={lite}
        aria-label={t("label")}
        onClick={() => setLite(!lite)}
        className="press inline-flex min-h-11 items-center gap-3 pr-1 text-sm font-semibold"
      >
        <span
          className={cn(
            "relative h-7 w-12 border-2 transition-colors",
            lite
              ? "border-iron bg-yellow"
              : tone === "light"
                ? "border-white/70"
                : "border-iron/60",
          )}
        >
          <span
            className={cn(
              "absolute top-0.5 left-0.5 size-5 transition-transform",
              tone === "light" ? "bg-white" : "bg-iron/60",
              lite && "!bg-iron translate-x-5",
            )}
          />
        </span>
        <span>
          {t("label")}: {lite ? t("on") : t("off")}
        </span>
      </button>
      <span className="sr-only">{t("hint")}</span>
    </div>
  );
}
