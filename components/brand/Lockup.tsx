import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

/**
 * Text lockup: a yellow bar, "HILLARY SIGEI" in Bodoni capitals and
 * "SENATOR · BOMET COUNTY" in spaced DM Sans. `dark` for the iron footer.
 */
export function Lockup({
  tone = "light",
  size = "md",
  className,
}: {
  tone?: "light" | "dark";
  size?: "md" | "lg";
  className?: string;
}) {
  const t = useTranslations("common.site");
  const dark = tone === "dark";
  return (
    <span className={cn("inline-flex items-stretch gap-3", className)}>
      <span aria-hidden className="bg-yellow w-1.5 shrink-0" />
      <span className="flex flex-col justify-center leading-none">
        <span
          className={cn(
            "font-display font-semibold tracking-[0.06em] uppercase",
            size === "lg" ? "text-3xl" : "text-xl sm:text-[1.375rem]",
            dark ? "text-white" : "text-green-deep",
          )}
        >
          {t("lockupName")}
        </span>
        <span
          className={cn(
            "mt-1.5 text-[0.6875rem] font-semibold tracking-[0.2em] whitespace-nowrap uppercase",
            dark ? "text-yellow" : "text-brick",
          )}
        >
          {t("lockupSub")}
        </span>
      </span>
    </span>
  );
}
