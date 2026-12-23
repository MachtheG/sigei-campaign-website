import { useTranslations } from "next-intl";
import { ShieldEmblem } from "@/components/brand/ShieldEmblem";

/** The rally call and hashtags, in the rally voice on the page's one green band. */
export function RallyCall() {
  const t = useTranslations("common.brand");
  const calls = [t("rallyQ1"), t("rallyQ2")];
  return (
    <section aria-labelledby="rally-call" className="band-green relative isolate overflow-hidden">
      <ShieldEmblem
        tone="white"
        weight="fine"
        className="absolute top-1/2 right-[4%] -z-10 hidden h-[130%] w-auto -translate-y-1/2 opacity-30 md:block"
      />
      <div className="shell py-14 sm:py-20">
        <h2 id="rally-call" className="t-eyebrow">
          {t("rallyLabel")}
        </h2>
        <p className="mt-2 max-w-[48ch] text-white/85">{t("rallyLead")}</p>
        <ul lang="sw" className="mt-8 space-y-3">
          {calls.map((q) => (
            <li
              key={q}
              className="rally flex flex-wrap items-baseline gap-x-5 text-[clamp(2rem,1.2rem+4vw,4.5rem)]"
            >
              <span>{q}</span>
              <span aria-hidden className="text-white/60">
                →
              </span>
              <span className="text-yellow">{t("rallyA")}</span>
            </li>
          ))}
        </ul>
        <p className="rally text-yellow mt-8 text-lg">
          {t("hashtag1")} · {t("hashtag2")}
        </p>
      </div>
    </section>
  );
}
