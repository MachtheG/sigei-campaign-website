import { useTranslations } from "next-intl";
import { BeadBand } from "@/components/brand/BeadBand";

/** The five proposed programmes, with their Kiswahili names (the same in both languages). */
const PROGRAMMES = [
  { id: "hesabu", name: "Hesabu ya Bomet" },
  { id: "barazas", name: "Sauti Mashinani Barazas" },
  { id: "ripoti", name: "Ripoti ya Ngao" },
  { id: "seneta", name: "Seneta wa Siku" },
  { id: "shanga", name: "Shanga za Ngao" },
] as const;

/**
 * "Five programmes that show the shield at work", all marked Draft: each still
 * needs the Senator's approval and the campaign's checks (budget, Election
 * Offences Act, Data Protection Act 2019) before it is offered to voters.
 */
export function Programmes() {
  const t = useTranslations("kazi.programmes");
  const d = useTranslations("common.draft");
  return (
    <section id="programmes" aria-labelledby="st-programmes" className="scroll-mt-20 bg-white">
      <div className="shell py-[var(--section)]">
        <p className="t-eyebrow">{t("eyebrow")}</p>
        <h2 id="st-programmes" className="t-h2 mt-3 max-w-[22ch]">
          {t("title")}
        </h2>
        <p className="t-lead text-muted mt-4 max-w-[60ch]">{t("lead")}</p>
        <p className="bg-yellow text-ink mt-6 max-w-4xl px-5 py-4 font-semibold">
          {t("draftBanner")}
        </p>
        <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {PROGRAMMES.map((p, i) => (
            <li key={p.id} id={`programme-${p.id}`} className="border-ink border-t-2 pt-5">
              <div className="flex items-center justify-between gap-3">
                <span className="rally bg-yellow text-ink px-2 py-0.5 text-2xl" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-bead text-xs font-bold tracking-[0.12em] uppercase">
                  {d("badge")}
                </span>
              </div>
              <h3 lang="sw" className="t-h3 mt-4">
                {p.name}
              </h3>
              <p className="mt-2">{t(p.id)}</p>
            </li>
          ))}
        </ol>
      </div>
      <BeadBand />
    </section>
  );
}
