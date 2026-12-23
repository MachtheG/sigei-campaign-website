import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { ShieldMark } from "./ShieldMark";
import { UdaLogo } from "./UdaLogo";

/**
 * Ngao lockup: the shield mark, "Hillary Sigei" in DM Serif Display and
 * "SENETA · BOMET COUNTY" in spaced capitals. `withParty` adds the official UDA
 * logo after the name, past a thin rule: white grounds only. `dark` for the green footer.
 */
export function Lockup({
  tone = "light",
  size = "md",
  withParty = false,
  className,
}: {
  tone?: "light" | "dark";
  size?: "md" | "lg";
  withParty?: boolean;
  className?: string;
}) {
  const t = useTranslations("common.site");
  const dark = tone === "dark";
  const lg = size === "lg";
  return (
    <span className={cn("inline-flex items-center", lg ? "gap-4" : "gap-2.5 sm:gap-3", className)}>
      <ShieldMark
        tone={dark ? "white" : "green"}
        className={cn("shrink-0", lg ? "h-16 w-8" : "h-10 w-5 sm:h-12 sm:w-6")}
      />
      <span className="flex flex-col justify-center leading-none">
        <span
          className={cn(
            "font-display whitespace-nowrap",
            lg ? "text-[2.125rem]" : "text-[1.375rem] sm:text-[1.625rem]",
            dark ? "text-white" : "text-green-deep",
          )}
        >
          {t("lockupName")}
        </span>
        <span
          className={cn(
            "mt-1 text-[0.5625rem] font-bold tracking-[0.08em] whitespace-nowrap uppercase min-[360px]:tracking-[0.12em] sm:text-[0.625rem] sm:tracking-[0.2em]",
            dark ? "text-yellow" : "text-bead",
          )}
        >
          {t("lockupSub")}
        </span>
      </span>
      {withParty && !dark && (
        <>
          <span aria-hidden className="bg-rule ml-1 h-9 w-px self-center sm:ml-2 sm:h-10" />
          <UdaLogo className="ml-0.5 sm:ml-1 lg:size-12" />
        </>
      )}
    </span>
  );
}
