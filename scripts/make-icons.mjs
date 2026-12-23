/**
 * Renders the favicons and app icons from the simplified Ngao mark (shield, ridge
 * and one zigzag): white line art with a yellow zigzag on Ngao green.
 * Run: node scripts/make-icons.mjs
 */
import { writeFileSync } from "node:fs";
import sharp from "sharp";

const GREEN_DEEP = "#0b4f2e";
const YELLOW = "#ffc20e";
const WHITE = "#ffffff";
const SHIELD = "M60 6C98 46 104 168 60 234C16 168 22 46 60 6Z";

/** The mark centred in a square of `size`, filling `fill` of its height. Heavier lines for tiny sizes. */
const svg = (size, { fill = 0.84, heavy = false, round = 0 } = {}) => {
  const s = (size * fill) / 240;
  const tx = size / 2 - 60 * s;
  const ty = size / 2 - 120 * s;
  const w = heavy ? { o: 17, r: 13, z: 14 } : { o: 12, r: 9, z: 10 };
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" rx="${round * size}" fill="${GREEN_DEEP}"/>
  <g transform="translate(${tx} ${ty}) scale(${s})" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M60 18V86M60 130V222" stroke="${WHITE}" stroke-width="${w.r}"/>
    <polyline points="28,120 39,98 50,120 60,98 70,120 81,98 92,120" stroke="${YELLOW}" stroke-width="${w.z}"/>
    <path d="${SHIELD}" stroke="${WHITE}" stroke-width="${w.o}"/>
  </g>
</svg>`;
};

const png = (size, opts) =>
  sharp(Buffer.from(svg(size, opts)))
    .ensureAlpha()
    .png()
    .toBuffer();

// favicon.ico: 16, 32 and 48 px PNGs (RGBA) in one ICO.
const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map((n) => png(n, { fill: 0.94, heavy: n < 48 })));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((n, i) => {
  const e = 6 + i * 16;
  header.writeUInt8(n, e);
  header.writeUInt8(n, e + 1);
  header.writeUInt16LE(1, e + 4);
  header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(images[i].length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += images[i].length;
});
writeFileSync("app/favicon.ico", Buffer.concat([header, ...images]));

// Vector favicon for modern browsers, and the app icons (maskable-safe: the mark stays inside the central safe circle).
writeFileSync("app/icon.svg", svg(64, { fill: 0.9 }));
writeFileSync("app/apple-icon.png", await png(180, { fill: 0.76 }));
writeFileSync("public/icon-192.png", await png(192, { fill: 0.76 }));
writeFileSync("public/icon-512.png", await png(512, { fill: 0.76 }));
console.log("✓ icons written");
