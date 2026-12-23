import { useTranslations } from "next-intl";
import { Lockup } from "@/components/brand/Lockup";
import { BeadBand } from "@/components/brand/BeadBand";
import { Link } from "@/lib/i18n/navigation";
import { SOCIALS } from "@/lib/nav";
import { LiteToggle } from "./LiteToggle";

const EXPLORE = [
  ["story", "/story"],
  ["record", "/record"],
  ["kazi", "/kazi-iendelee"],
  ["bomet", "/bomet"],
  ["news", "/news"],
  ["gallery", "/gallery"],
  ["party", "/party"],
  ["elections", "/elections"],
  ["contact", "/contact"],
  ["privacy", "/privacy"],
] as const;

const TAKE_PART = [
  ["pledge", "/get-involved#pledge"],
  ["volunteer", "/get-involved#volunteer"],
  ["host", "/get-involved#host"],
  ["donate", "/get-involved#donate"],
] as const;

const linkCls =
  "press inline-flex min-h-11 items-center text-white/90 underline-offset-4 hover:text-yellow hover:underline";

/** The green footer under a beadwork band: lockup, party line and hashtags, Explore + Take part columns, photo credits and the draft-content note. */
export function Footer() {
  const t = useTranslations("common");
  return (
    <footer className="band-green">
      <BeadBand />
      <div className="shell grid gap-10 py-14 md:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <Lockup tone="dark" size="lg" />
          <p className="mt-4 max-w-[42ch] text-white/85">
            {t("site.name")} · {t("site.role")}
          </p>
          <p lang="sw" className="font-display mt-5 text-2xl text-white">
            {t("brand.slogan1")} <span className="text-yellow italic">{t("brand.slogan2")}</span>
          </p>
          <p className="rally text-yellow mt-2 text-sm">
            {t("brand.hashtag1")} · {t("brand.hashtag2")}
          </p>
          <p className="mt-3 text-sm font-bold tracking-[0.12em] text-white uppercase">
            {t("brand.party")}
          </p>
          <p className="mt-4 max-w-[42ch] text-sm text-white/85">{t("footer.draftNote")}</p>
          <div className="mt-5">
            <LiteToggle tone="light" />
          </div>
        </div>
        <nav aria-label={t("footer.explore")}>
          <h2 className="t-eyebrow">{t("footer.explore")}</h2>
          <ul className="mt-2 grid grid-cols-2 gap-x-4 md:grid-cols-1">
            {EXPLORE.map(([key, href]) => (
              <li key={key}>
                <Link href={href} className={linkCls}>
                  {t(`navNew.${key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="t-eyebrow">{t("footer.takePart")}</h2>
          <ul className="mt-2">
            {TAKE_PART.map(([key, href]) => (
              <li key={key}>
                <Link href={href} className={linkCls}>
                  {t(`footer.${key}`)}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={SOCIALS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className={linkCls}
              >
                {t("footer.facebook")} ↗
              </a>
            </li>
            <li>
              <a href={SOCIALS.x} target="_blank" rel="noopener noreferrer" className={linkCls}>
                {t("footer.x")} ↗
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="shell flex flex-col gap-2 py-6 text-sm text-white/90 md:flex-row md:flex-wrap md:items-center md:justify-between">
          <p>
            {t("footer.credits")}{" "}
            <Link
              href="/gallery#credits"
              className="decoration-yellow inline-flex min-h-11 items-center font-semibold underline decoration-2 underline-offset-4"
            >
              {t("footer.creditsLink")}
            </Link>
          </p>
          <p>{t("footer.authorised")}</p>
          <p>{t("footer.notOfficial")}</p>
        </div>
      </div>
    </footer>
  );
}
