import { useTranslations } from "next-intl";
import { Lockup } from "@/components/brand/Lockup";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/lib/i18n/navigation";
import { cn } from "@/lib/utils";
import { LanguageToggle } from "./LanguageToggle";
import { MenuButton } from "./MenuButton";
import { NavLinks } from "./NavLinks";

/**
 * Solid white header (the UDA logo sits on white only): shield lockup with the
 * party logo past a thin rule · links (active one underlined in yellow) ·
 * 10.08.2027 (.ics) · EN/SW · Donate · Menu.
 */
export function Header() {
  const t = useTranslations("common");
  return (
    <header className="border-rule text-ink sticky top-0 z-30 border-b bg-white">
      <div className="scroll-progress bg-yellow absolute inset-x-0 bottom-0 h-0.5" aria-hidden />
      <div className="shell flex min-h-16 items-center gap-2 sm:gap-3 lg:min-h-20">
        <Link
          href="/"
          aria-label={`${t("site.name")}, ${t("site.role")}`}
          className="press mr-auto flex min-h-11 items-center"
        >
          <Lockup withParty />
        </Link>
        <nav aria-label={t("a11y.mainNav")} className="hidden xl:block">
          <NavLinks className="flex items-center gap-1" />
        </nav>
        <a
          href="/api/election.ics"
          download
          aria-label={t("navNew.calendar")}
          className="decoration-yellow hidden min-h-11 items-center px-1 text-sm font-semibold tabular-nums underline decoration-2 underline-offset-4 md:inline-flex xl:hidden 2xl:inline-flex"
        >
          10.08.2027
        </a>
        <span className="hidden sm:block">
          <LanguageToggle />
        </span>
        <Link
          href="/get-involved#donate"
          className={cn(buttonVariants({ size: "sm" }), "hidden sm:inline-flex")}
        >
          {t("footer.donate")}
        </Link>
        <MenuButton />
      </div>
    </header>
  );
}
