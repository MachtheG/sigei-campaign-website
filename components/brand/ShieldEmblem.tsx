import { cn } from "@/lib/utils";

/** The long shield: a tall, pointed outline (viewBox 120 × 240). */
export const SHIELD_PATH = "M60 6C98 46 104 168 60 234C16 168 22 46 60 6Z";

/** A zigzag of beadwork across the band, from x0 to x1 between yTop and yBottom. */
const zigzag = (x0: number, x1: number, yTop: number, yBottom: number, step = 4) => {
  const pts: string[] = [];
  for (let x = x0, up = false; x <= x1 + 0.01; x += step, up = !up) {
    pts.push(`${x},${up ? yTop : yBottom}`);
  }
  return pts.join(" ");
};

/** A tea leaf growing from the ridge at height y, length l, to the right (dir 1) or left (-1). */
const leaf = (y: number, l: number, dir: 1 | -1) => {
  const x = (d: number) => 60 + dir * d;
  return `M60 ${y}Q${x(l * 0.15)} ${y - l * 0.85} ${x(l)} ${y - l * 0.7}Q${x(l * 0.75)} ${y - l * 0.05} 60 ${y}Z`;
};

const STAR = "M60 40L64 54L78 58L64 62L60 76L56 62L42 58L56 54Z";
const LEAVES = [
  [152, 22],
  [176, 18],
  [200, 13],
] as const;

/**
 * The Ngao emblem in transparent line art (no fill): the long shield, the centre
 * ridge (broken only where the people's band crosses it), the beadwork band in
 * UDA yellow and green with red edging, the guiding star, and tea leaves at the base.
 * `green` on white grounds, `white` on green. Decorative unless given a title.
 */
export function ShieldEmblem({
  tone = "green",
  title,
  weight = "regular",
  className,
}: {
  tone?: "green" | "white";
  weight?: "regular" | "fine";
  title?: string;
  className?: string;
}) {
  // "fine" halves the line weight for large sizes (a watermark shield keeps its hairlines).
  const k = weight === "fine" ? 0.5 : 1;
  const white = tone === "white";
  const line = white ? "var(--bg)" : "var(--green-deep)";
  const leafLine = white ? "var(--bg)" : "var(--green)";
  const beadGreen = white ? "var(--bg)" : "var(--green)";
  return (
    <svg
      viewBox="0 0 120 240"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      className={cn("block", className)}
    >
      {title && <title>{title}</title>}
      {/* Centre ridge: integrity, broken only by the band */}
      <path d="M60 10V92M60 124V230" stroke={line} strokeWidth={2.5 * k} />
      {/* Guiding star: vigilance */}
      <path d={STAR} stroke="var(--yellow)" strokeWidth={2.5 * k} />
      {/* The beadwork band: the people of Bomet */}
      <path d="M31 94H89M31 122H89" stroke="var(--bead)" strokeWidth={2.5 * k} />
      <polyline points={zigzag(32, 88, 98, 108)} stroke="var(--yellow)" strokeWidth={2.5 * k} />
      <polyline points={zigzag(32, 88, 108, 118)} stroke={beadGreen} strokeWidth={2.5 * k} />
      {/* Tea leaves held safe at the base */}
      {LEAVES.map(([y, l]) => (
        <g key={y} stroke={leafLine} strokeWidth={2.25 * k}>
          <path d={leaf(y, l, 1)} />
          <path d={leaf(y, l, -1)} />
        </g>
      ))}
      {/* The long shield */}
      <path d={SHIELD_PATH} stroke={line} strokeWidth={4 * k} />
    </svg>
  );
}
