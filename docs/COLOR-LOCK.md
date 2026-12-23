# Colour lock

## Current: the Ngao palette (branch `rebrand/ngao`, December 2026)

Source: the campaign's brand identity, theme "Ngao" (shield, beads, party). Tokens live in
`app/globals.css`; `npm run check:colors` fails on any colour outside this list.

| Token                     | Hex     | Use                                       |
| ------------------------- | ------- | ----------------------------------------- |
| `green-deep` (Ngao Green) | #0B4F2E | headings, dark bands, the footer          |
| `green` (UDA Green)       | #0B7A3B | links, icons, the ridge                   |
| `yellow` (UDA Yellow)     | #FFC20E | the highlighter bar, buttons, highlights  |
| `bead` (Bead Red)         | #B23A2E | labels and thin edges only, never a fill  |
| `ink`                     | #141A16 | body text; the only text colour on yellow |
| `white`                   | #FFFFFF | background                                |
| `yellow-deep`             | #E0A800 | pressed buttons                           |
| `soft` (mist)             | #F4F6F1 | cards and quiet sections                  |
| `muted`                   | #4F5B53 | secondary text                            |
| `rule`                    | #E3E8E1 | hairlines                                 |

Contrast (WCAG): ink on white 17.7, ink on yellow 10.9, Ngao green on white 9.7,
white on Ngao green 9.7, yellow on Ngao green 6.0, bead red on white 5.9, UDA green on
white 5.4, muted on white 7.1. Bead red (3.7) and UDA green (3.4) fail on yellow, so a
guard in `globals.css` turns any green, muted or bead text on yellow into ink.

Type: DM Serif Display 400 (headings, his name, the slogan; italic for the highlighted
phrase), Manrope (text, numbers, forms), Montserrat 800–900 uppercase (`.rally`: hashtags,
stats, calls to action). The signature is `.hl`, a yellow highlighter bar behind the key
phrase ("Ngao Yetu.").

The official UDA logo is used as supplied, on white only (the header), with clear space at
least the height of its "UDA" letters. Never on the yellow or green bands, recoloured or cropped.

## Previous: the Reli palette (branch `rebrand/reli`, December 2026)

The site uses only these ten colours. `app/globals.css` clears Tailwind's default palette (`--color-*: initial`), and `npm run check:colors` fails on any other hex or colour class in `app/`, `components/` or `lib/`.

| Class         | Hex       | Role                                                                                                 |
| ------------- | --------- | ---------------------------------------------------------------------------------------------------- |
| `white`       | `#FFFFFF` | Page ground                                                                                          |
| `soft`        | `#FFF9E0` | Cards, placeholders                                                                                  |
| `yellow`      | `#FFC20E` | Hero block, primary buttons, promise, stats and countdown bands, next station, focus halo, selection |
| `yellow-deep` | `#E0A800` | Pressed yellow                                                                                       |
| `green`       | `#0B7A3B` | Rails, completed stations, links                                                                     |
| `green-deep`  | `#0B4F2E` | Headings, figures                                                                                    |
| `iron`        | `#22272A` | Body text; the iron CTA band and the footer                                                          |
| `brick`       | `#8C5A3C` | Kickers, form errors                                                                                 |
| `muted`       | `#5B625E` | Secondary text                                                                                       |
| `rule`        | `#ECE6D6` | Hairlines                                                                                            |

Rules: flat colour only (no gradients, glow or shadows). Never yellow text on white. On yellow, text is iron or green-deep; a stylesheet guard darkens green, muted and brick text inside `.on-yellow`. One iron band per page; when a page ends on it, white space separates it from the footer. Photos are never tinted.

Contrast (WCAG 2.2, normal text needs 4.5:1):

| Pair                 | Ratio  |                             |
| -------------------- | ------ | --------------------------- |
| iron on white        | 15.1:1 | pass                        |
| iron on soft         | 14.3:1 | pass                        |
| iron on yellow       | 9.3:1  | pass                        |
| green-deep on white  | 9.7:1  | pass                        |
| green-deep on yellow | 6.0:1  | pass                        |
| green on white       | 5.4:1  | pass                        |
| green on soft        | 5.1:1  | pass                        |
| brick on white       | 5.8:1  | pass                        |
| brick on soft        | 5.5:1  | pass                        |
| muted on white       | 6.3:1  | pass                        |
| muted on soft        | 5.9:1  | pass                        |
| white on iron        | 15.1:1 | pass                        |
| yellow on iron       | 9.3:1  | pass                        |
| green on yellow      | 3.4:1  | **fail: not used for text** |
| muted on yellow      | 3.9:1  | **fail: not used for text** |
| brick on yellow      | 3.6:1  | **fail: not used for text** |
| yellow on white      | 1.6:1  | **fail: not used for text** |

Chart series (`lib/pillars.ts`) use palette colours only, ordered so stacked neighbours differ in lightness, with white separators and a labelled legend.

The sections below are the history before the Reli look.

The current tokens, recorded before the redesign changes anything. The refined palette is proposed at Checkpoint 2 and recorded here once approved.

## 1. Live today (`app/globals.css`, commit 4cf358b)

"White base, gold/yellow accents, green tertiary" (client request). Light only; dark mode removed.

| Token         | Hex       | Role                                                     |
| ------------- | --------- | -------------------------------------------------------- |
| `--bg`        | `#ffffff` | Page ground                                              |
| `--surface`   | `#fbf6e6` | Cards, credit panel                                      |
| `--fg`        | `#14181a` | Body text                                                |
| `--muted`     | `#4b555b` | Secondary text                                           |
| `--line`      | `#e9e3cf` | Rules, borders                                           |
| `--brand`     | `#0b6b3a` | Tea green: headings, primary buttons, numbers            |
| `--brand-2`   | `#0f8247` | Hover green                                              |
| `--on-brand`  | `#ffffff` | Text on green                                            |
| `--link`      | `#0b6b3a` | Links                                                    |
| `--accent`    | `#f5b800` | UDA-yellow stand-in: focus ring, Draft badges, selection |
| `--on-accent` | `#14181a` | Text on yellow                                           |
| `--deep`      | `#0b6b3a` | (alias of brand)                                         |
| `--clay`      | `#f5b800` | (alias of accent)                                        |
| `--sky`       | `#fff3c4` | Pale yellow chip ground                                  |

Placeholder gradients: `.ph-green` `#11553f → #0b3d2e → #07281e`; a green, a yellow (`#ffd54a → #f5b800 → #c28f00`) and a bronze (`#b9791a → #8a5a12 → #523308`) variant. OG card ground: `#0b3d2e`.

**Leftover:** `app/[locale]/layout.tsx` still sets a dark `theme-color` of `#0a1511`. It comes from the earlier palette (below) and no longer matches any surface.

## 2. Previous palette (commit 184088a), where `#0a1511` comes from

| Token                         | Light                             | Dark                      |
| ----------------------------- | --------------------------------- | ------------------------- |
| `--bg`                        | `#faf7f0`                         | **`#0a1511`**             |
| `--surface`                   | `#f3ebdd`                         | `#12211b`                 |
| `--fg`                        | `#111a16`                         | `#f3f1ea`                 |
| `--muted`                     | `#44514b`                         | `#b6c2bb`                 |
| `--line`                      | `#d9d3c2`                         | `#25382f`                 |
| `--brand`                     | `#0b3d2e`                         | —                         |
| `--brand-2`                   | `#11553f`                         | —                         |
| `--accent`                    | `#ffc20e`                         | —                         |
| `--deep` / `--clay` / `--sky` | `#16233f` / `#a63a28` / `#dfe8f5` | `#0f1a30` / — / `#16233f` |

## 3. Fonts today

Display **Bricolage Grotesque** (`--font-bricolage`), body **Inter** (`--font-inter`), both via `next/font/google`.

## 4. Constraints for the Phase 2 proposal

- Keep the **deep-green identity**: the `#0a1511 / #0b3d2e / #0b6b3a` family.
- **Second ink** for the duotone: warm (tea-dusk amber or clay) and distinct from UDA yellow.
- **UDA yellow** stays a small accent only. The official hex is still to be supplied: `#f5b800` / `#ffc20e` are stand-ins.
- Body text ≥ 4.5:1 and large text ≥ 3:1 on every ground (WCAG 2.2 AA), checked in both duotone inks.
- Portraits of the senator stay full colour; only landscape and atmosphere images get the duotone.

## 5. Phase 2 proposal (awaiting approval at Checkpoint 2)

Canvas: https://claude.ai/artifact/RM3EFBbq36HyFsoT6FFP7t

| Token      | Hex       | Role                                                                                              |
| ---------- | --------- | ------------------------------------------------------------------------------------------------- |
| ink        | `#0b1a14` | Deep green-black: dark grounds, body text on paper (the `#0a1511` family)                         |
| ink-deep   | `#07110d` | Top strip, footer                                                                                 |
| forest     | `#123d2c` | Promise band, primary buttons, figures                                                            |
| paper      | `#f3efe6` | Page ground (warm off-white)                                                                      |
| ember      | `#c47a3d` | Second duotone ink (tea-dusk amber); eyebrows on dark. Alternatives `#b5653a`, `#d29a52` (Tweaks) |
| ember-text | `#8a4f22` | Ember for small text on paper (passes 4.5:1)                                                      |
| UDA yellow | `#f5b800` | Donate and Draft badges only (official hex still to come)                                         |

Duotone: grayscale image, multiplied over ember, then lightened with ink, so shadows go to ink and highlights to ember. The portrait stays full colour.
Type: **Fraunces** (editorial display, split headlines) + **Public Sans** (body), both through `next/font`.
