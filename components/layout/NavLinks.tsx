"use client";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/lib/i18n/navigation";
import { NAV } from "@/lib/nav";
import { cn } from "@/lib/utils";

export function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function NavLinks({
  className,
  onNavigate,
  large,
}: {
  className?: string;
  onNavigate?: () => void;
  large?: boolean;
}) {
  const t = useTranslations("common.navNew");
  const pathname = usePathname();
  return (
    <ul className={className}>
      {NAV.map(({ key, href }) => {
        const active = isActive(pathname, href);
        return (
          <li key={key}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "press inline-flex min-h-11 items-center font-semibold whitespace-nowrap",
                large
                  ? "font-display border-rule text-green-deep w-full border-b py-2 text-3xl font-semibold"
                  : "text-iron hover:after:bg-rule relative px-2 text-[0.9375rem] after:absolute after:inset-x-2 after:bottom-1.5 after:h-[3px]",
                large &&
                  active &&
                  "decoration-yellow underline decoration-[6px] underline-offset-[10px]",
                !large && active && "after:!bg-yellow",
              )}
            >
              {t(key)}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
