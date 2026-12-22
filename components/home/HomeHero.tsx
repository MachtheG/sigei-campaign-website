import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { CornerTicks } from "@/components/brand/CornerTicks";
import { buttonVariants } from "@/components/ui/button";
import { getPhoto } from "@/data/photos";
import { pick } from "@/data/types";
import { Link } from "@/lib/i18n/navigation";

const PROOF = [
  { value: "2×", label: "chair", source: "chairSource" },
  { value: "600,000+", label: "growers", source: "growersSource" },
  { value: "237,192", label: "votes", source: "votesSource" },
] as const;

/**
 * Reli hero: white ground with a flat yellow block, the official portrait in full
 * colour inside an iron frame with corner ticks, the Kiswahili-first name and
 * tagline (Checkpoint 2 copy), and the three sourced figures.
 */
export function HomeHero() {
  const t = useTranslations("home");
  const locale = useLocale();
  const portrait = getPhoto("hero-main");
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-white">
      {/* The yellow block: a band behind the portrait on phones, the right-hand panel from md. */}
      <span
        aria-hidden
        className="bg-yellow absolute inset-x-0 top-0 -z-10 h-[17rem] sm:h-[21rem] md:inset-y-0 md:right-0 md:left-auto md:h-auto md:w-[40%]"
      />

      <div className="shell grid gap-10 pt-8 pb-12 md:grid-cols-12 md:items-center md:gap-8 md:py-16 lg:py-20">
        {portrait.src && (
          <figure className="mx-auto w-[72%] max-w-[22rem] md:order-2 md:col-span-5 md:mr-0 md:w-full md:max-w-[26rem]">
            <div className="relative">
              <CornerTicks tone="iron" />
              <div className="border-iron relative aspect-[4/5] overflow-hidden border-2 bg-white">
                <Image
                  src={portrait.src}
                  alt={pick(portrait.alt, locale)}
                  fill
                  priority
                  sizes="(min-width: 768px) 416px, 72vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
            <figcaption className="caption-bar border-iron text-iron mt-3 text-xs">
              {pick(portrait.caption, locale)}
              {portrait.credit && <span className="block">{portrait.credit}</span>}
            </figcaption>
          </figure>
        )}

        <div className="flex flex-col gap-5 md:order-1 md:col-span-7">
          <span className="kicker-bar" aria-hidden />
          <p className="t-eyebrow">{t("hero.eyebrow")}</p>
          <h1 id="hero-title" lang="sw" className="t-display text-iron">
            <span className="block">{t("hero.line1")}</span>
            <span className="t-second text-green-deep block">
              <span className="decoration-yellow underline decoration-[0.12em] underline-offset-[0.16em] [text-decoration-skip-ink:none]">
                {t("hero.line2")}
              </span>
            </span>
          </h1>
          <p className="t-lead max-w-[40ch]">
            <span lang="sw" className="block font-semibold">
              {t("hero.taglineSw")}
            </span>
            <span lang="en" className="text-muted block text-base sm:text-lg">
              {t("hero.tagline")}
            </span>
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/record" className={buttonVariants({ size: "lg" })}>
              {t("hero.ctaRecord")}
            </Link>
            <Link
              href="/get-involved#pledge"
              className={buttonVariants({ variant: "secondary", size: "lg" })}
            >
              {t("hero.ctaPledge")}
            </Link>
          </div>

          <dl aria-label={t("hero.proofLabel")} className="mt-4 grid grid-cols-3 gap-3 sm:gap-6">
            {PROOF.map((p) => (
              <div key={p.label} className="flex flex-col gap-2">
                <dt className="order-2 text-xs leading-snug font-semibold sm:text-sm">
                  {t(`proof.${p.label}`)}
                </dt>
                <dd className="order-1">
                  <span className="t-figure figure-bar text-green-deep text-2xl sm:text-4xl">
                    {p.value}
                  </span>
                </dd>
                <dd className="text-muted order-3 hidden text-xs sm:block">
                  {t(`proof.${p.source}`)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
