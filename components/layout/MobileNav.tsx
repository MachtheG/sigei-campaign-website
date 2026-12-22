"use client";
import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Lockup } from "@/components/brand/Lockup";
import { SleeperDivider } from "@/components/brand/SleeperDivider";
import { buttonVariants } from "@/components/ui/button";
import { Link, usePathname } from "@/lib/i18n/navigation";
import { cn } from "@/lib/utils";
import { LanguageToggle } from "./LanguageToggle";
import { LiteToggle } from "./LiteToggle";
import { NavLinks } from "./NavLinks";

const OPEN_EVENT = "open-menu";
export const openMenu = () => window.dispatchEvent(new Event(OPEN_EVENT));

/**
 * Full-screen menu (native <dialog>: focus trap, Esc to close) holding the links,
 * the language switch, the calendar file, Donate and Lite mode. Actions sit at the
 * bottom, within thumb reach.
 */
export function MobileNav() {
  const t = useTranslations("common");
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => {
      ref.current?.showModal();
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, on);
    return () => window.removeEventListener(OPEN_EVENT, on);
  }, []);

  useEffect(() => {
    ref.current?.close();
  }, [pathname]);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      onClose={() => setOpen(false)}
      aria-label={t("nav.menu")}
      className="text-iron fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-white p-0 backdrop:bg-white"
    >
      {open && (
        <div className="shell flex h-full flex-col overflow-y-auto pt-3 pb-8">
          <div className="flex items-center justify-between">
            <Lockup />
            <button
              type="button"
              onClick={close}
              aria-label={t("a11y.closeMenu")}
              className="press border-iron hover:bg-soft inline-flex size-12 items-center justify-center border-2"
              autoFocus
            >
              <X aria-hidden />
            </button>
          </div>
          <SleeperDivider className="mt-4" />
          <nav aria-label={t("a11y.mainNav")} className="mt-4 flex-1">
            <NavLinks large onNavigate={close} />
          </nav>
          <div className="mt-8 flex flex-col gap-3">
            <LanguageToggle />
            <a
              href="/api/election.ics"
              download
              className="decoration-yellow inline-flex min-h-11 items-center font-semibold underline decoration-2 underline-offset-4"
            >
              {t("navNew.calendar")}
            </a>
            <Link
              href="/get-involved#donate"
              onClick={close}
              className={cn(buttonVariants({ size: "lg" }), "w-full")}
            >
              {t("footer.donate")}
            </Link>
            <LiteToggle />
          </div>
        </div>
      )}
    </dialog>
  );
}
