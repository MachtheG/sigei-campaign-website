import { useTranslations } from "next-intl";
import { ShieldEmblem } from "@/components/brand/ShieldEmblem";

const PILLARS = ["sauti", "ngao", "hesabu", "mashinani"] as const;
const PARTS = ["star", "band", "ridge", "leaves"] as const;

/**
 * "Ngao: the shield": what a senator does, in one image. The emblem, how to read it,
 * and the four parts of the job (Sauti, Ngao, Hesabu, Mashinani).
 */
export function HomeIdea() {
  const t = useTranslations("home.idea");
  const b = useTranslations("common.brand");
  return (
    <section aria-labelledby="idea-title" className="bg-white">
      <div className="shell grid gap-12 py-[var(--section)] lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="t-eyebrow">{t("eyebrow")}</p>
          <h2 id="idea-title" className="t-h2 mt-3">
            {t("title")}
          </h2>
          <p className="t-lead mt-5 max-w-[58ch]">{t("body1")}</p>
          <p className="text-muted mt-4 max-w-[58ch]">{t("body2")}</p>

          <h3 className="sr-only">{t("pillarsLabel")}</h3>
          <ul className="border-ink mt-10 grid border-t-2 sm:grid-cols-2">
            {PILLARS.map((k, i) => (
              <li
                key={k}
                className={
                  "border-rule border-b py-5 sm:px-5 " +
                  (i % 2 === 0 ? "sm:border-r sm:pl-0" : "sm:pr-0")
                }
              >
                <p lang="sw" className="font-display text-green-deep text-3xl capitalize">
                  {k}
                </p>
                <p className="mt-1.5">{t(k)}</p>
              </li>
            ))}
          </ul>
        </div>

        <figure className="flex flex-col items-center gap-8 sm:flex-row sm:items-center lg:col-span-5 lg:flex-col">
          <ShieldEmblem
            title={b("emblemTitle")}
            className="h-[19rem] w-auto shrink-0 sm:h-[24rem]"
          />
          <figcaption className="w-full max-w-sm">
            <p className="t-eyebrow">{t("partsLabel")}</p>
            <ul className="mt-3 space-y-2.5 text-sm">
              {PARTS.map((k) => (
                <li key={k} className="border-bead border-l-2 pl-3">
                  {t(k)}
                </li>
              ))}
            </ul>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
