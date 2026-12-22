import { Link } from "@/lib/i18n/navigation";
import { cn } from "@/lib/utils";

type Props = {
  n: string;
  title: string;
  body: string;
  cta: string;
  href: string;
  className?: string;
};

/** Numbered entry point (01 · Who, 02 · Record, 03 · What's next). The whole card is the link. */
export function EntryCard({ n, title, body, cta, href, className }: Props) {
  return (
    <Link
      href={href}
      className={cn(
        "press group border-rule border-t-yellow flex min-h-56 flex-col gap-3 border-2 border-t-[6px] bg-white p-6 sm:p-8",
        "hover:border-iron hover:border-t-yellow",
        className,
      )}
    >
      <span className="t-eyebrow">{n}</span>
      <span className="font-display text-green-deep text-3xl leading-tight font-semibold sm:text-[2.125rem]">
        {title}
      </span>
      <span className="text-muted">{body}</span>
      <span className="text-iron decoration-yellow mt-auto font-semibold underline decoration-2 underline-offset-4">
        {cta}{" "}
        <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">
          →
        </span>
      </span>
    </Link>
  );
}
