/**
 * Colour lock (docs/COLOR-LOCK.md). Fails when app/, components/ or lib/ use:
 *  - a hex colour outside the Reli palette, or
 *  - a colour class from Tailwind's default palette or from the retired tokens.
 * Tailwind 4 drops unknown classes silently, so this is the guard.
 */
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const PALETTE = [
  "#ffffff",
  "#fff9e0",
  "#ffc20e",
  "#e0a800",
  "#0b7a3b",
  "#0b4f2e",
  "#22272a",
  "#8c5a3c",
  "#5b625e",
  "#ece6d6",
];
const DEFAULTS =
  "black|(?:slate|gray|zinc|neutral|stone|red|orange|amber|lime|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)(?:-\\d{2,3})?|(?:yellow|green)-\\d{2,3}";
const RETIRED =
  "ink|ink-deep|paper|forest|forest-2|ember|ember-text|ember-bright|uda|brand|brand-2|on-brand|link|accent|on-accent|surface|line|fg|bg|clay|deep";
const CLASS = new RegExp(
  `(?<![\\w-])(?:bg|text|border(?:-[trblxyse])?|outline|ring|fill|stroke|decoration|divide|caret|placeholder|from|to|via|accent|shadow)-(?:${DEFAULTS}|${RETIRED})(?![\\w-])`,
  "g",
);
const HEX = /#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g;

const files: string[] = [];
const walk = (d: string) => {
  for (const e of readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(tsx?|css)$/.test(e.name)) files.push(p);
  }
};
["app", "components", "lib"].forEach(walk);

const problems: string[] = [];
for (const f of files) {
  readFileSync(f, "utf8")
    .split("\n")
    .forEach((line, i) => {
      for (const m of line.match(CLASS) ?? []) problems.push(`${f}:${i + 1}  class ${m}`);
      if (f.endsWith(".css") || /className|style|fill|stroke|color|background|#/.test(line)) {
        for (const m of line.match(HEX) ?? []) {
          if (/&#|\[\[|href="#|"#[a-z]/.test(line) && !/^#[0-9a-f]+$/i.test(m)) continue;
          if (!PALETTE.includes(m.toLowerCase())) problems.push(`${f}:${i + 1}  hex ${m}`);
        }
      }
    });
}

if (problems.length) {
  console.error(`✗ ${problems.length} colour(s) outside the Reli palette:\n` + problems.join("\n"));
  process.exit(1);
}
console.log(`✓ check:colors: ${files.length} files, ${PALETTE.length} locked colours`);
