import { cn } from "@/lib/utils";
import { SourceBadge } from "./SourceBadge";

export type TimelineStep = {
  id: string;
  title: string;
  period: string;
  body?: string;
  sourceIds?: readonly string[];
  /** The station still to come: a yellow dot with an iron edge. */
  future?: boolean;
};

type Props = { steps: TimelineStep[]; className?: string; tone?: "dark" | "light" };

/**
 * The career as a railway line: two green rails (down on phones, across from lg)
 * through numbered stations. Stations reached have a green ring; the next one is
 * yellow. The track draws in once (still under reduced motion and Lite).
 * Every station reached should carry a source.
 */
export function Timeline({ steps, className, tone = "light" }: Props) {
  const dark = tone === "dark";
  return (
    <div className={cn("relative", className)}>
      <span
        aria-hidden
        className={cn(
          "track-draw absolute top-3 bottom-0 left-[7px] w-[10px] border-x-[3px]",
          "lg:top-[7px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-[10px] lg:w-auto lg:border-x-0 lg:border-y-[3px]",
          dark ? "border-white/70" : "border-green",
        )}
      />
      <ol className="relative grid gap-8 lg:auto-cols-fr lg:grid-flow-col lg:gap-4">
        {steps.map((s, i) => (
          <li key={s.id} className="relative pl-12 lg:pt-12 lg:pl-0">
            <span
              aria-hidden
              className={cn(
                "absolute top-0 left-0 size-6 rounded-full border-[3px]",
                s.future
                  ? "border-iron bg-yellow"
                  : dark
                    ? "bg-iron border-white"
                    : "border-green bg-white",
              )}
            />
            <span className="t-eyebrow" aria-hidden>
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3
              className={cn(
                "font-display mt-2 text-xl leading-tight font-semibold lg:text-2xl",
                dark ? "text-white" : "text-green-deep",
              )}
            >
              {s.title}
            </h3>
            <p className="mt-1 font-semibold tabular-nums">
              {s.future ? <span className="bg-yellow text-iron px-1.5">{s.period}</span> : s.period}
            </p>
            {s.body && (
              <p className={cn("mt-1.5 text-sm", dark ? "text-white/85" : "text-muted")}>
                {s.body}
              </p>
            )}
            {s.sourceIds && s.sourceIds.length > 0 && (
              <SourceBadge ids={s.sourceIds} tone={dark ? "light" : "default"} className="-ml-3" />
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
