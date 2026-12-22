import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";
import { stats, statValue } from "@/data/record/stats";
import { sources } from "@/data/sources";
import { pick } from "@/data/types";
import { formatNumber } from "@/lib/format";

export const runtime = "nodejs";

// Reli palette (docs/COLOR-LOCK.md): a flat yellow card, iron type, green-deep figures.
const YELLOW = "#ffc20e";
const IRON = "#22272a";
const GREEN_DEEP = "#0b4f2e";
const WHITE = "#ffffff";

/**
 * 1200×630 share cards (Reli: flat yellow, iron type, a row of iron sleepers; no gradient).
 * - /api/og?page=<title>&locale=en|sw : one per page (set by `og()` in lib/seo).
 * - /api/og?stat=<id>&locale=en|sw    : one per figure, with its source.
 */
export function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  const sw = q.get("locale") === "sw";
  const name = sw ? "Seneta Wakili Hillary Sigei" : "Sen. Wakili Hillary Sigei";
  const promise = "Sauti ya Bomet. Kazi Iendelee.";
  const page = q.get("page");
  const stat = page ? null : (stats.find((s) => s.id === q.get("stat")) ?? stats[0]);

  const top = (
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30 }}>
      <span style={{ color: IRON, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" }}>
        {name}
      </span>
      <span style={{ color: WHITE, background: IRON, padding: "4px 14px", fontWeight: 700 }}>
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
        <div style={{ display: "flex", fontSize: 168, lineHeight: 1, color: GREEN_DEEP }}>
          {big}
        </div>
        <div
          style={{ display: "flex", fontSize: 44, marginTop: 20, lineHeight: 1.2, maxWidth: 1000 }}
        >
          {pick(stat.label, sw ? "sw" : "en")}
        </div>
      </div>
    );
    foot = src ? `${sw ? "Chanzo" : "Source"}: ${src.outlet}` : "";
  } else {
    middle = (
      <div
        style={{ display: "flex", fontSize: 104, lineHeight: 1, maxWidth: 1050, color: GREEN_DEEP }}
      >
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
        justifyContent: "space-between",
        background: YELLOW,
        color: IRON,
        padding: 64,
      }}
    >
      {top}
      {middle}
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ display: "flex", gap: 16 }}>
          {Array.from({ length: 22 }, (_, i) => (
            <div key={i} style={{ width: 34, height: 8, background: IRON }} />
          ))}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 26,
            fontWeight: 600,
          }}
        >
          <span>{foot}</span>
          <span>{promise}</span>
        </div>
      </div>
    </div>,
    { width: 1200, height: 630, headers: { "Cache-Control": "public, max-age=86400" } },
  );
}
