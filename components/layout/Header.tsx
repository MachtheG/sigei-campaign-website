import { useTranslations } from "next-intl";
import { Lockup } from "@/components/brand/Lockup";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/lib/i18n/navigation";
import { cn } from "@/lib/utils";
import { LanguageToggle } from "./LanguageToggle";
import { MenuButton } from "./MenuButton";
import { NavLinks } from "./NavLinks";

/**
 * Lean white header: lockup · six links (active one underlined in yellow) ·
 * 10.08.2027 (.ics) · EN/SW · Donate · Menu. The site's only blurred surface.
 */
export function Header() {
  const t = useTranslations("common");
  return (
    <header className="border-rule text-iron sticky top-0 z-30 border-b bg-white/95 backdrop-blur">
      <div className="scroll-progress bg-yellow absolute inset-x-0 bottom-0 h-0.5" aria-hidden />
      <div className="shell flex min-h-16 items-center gap-3 lg:min-h-20">
        <Link
          href="/"
          aria-label={`${t("site.name")}, ${t("site.role")}`}
          className="press mr-auto flex min-h-11 items-center"
        >
          <Lockup />
        </Link>
        <nav aria-label={t("a11y.mainNav")} className="hidden xl:block">
          <NavLinks className="flex items-center gap-1" />
        </nav>
        <a
          href="/api/election.ics"
          download
          aria-label={t("navNew.calendar")}
          className="decoration-yellow hidden min-h-11 items-center px-1 text-sm font-semibold tabular-nums underline decoration-2 underline-offset-4 md:inline-flex"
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
