# Adding the official PriFab logo

Since V3.2 every logo on the site is drawn by one component,
`src/components/brand/BrandLogo.tsx`. That component reads one config file,
`src/config/brand.ts`. To change the logo, add the files and edit that one
config file. No page or layout file needs to change.

**Current status (December 2026):** the official logo supplied by PriFab
(`PF_IT_Logo.png`, 4000 × 4000 transparent PNG) is configured. See "Official
logo files" below. If `logo` in `brand.ts` is ever set back to `null`, the site
falls back to a plain text wordmark.

## Official logo files

The supplied file had a large empty margin (artwork 3593 × 994 inside a
4000 × 4000 square). Only the transparent margin was trimmed; the artwork was
not redrawn, recoloured or stretched.

| File | Size | Use |
|---|---|---|
| `assets/brand/prifab-logo-master-original.png` | 3593 × 994 | Trimmed master exactly as supplied (not served) |
| `assets/brand/prifab-logo-dark-master-original.png` | 3593 × 994 | Same, wordmark in white (not served) |
| `assets/brand/prifab-logo-master.png` | 3593 × 994 | Working master with the heavier "IT solutions" line, see below (not served) |
| `assets/brand/prifab-logo-dark-master.png` | 3593 × 994 | Working master with the wordmark in white (not served) |
| `public/brand/prifab-logo.svg` | vector | Header, admin sign-in (preferred) |
| `public/brand/prifab-logo-dark.svg` | vector | Footer (preferred) |
| `public/brand/prifab-logo.png`, `@2x` | 280 × 80, 559 × 160 | Header, admin sign-in (fallback) |
| `public/brand/prifab-logo-dark.png`, `@2x` | 280 × 80, 559 × 160 | Footer (dark ink). PF symbol unchanged, wordmark white for contrast |
| `public/brand/prifab-logo-square.png` | 512 × 512 | Structured data (`schemaLogo`). Full logo on white |
| `public/favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png` | 16–48 | Full logo, transparent |
| `public/apple-touch-icon.png`, `icon-192.png`, `icon-512.png` | 180, 192, 512 | Full logo on white (listed in `site.webmanifest`) |
| `public/og-image.jpg` | 1200 × 630 | Social share card, with the full logo |

**Always use the full logo** (PF symbol plus "PriFab IT solutions"), everywhere,
including favicons and social images. The owner asked (December 2026) that the
PF symbol is never used on its own, so no symbol-only files are kept.

### Heavier "IT solutions" line (December 2026)

In the supplied artwork the "IT solutions" line is a very light weight (strokes
about 26 px on the 994 px master, about 1 px in the header), so it was hard to
read on phones. In the working masters each of its letters was grown evenly
(same letter shapes, about 1.6 times the stroke weight), the letters were
re-spaced so the gaps between them stay as supplied, and the line was scaled to
its original width so it still ends flush under "PriFab". The PF symbol and
"PriFab" are untouched. The originals are kept as `*-original.png`.

`public/brand/prifab-logo.svg` and `prifab-logo-dark.svg` (viewBox 3641 × 1042,
which is the 3593 × 994 artwork plus a 24-unit clear-space margin on every side,
about 16 KB each) are traced from the working masters with
`scripts/brand/vectorize-logo.py`: every letter and the PF symbol are vector
paths, and the symbol's green gradient is sampled from the artwork. They match
the master to 99.7 % (pixel overlap at full size), are self-contained (no fonts
or linked images) and stay sharp at any size or screen density. The site uses
the SVG and keeps the PNGs as the fallback. If PriFab's designer later supplies
an original vector file, it can replace these.

## Where the logo appears

| Place | Background | Variant used | Displayed height |
|---|---|---|---|
| Header (all pages) | White | `light` | 42 px below 640 px wide, 46 px from 640 px (artwork 40 and 44 px, about 55–60 % of the 72 px header; the files include a clear-space margin) |
| Footer (all pages) | Dark ink | `dark`. If there is no `dark`, `light` is shown on a white plate | 44 px |
| Admin sign-in | White | `light` | 40 px |

The slot height is fixed, and the width follows the artwork's own proportions.
Very wide logos are capped at 200–240 px wide, so a logo can never push the
navigation over. The header stays 72 px tall whatever the logo is, so swapping
it does not move anything else on the page.

### Header spacing around the logo (December 2026)

The logo size above is correct and should not be changed to "fit" the header.
From 1280 px the header row (logo, seven nav items, two buttons) shares a
1200 px content width, so its spacing is set to fit that width:

- Nav items are 24 px apart from 1280 px (`xl:gap-6`) and 20 px below that.
- The header buttons use 16 px side padding from 1024 px (`!px-4` on
  "Hire developers", `lg:!px-4` on "Discuss your project").
- Result: the logo artwork ends about 39.5 px before the first nav item (more
  than the 24 px between items), and the right button sits on the same 40 px
  margin as the logo on the left.

If a nav item or a header button is added, re-check that the row still fits at
1280 px rather than shrinking the logo (logo responsive audit, December 2026).

## Files to ask for

1. **SVG (preferred).** A clean vector file with a transparent background and
   a tight `viewBox` (no large empty margin). Outline any text in the logo, or
   embed the font, so it renders the same on every device. The file must be
   self-contained: browsers do not load images or fonts that an SVG links to
   from outside itself when the SVG is shown as an image, so such parts would
   be blank.
2. **Transparent PNG fallback.** Two sizes:
   - 1x: about 80 px tall
   - 2x: about 160 px tall, for retina screens
   For example, a logo that is 3.6 times as wide as it is tall would be
   288 × 80 px and 576 × 160 px.
3. **A version for dark backgrounds**, if the normal logo uses dark ink, for
   example a white or reversed version. It is optional. Without it, the footer
   shows the normal logo on a small white plate.
4. **A square PNG of at least 112 × 112 px**, for search engines (structured
   data). The 2x PNG above also works if it is at least 112 px in both
   directions.

Do not use a screenshot, a JPEG with a white box, or a logo cut from another
image. Never stretch, crop or recolour the artwork to fit.

## Steps

1. Create `public/brand/` and copy the files into it, for example:

   ```
   public/brand/prifab-logo.svg
   public/brand/prifab-logo.png
   public/brand/prifab-logo@2x.png
   public/brand/prifab-logo-dark.svg        (optional)
   public/brand/prifab-logo-dark.png        (optional)
   public/brand/prifab-logo-dark@2x.png     (optional)
   ```

2. Open `src/config/brand.ts` and replace `logo: { light: null, dark: null }`. Use the artwork's real
   proportions for `width` and `height`. For an SVG, take them from its
   `viewBox`. For a PNG, use the 1x pixel size.

   ```ts
   logo: {
     light: {
       svg: '/brand/prifab-logo.svg',
       png: '/brand/prifab-logo.png',
       png2x: '/brand/prifab-logo@2x.png',
       width: 288,
       height: 80,
     },
     dark: {
       svg: '/brand/prifab-logo-dark.svg',
       png: '/brand/prifab-logo-dark.png',
       png2x: '/brand/prifab-logo-dark@2x.png',
       width: 288,
       height: 80,
     },
   },
   ```

   You can set only `svg`, or only `png` and `png2x`. When both are set,
   browsers use the SVG and fall back to the PNG.

3. Set `schemaLogo` in the same file to the full URL of the PNG, for example
   `'https://prifabit.com/brand/prifab-logo@2x.png'`.

4. Optional: replace `public/favicon.ico`, `public/favicon-16x16.png`,
   `public/favicon-32x32.png`, `public/apple-touch-icon.png`,
   `public/icon-512.png` and `public/og-image.jpg` with versions made from
   the official logo. These files are not generated by the site, so they have
   to be produced from the logo artwork.

5. Run `npm run build`, then `npm run preview`, and check the header, the
   footer, the mobile menu and `/admin/login`. `npm run visual-review` saves
   screenshots of the main pages at desktop, tablet and mobile widths.

## Going back to the previous PNG logo

The PNG logo that was on the site before V3.2 is still in `public/`
(`prifab-logo.png`, 237 × 66 px, and `prifab-logo@2x.png`, 474 × 132 px). To
show it again, change one line in `src/config/brand.ts`, from

```ts
logo: { light: null, dark: null },
```

to

```ts
logo: { light: PREVIOUS_PNG_LOGO, dark: null },
```

This was tested in V3.2: the PNG shows at 144 × 40 px in the header at
desktop width (115 × 32 px on mobile) with its proportions kept, the header
height does not change, and the footer shows it on a white plate.

It is not the default because it is not the high-resolution master the V3.2
brief asks for. If it is restored, the footer shows it on a white plate,
because there is no dark version.

## What not to do

- Do not add `<img src="/prifab-logo.png">` or similar directly in a page or
  component. Always use `<BrandLogo />`, so there is still only one place to
  change.
- Do not set a fixed width on the logo. The height is fixed and the width is
  calculated from the proportions in `brand.ts`.
- Do not generate or redraw a logo. Use the files supplied by PriFab.

## Readiness check (V3.2.3)

No logo was generated, redrawn or added to the repository. The site still shows the text wordmark. To confirm the slots are ready for the official files, a **temporary copy** of the V3.2.3 code was configured with:
- `light`: an SVG plus PNG 1x/2x, all made only from the existing `prifab-logo@2x.png` (the SVG simply embeds that PNG)
- `dark`: a PNG 1x/2x
- `schemaLogo`: a test URL

The copy was built and checked at 360, 390, 768, 1440 and 1920 px. **31/31 checks passed.** The copy was then deleted. Evidence: `logo-check.txt` and `logo-check/` in the V3.2.3 evidence folder.

The checks confirmed:
- **Header:** renders `<picture>` with the SVG source and the PNG 1x/2x fallback. The browser chose the SVG. The `width` and `height` attributes come from the configuration. The rendered logo keeps the artwork's proportions (237:66, within 2%) at every width. The header height is identical to the wordmark build.
- **Footer:** uses the dark variant, with no white plate, and keeps its proportions.
- **Admin sign-in:** shows the configured logo, with proportions kept.
- **Structured data:** the Organization logo in the structured data follows `BRAND.schemaLogo`.

The white-plate fallback (light logo only, no dark variant) and the PNG-only restore were checked in V3.2 (`FINAL_QA_REPORT.md`, "Logo restore check").

**What is still needed from PriFab:** the official files listed under "Files to ask for". The existing 237 × 66 PNG is not a high-resolution master. Do not enlarge it or present it as one.

