"use client";
import { Menu } from "lucide-react";
import { useTranslations } from "next-intl";
import { openMenu } from "./MobileNav";

/** Opens the full-screen menu (links, language, calendar, Donate, Lite mode). Visible at every width. */
export function MenuButton() {
  const t = useTranslations("common.nav");
  return (
    <button
      type="button"
      onClick={openMenu}
      aria-haspopup="dialog"
      className="press border-ink/30 hover:border-ink text-ink inline-flex min-h-11 min-w-11 items-center justify-center gap-2 border-2 px-3 text-sm font-semibold sm:px-4"
    >
      <Menu aria-hidden className="size-5 sm:size-4" />
      {/* Phones: icon only, so the shield lockup and the UDA logo keep their room. */}
      <span className="sr-only sm:not-sr-only">{t("menu")}</span>
    </button>
  );
}
