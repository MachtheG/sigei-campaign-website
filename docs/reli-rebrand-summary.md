# Reli look: summary

Branch `rebrand/reli`. The site of **Sen. Wakili Hillary Kiprotich Sigei, Senator for Bomet County** now uses the Reli visual language: a closed yellow, green and iron palette, Bodoni Moda with DM Sans, rails and stations, sleepers, and flat yellow bands. It's a re-skin. Every route, redirect, data file, source, form, filter and EN/SW message still works. No figures, facts or claims were added or changed. The plan is in [`reli-rebrand-plan.md`](reli-rebrand-plan.md).

## His words, not another campaign's

The Reli brief was written for a different candidate, so only its look was used. Nothing of that campaign's identity is on this site: no slogan, emblem, hashtags, third-term framing or figures. The words are his own:
- Promise band: **"Sauti ya Bomet. _Kazi Iendelee._"** / "Bomet's voice. The work continues."
- Hero: "Seneta Wakili / _Hillary Sigei._" with the existing tagline and the three sourced figures.
- The countdown's existing "Next stop: Term 2" fits the railway as written.

## What changed

- **Palette and type:** ten locked colours in `app/globals.css`. Tailwind's default palette is cleared, and a new `npm run check:colors` fails on any other colour. Bodoni Moda 600 (italic 500 on second lines) and DM Sans. See [`COLOR-LOCK.md`](COLOR-LOCK.md).
- **Brand marks:** a text lockup ("HILLARY SIGEI / SENATOR · BOMET COUNTY"), yellow kicker bars, sleeper dividers, corner ticks, caption bars and figure underlines. Square corners and flat 2px-bordered buttons. No gradients, shadows or glow.
- **Photos:** shown in full colour, exactly as taken. The tint, gradient scrims and the portrait's soft-edge mask are gone. Text no longer sits on photos; each landscape is framed beside the text with its real caption and credit.
- **Layout:** a yellow countdown strip; a white header with a yellow active-tab underline and a yellow Donate button (the only blurred surface); a white menu; an iron footer under a row of yellow sleepers.
- **Home:** the hero with a yellow block and the framed official portrait; the promise as a full-width yellow band; the stats on a yellow band; the career as a railway line (green stations reached, yellow for 10.08.2027); the countdown in yellow; the CTA as the page's one iron band.
- **Inner pages:**
  - Pages with a landscape get a yellow block holding the framed photo; the others get a yellow rule under the hero.
  - The record timeline and bill tracker are station lines.
  - "Why him" and the share panel moved off dark green grounds.
- **Icons:** a new iron Bodoni "S" over a sleeper, on yellow (favicon, 192 and 512). The OG share card is flat yellow with iron type.

## Review fixes

The code review found four issues, all fixed:
1. Form errors used red classes that the closed palette had removed, so they showed in plain text. They now use brick, invalid fields get a brick border, and the verified-source dot is green. The colour audit also missed classes like `red-700`; it now catches them.
2. The record detail page's back link was yellow on white. It's now green with a yellow underline.
3. Some chart colours were too close to tell apart. They're now chosen so stacked neighbours differ in lightness, and light swatches are outlined.
4. The Kiswahili header overflowed on 320px phones. It now fits from 320px up in both languages.

## Checks

- `npm run lint`, `typecheck`, `test` (19/19), `check:i18n` (13 files, EN ⇄ SW in sync), `check:sources` and `check:colors` all pass.
- `npm run build` passes.
- No horizontal overflow on any page at 375 or 1280px, and the header fits at 320, 360 and 375px.
- Contrast: every text pair in use is at least 4.5:1 (table in `COLOR-LOCK.md`). Green, muted and brick text fail on yellow, so a stylesheet guard darkens them on yellow grounds. Yellow text is used only on iron.

## Screenshots

| | Mobile (375) | Desktop (1280) |
|---|---|---|
| Hero | ![Hero, mobile](screenshots/reli/hero-mobile.png) | ![Hero, desktop](screenshots/reli/hero-desktop.png) |
| Railway line | ![Railway, mobile](screenshots/reli/railway-mobile.png) | ![Railway, desktop](screenshots/reli/railway-desktop.png) |
| Stats band | ![Stats band, mobile](screenshots/reli/bands-mobile.png) | ![Stats band, desktop](screenshots/reli/bands-desktop.png) |
| Footer | ![Footer, mobile](screenshots/reli/footer-mobile.png) | ![Footer, desktop](screenshots/reli/footer-desktop.png) |

## Worth knowing

- **Already open before this work:** the existing `[[TO CONFIRM]]` items (campaign committee, donation channels, signature and others) are unchanged and still show. `knbs-census-2019` is still not fully verified. On /story, the Kaplong hills and the formal portrait each appear more than once; that comes from `data/about.ts`, not this change.
- **Toolchain:** `node_modules` had been installed on Linux. `npm install` was rerun to add the Windows binaries; `package-lock.json` is unchanged.
- The repo's `.claude/agents` fact-checker and design-critic were not run. A code review was run instead (above).
