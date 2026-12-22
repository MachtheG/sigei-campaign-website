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
      className="press border-iron/30 hover:border-iron text-iron inline-flex min-h-11 items-center gap-2 border-2 px-4 text-sm font-semibold"
    >
      <Menu aria-hidden className="size-4" />
      {t("menu")}
    </button>
  );
}
