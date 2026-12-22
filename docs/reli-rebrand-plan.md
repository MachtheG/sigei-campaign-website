# Reli look for the Sigei site: plan

Branch `rebrand/reli`. This re-skins the site for **Sen. Wakili Hillary Kiprotich Sigei, Senator for Bomet County**, in the "Reli" (railway) visual language: palette, type, rails and stations, sleepers, yellow bands. It is a re-skin, not a rebuild. Every route, redirect, data file, EN/SW message and feature stays.

## What carries over, and what doesn't

**Carries over (the look):** the Reli palette and type, yellow-heavy surfaces, kicker bars, sleeper dividers, corner ticks, caption bars, square corners, the railway line with station dots, and the house rules (flat colour, no gradients, no glow, real photos only).

**Doesn't carry over (another candidate's identity):** the Reli brief was written for a different candidate. None of its words, figures or marks come here: not "Mara ya Tatu", "Tuko Kwa Reli", the third-term framing, the Reli emblem, the hashtags, or the "Kura yako ndiyo tiketi" line. The emblem is that campaign's mark, so this site doesn't use it.

**His own words stay:**
- Promise line: **"Sauti ya Bomet. _Kazi Iendelee._"** / "Bomet's voice. The work continues." (italic second line, as in Reli).
- Hero: "Seneta Wakili / _Hillary Sigei._" with the existing tagline.
- The countdown's own "Next stop: Term 2" already speaks the railway's language.

## Tokens

The old ink, forest, paper, ember and uda tokens and their role aliases are removed. Tailwind 4's default palette is cleared (`--color-*: initial`), so only these colours exist:

| Token | Hex | Role |
|---|---|---|
| `white` | `#FFFFFF` | Page ground |
| `soft` | `#FFF9E0` | Cards, quotes, placeholders |
| `yellow` | `#FFC20E` | Hero block, primary buttons, bands, the next station, focus, selection |
| `yellow-deep` | `#E0A800` | Pressed yellow |
| `green` | `#0B7A3B` | Rails, icons, completed stations, links |
| `green-deep` | `#0B4F2E` | Headings, figures |
| `iron` | `#22272A` | Body text; the one dark band (election CTA) and the footer |
| `brick` | `#8C5A3C` | Kickers |
| `muted` | `#5B625E` | Secondary text |
| `rule` | `#ECE6D6` | Hairlines |

Type: **Bodoni Moda** 600 (italic 500 for second lines) for display; **DM Sans** 400/500/600 for text. Kickers: 12px/600, uppercase, 0.16em, brick (iron on yellow, yellow on iron).

Contrast: never yellow text on white. Text on yellow is iron or green-deep. Every text pair is at least 4.5:1.

## Changes by area

1. **Foundation:** `app/globals.css` (tokens, base, components: `.kicker`, `.kicker-bar`, `.on-yellow`, `.band-iron`, `.caption-bar`), fonts in `app/[locale]/layout.tsx`, `themeColor`, manifest, OG image route, `docs/COLOR-LOCK.md`.
2. **Brand pieces** (`components/shared/`): `CornerTicks`, `SleeperDivider`, `KickerBar`, plus a text lockup ("HILLARY SIGEI / SENATOR · BOMET COUNTY") for the header, menu and footer.
3. **Photos:** `Duotone` becomes `Landscape`: full-colour photos, no tint, no scrim. Text never sits on a photo. Sections that put text over a photo (home hero, career timeline, closing, inner-page heroes) get text on a flat ground and the photo framed beside it, with corner ticks and a caption bar. The hero portrait loses its soft-edge mask and sits in an iron frame with corner ticks. Photos are never edited.
4. **Layout:** a yellow countdown top strip; a white header with the yellow active-tab underline and a yellow Donate button (the site's only blurred surface); a white full-screen menu; an iron footer under a row of yellow sleepers.
5. **Home:** hero with a yellow block; the promise as a full-width yellow band; stats on a yellow band; the career timeline as a railway line with station dots (green outline for past stations, yellow for 10.08.2027); the countdown in yellow; the election CTA as the one iron band.
6. **Inner pages:** the shared page hero and every component moved to the new tokens. Square corners, no shadows, sleeper dividers between list items where they help.
7. **Docs:** `docs/COLOR-LOCK.md` rewritten, a summary with screenshots in `docs/reli-rebrand-summary.md`.

## Left alone

Data files, sources, messages (apart from the lockup and kicker labels), routes, redirects, forms, the countdown logic, the record filters and the Lite mode logic.

## Checks

`npm run lint`, `typecheck`, `test`, `build`, `check:i18n`, `check:sources`, a contrast check, and a visual check at 360/375/768/1280/1440 px with no horizontal overflow. Then a code review. Nothing is pushed until you approve after testing locally.

## Commits

1. Plan, tokens, fonts, brand pieces.
2. Layout and home.
3. Inner pages.
4. Review fixes, summary and screenshots.
