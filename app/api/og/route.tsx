import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";
import { stats, statValue } from "@/data/record/stats";
import { sources } from "@/data/sources";
import { pick } from "@/data/types";
import { formatNumber } from "@/lib/format";

export const runtime = "nodejs";

// Ngao palette (docs/COLOR-LOCK.md): a flat Ngao-green card, white type, yellow figures.
const YELLOW = "#ffc20e";
const GREEN = "#0b7a3b";
const GREEN_DEEP = "#0b4f2e";
const BEAD = "#b23a2e";
const WHITE = "#ffffff";

/** The shield emblem in white line art (as components/brand/ShieldEmblem). */
const Shield = () => (
  <svg width="190" height="380" viewBox="0 0 120 240" fill="none">
    <path d="M60 10V92M60 124V230" stroke={WHITE} strokeWidth="2.5" />
    <path d="M60 40L64 54L78 58L64 62L60 76L56 62L42 58L56 54Z" stroke={YELLOW} strokeWidth="2.5" />
    <path d="M31 94H89M31 122H89" stroke={BEAD} strokeWidth="2.5" />
    <path
      d="M32 108L36 98L40 108L44 98L48 108L52 98L56 108L60 98L64 108L68 98L72 108L76 98L80 108L84 98L88 108"
      stroke={YELLOW}
      strokeWidth="2.5"
    />
    <path
      d="M32 118L36 108L40 118L44 108L48 118L52 108L56 118L60 108L64 118L68 108L72 118L76 108L80 118L84 108L88 118"
      stroke={WHITE}
      strokeWidth="2.5"
    />
    <path d="M60 6C98 46 104 168 60 234C16 168 22 46 60 6Z" stroke={WHITE} strokeWidth="4" />
  </svg>
);

/** The beadwork band: yellow and green triangles between bead-red edges. */
const Beads = () => (
  <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
    <div style={{ display: "flex", height: 5, background: BEAD }} />
    <div style={{ display: "flex", height: 22, background: YELLOW }}>
      <svg width="1200" height="22" viewBox="0 0 1200 22">
        <path
          d={Array.from(
            { length: 50 },
            (_, i) => `M${i * 24} 22L${i * 24 + 12} 0L${i * 24 + 24} 22Z`,
          ).join("")}
          fill={GREEN}
        />
      </svg>
    </div>
    <div style={{ display: "flex", height: 5, background: BEAD }} />
  </div>
);

/**
 * 1200×630 share cards (Ngao: flat green, the white shield, a beadwork band; no gradient).
 * - /api/og?page=<title>&locale=en|sw : one per page (set by `og()` in lib/seo).
 * - /api/og?stat=<id>&locale=en|sw    : one per figure, with its source.
 */
export function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  const sw = q.get("locale") === "sw";
  const name = sw ? "Seneta Wakili Hillary Sigei" : "Sen. Wakili Hillary Sigei";
  const promise = "Sauti Yetu. Ngao Yetu.";
  const page = q.get("page");
  const stat = page ? null : (stats.find((s) => s.id === q.get("stat")) ?? stats[0]);

  const top = (
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30 }}>
      <span style={{ color: WHITE, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" }}>
        {name}
      </span>
      <span style={{ color: GREEN_DEEP, background: YELLOW, padding: "4px 14px", fontWeight: 700 }}>
        10.08.2027
      </span>
    </div>
  );

  let middle: React.ReactNode;
  let foot: string;
  if (stat) {
    const src = sources[stat.sourceIds[0]];
    const big =
      formatNumber(statValue(stat), sw ? "sw" : "en", stat.decimals ?? 0) + (stat.suffix ?? "");
    middle = (
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 168, lineHeight: 1, color: YELLOW }}>{big}</div>
        <div
          style={{ display: "flex", fontSize: 44, marginTop: 20, lineHeight: 1.2, maxWidth: 860 }}
        >
          {pick(stat.label, sw ? "sw" : "en")}
        </div>
      </div>
    );
    foot = src ? `${sw ? "Chanzo" : "Source"}: ${src.outlet}` : "";
  } else {
    middle = (
      <div style={{ display: "flex", fontSize: 96, lineHeight: 1, maxWidth: 860, color: WHITE }}>
        {(page ?? "").slice(0, 80)}
      </div>
    );
    foot = sw ? "Seneta wa Kaunti ya Bomet" : "Senator for Bomet County";
  }

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: GREEN_DEEP,
        color: WHITE,
      }}
    >
      <div style={{ display: "flex", flex: 1, padding: "56px 64px 40px", position: "relative" }}>
        <div style={{ display: "flex", position: "absolute", right: 80, top: 128 }}>
          <Shield />
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          {top}
          {middle}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 26,
              fontWeight: 600,
            }}
          >
            <span>{foot}</span>
            <span style={{ color: YELLOW, marginRight: 260 }}>{promise}</span>
          </div>
        </div>
      </div>
      <Beads />
    </div>,
    { width: 1200, height: 630, headers: { "Cache-Control": "public, max-age=86400" } },
  );
}
