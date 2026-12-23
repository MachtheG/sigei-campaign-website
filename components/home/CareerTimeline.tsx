import { useTranslations } from "next-intl";
import { FramedLandscape } from "@/components/shared/FramedLandscape";
import { SplitHeadline } from "@/components/shared/SplitHeadline";
import { Timeline, type TimelineStep } from "@/components/shared/Timeline";
import { Link } from "@/lib/i18n/navigation";

/** Periods and sources come from the Parliament profile and committee coverage (data/sources.ts). */
const STEPS = [
  { id: "s1", period: "1987–1995", sourceIds: ["parliament-profile"] },
  { id: "s2", period: "1996–1999", sourceIds: ["parliament-profile"] },
  { id: "s3", period: "2001–2005", sourceIds: ["parliament-profile"] },
  { id: "s4", period: "2009 →", sourceIds: ["parliament-profile"] },
  { id: "s5", period: "2022", sourceIds: ["mzalendo-profile", "star-swearing-in-2022"] },
  { id: "s6", period: "2022 · 2025", sourceIds: ["standard-chair-2022", "eastleigh-chair-2025"] },
  { id: "s7", period: "10.08.2027", future: true },
] as const;

/** The road so far along the centre ridge, with the Kaplong hills framed beside the headline. */
export function CareerTimeline() {
  const t = useTranslations("home.career");
  const steps: TimelineStep[] = STEPS.map((s) => ({
    id: s.id,
    title: t(s.id),
    body: t(`${s.id}b`),
    period: s.period,
    sourceIds: "sourceIds" in s ? s.sourceIds : undefined,
    future: "future" in s,
  }));
  return (
    <section aria-labelledby="home-career" className="bg-white">
      <div className="shell py-[var(--section)]">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <SplitHeadline
            id="home-career"
            lines={[t("line1"), t("line2"), t("line3")]}
            className="md:col-span-7"
          />
          <FramedLandscape
            id="kaplong-hills"
            sizes="(min-width: 768px) 40vw, 92vw"
            ratio="aspect-[16/9]"
            className="md:col-span-5"
          />
        </div>
        <Timeline steps={steps} className="mt-14" />
        <div className="mt-10">
          <Link
            href="/story"
            className="decoration-yellow inline-flex min-h-11 items-center font-semibold underline decoration-2 underline-offset-4"
          >
            {t("cta")} →
          </Link>
        </div>
      </div>
    </section>
  );
}
