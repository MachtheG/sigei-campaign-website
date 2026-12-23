import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { ShieldEmblem } from "@/components/brand/ShieldEmblem";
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
 * Ngao hero: white ground with a Ngao-green panel. The portrait, in full colour, stands
 * in front of a large white line-art shield. Beside it: his name, the slogan with
 * "Ngao Yetu." on the yellow highlighter bar, the two jobs of a senator, and three
 * sourced figures in the rally voice.
 */
export function HomeHero() {
  const t = useTranslations("home");
  const b = useTranslations("common.brand");
  const locale = useLocale();
  const portrait = getPhoto("hero-main");
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-white">
      {/* The green panel: a band behind the portrait on phones, the right-hand panel from md. */}
      <span
        aria-hidden
        className="bg-green-deep absolute inset-x-0 top-0 -z-10 h-[24rem] sm:h-[32rem] md:inset-y-0 md:right-0 md:left-auto md:h-auto md:w-[42%]"
      />

      <div className="shell grid gap-10 pt-8 pb-12 md:grid-cols-12 md:items-center md:gap-8 md:py-16 lg:py-20">
        {portrait.src && (
          <figure className="relative mx-auto mt-[42%] w-[60%] max-w-[20rem] md:order-2 md:col-span-5 md:mt-[28%] md:mr-0 md:w-full md:max-w-[25rem]">
            {/* The shield stands behind him; its star rises above the portrait like a crest. */}
            <ShieldEmblem
              tone="white"
              weight="fine"
              className="absolute bottom-[6%] left-1/2 -z-10 h-[150%] w-auto -translate-x-1/2 md:h-[138%]"
            />
            <div className="relative aspect-[4/5] overflow-hidden border-2 border-white bg-white">
              <Image
                src={portrait.src}
                alt={pick(portrait.alt, locale)}
                fill
                priority
                sizes="(min-width: 768px) 400px, 64vw"
                className="object-cover object-top"
              />
            </div>
            <figcaption className="text-ink border-yellow mt-3 border-l-2 pl-3 text-xs md:text-white">
              {pick(portrait.caption, locale)}
              {portrait.credit && <span className="block opacity-90">{portrait.credit}</span>}
            </figcaption>
          </figure>
        )}

        <div className="flex flex-col gap-5 md:order-1 md:col-span-7">
          <p className="t-eyebrow">{t("hero.eyebrow")}</p>
          <h1 id="hero-title" className="flex flex-col gap-3">
            <span className="text-green-deep font-display text-2xl sm:text-3xl">
              {t("hero.name")}
            </span>
            <span lang="sw" className="t-display text-ink">
              <span className="block">{t("hero.line1")}</span>
              <span className="mt-1 block italic">
                <span className="hl">{t("hero.line2")}</span>
              </span>
            </span>
          </h1>
          <p className="t-lead max-w-[46ch]">
            <span lang="sw" className="block font-semibold">
              {t("hero.taglineSw")}
            </span>
            <span lang="en" className="text-muted mt-2 block text-base sm:text-lg">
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
          <p className="rally text-green text-sm">
            {b("hashtag1")} · {b("hashtag2")}
          </p>

          <dl
            aria-label={t("hero.proofLabel")}
            className="border-rule mt-2 grid grid-cols-3 gap-3 border-t pt-6 sm:gap-6"
          >
            {PROOF.map((p) => (
              <div key={p.label} className="flex flex-col gap-2">
                <dt className="order-2 text-xs leading-snug font-semibold sm:text-sm">
                  {t(`proof.${p.label}`)}
                </dt>
                <dd className="order-1">
                  <span className="t-figure figure-bar text-green-deep text-[1.0625rem] sm:text-3xl">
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
