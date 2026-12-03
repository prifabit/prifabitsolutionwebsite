# PriFab website: visual review report (V3.1)

Date: 3 December 2026. Scope: the V3.1 brief "Visual Refinement, Content Quality and Design Improvement". This was a focused refinement on top of V3. The architecture, design tokens, security controls, admin authentication, migrations, RLS work and blog sanitisation are unchanged.

Nothing has been deployed and no database has been touched.

## 1. Reference site

orangebitsindia.com was used only as a benchmark for information architecture and clarity. It shows a clear services, solutions and products split, short scannable sections and specific CTAs. No text, code, graphics, colours, branding or layouts were copied. PriFab keeps its own tokens (ink, paper and the logo's cyan and green), type (IBM Plex Sans) and components.

## 2. What was inspected before changing anything

| Area | Finding at the start of V3.1 (checked in source and rendered output) |
|---|---|
| Hero H1 | The H1 was a 14 px company line. The slide headline was an `h2` and was the real visual headline |
| Hero slides | Four slides, but the first one did not say plainly what PriFab does. The visuals were similar in weight |
| Services | IT Outsourcing, Staff Augmentation and Dedicated Teams were three separate service cards, repeating one offering |
| Solutions | Seven areas, all in the same text-heavy two-column layout. There was no overview and the sales and distribution area had no visual link to the two products |
| Products | VanSales and the Merchandising Solution were text and feature lists only, with no interface, problem or workflow |
| Process | Seven stages in seven narrow columns on desktop |
| Skill | Section 5 required "dedicated engineers" and "dedicated team" everywhere, which contradicted the positioning rule |

## 3. Changes, by brief section

| Brief | Change | Files |
|---|---|---|
| §3 Hero | One visible H1 at `display-xl` (56 px on desktop, 36 px on mobile): "Custom software and digital solutions for growing businesses". The lede says PriFab designs, builds and supports custom software, enterprise applications and digital products, and develops its own software. The carousel is kept, with four distinct `h2` slide headlines and their own CTAs. The slide picker is now a four-cell grid that never wraps onto a second row | `src/pages/Home.tsx`, `src/components/home/HeroCarousel.tsx` |
| §4 Visuals | Four different schematic concepts: connected web and mobile screens; an approval workflow with a dashboard; a product interface with its lifecycle; one sprint board shared by two teams. Each is labelled "Illustrative" and contains no figures or names | `src/components/home/HeroVisuals.tsx` |
| §5 Services | "Engineering Support and Flexible Engagements" is one principal service with three models: individual engineering support, project or workstream delivery, and long-term dedicated development teams. The other two pages remain as child pages, reached from that card and from `/staff-augmentation#models`. The Services page now shows 10 principal cards, each with a purpose, typical deliverables, technologies, a specific CTA and links to any child pages | `src/data/services.ts`, `src/components/services/ServiceCard.tsx`, `src/pages/Services.tsx`, `src/pages/ServiceDetail.tsx`, `src/pages/StaffAugmentation.tsx` |
| §6 Solutions | Overview grid of all seven areas, each with an outline icon and a one-line problem. Sales, distribution and retail execution comes first and spans two cells. It has its own section with a diagram (field sales with VanSales, a head office view, stores with the Merchandising Solution) and two product panels with demo CTAs. The other six areas follow one pattern: problem, how we help, what should change, typical work, products and services, and a CTA | `src/pages/Solutions.tsx`, `src/components/solutions/SolutionIcon.tsx`, `src/data/solutions.ts` |
| §7 Products | Full showcases for VanSales and the Merchandising Solution: positioning, an illustrative interface preview, the problem, who it is for, grouped capabilities, a five-step "How it works", what it changes, and "Request a … demo" at the top and bottom. The other four products sit in a smaller secondary grid. Product names are unchanged | `src/pages/Products.tsx`, `src/components/products/ProductShowcase.tsx`, `src/components/products/ProductPreviews.tsx`, `src/data/products.ts` |
| §8 Process | The seven owner-named stages are in a 4 + 3 grid, with the eighth cell holding the CTA | `src/pages/Home.tsx` |
| §9 Skill | Positioning rule rewritten as the brief states it. The terminology rule no longer requires "dedicated" wording. Rules added for the H1, grids, icons, illustrative mock-ups and the Products and Solutions page structure | `.claude/skills/ui-ux-professional/SKILL.md` |
| §10–11 Consistency and copy | Contact lede and form labels describe the engagement models without leading with outsourcing. Home's solutions list uses the same icons as the Solutions page. British English checked, with no American spellings in public copy | `src/pages/Contact.tsx`, `src/components/forms/ContactForm.tsx`, `src/pages/Home.tsx` |
| §12 Performance | IBM Plex Sans is self-hosted (`@fontsource/ibm-plex-sans`, Latin subsets 400–700), which removes the render-blocking Google Fonts request. The CSP no longer allows Google Fonts. Results are in section 6 | `src/main.tsx`, `index.html`, `netlify.toml`, `public/.htaccess`, `tailwind.config.js` |

## 4. Screenshot review: issues found and fixed

All screenshots were captured with `npm run visual-review`, inspected, fixed and captured again. Issue 7 came from the automated overflow check at 360 px, which the screenshot widths do not cover.

| # | Issue seen in the screenshots | Fix |
|---|---|---|
| 1 | At 1440 px, the fourth slide-picker label wrapped onto a second row under the arrows | The picker is a four-column grid. Labels may wrap inside their own cell. Below 640 px, numbers are shown and the label stays available to screen readers |
| 2 | In tall section captures, the sticky header was drawn across the middle of the image. This was a capture artefact, not a site bug | Element captures are clipped from a full-page capture taken at scroll position 0 |
| 3 | Merchandising preview, desktop: the "Store C" bar overflowed the bottom of its card | Labels set to block with tight leading, and the spacing reduced |
| 4 | VanSales preview: the "Route map" label sat on top of the drawn roads | The label has a white background |
| 5 | Solutions diagram used tracked uppercase labels, which the skill bans | Sentence case |
| 6 | Solutions overview: the featured two-cell sales card was mostly empty space | It shows the full problem statement |
| 7 | Found by the full QA run rather than the 390/1440 screenshots: at 360 px the homepage was 9 px wider than the screen. The enterprise slide's workflow steps had a minimum width that widened the hero grid, and slide text was clipped at the panel edge | The hero grid and the slide stack use `grid-cols-1` (`minmax(0, 1fr)`) and the slides `min-w-0`, as the skill requires. Checked at 320, 360 and 390 px: no overflow and no clipped text |
| 8 | At 360 px the workflow step labels truncated to two letters | Below 640 px the step arrows and dots are hidden, so the four step names fit |

Observations kept on purpose:
- At 1440 px the H1 wraps to five lines in the left column. This is what makes it the dominant element, and it does not move when slides change.
- On a 390 × 844 screen, the H1, lede and both CTAs are above the fold. The first slide starts just below it.
- Slides share the height of the tallest slide, so shorter slides leave space above their buttons. This is what prevents layout shift.
- Below 640 px, the product previews hide their secondary panels (stock bot, store tasks) so the main panel stays legible.

## 5. Screenshot files

Directory: `screenshots/visual-review/` (29 PNG files, regenerated after the fixes).

| Set | Files |
|---|---|
| Pages at 1440 px | `home-1440.png`, `services-1440.png`, `solutions-1440.png`, `products-1440.png`, `about-1440.png`, `industries-1440.png`, `contact-1440.png` |
| Pages at 390 px | `home-390.png`, `services-390.png`, `solutions-390.png`, `products-390.png`, `about-390.png`, `industries-390.png`, `contact-390.png` |
| Hero slides | `hero-slide-1-1440.png` … `hero-slide-4-1440.png`, `hero-slide-1-390.png` … `hero-slide-4-390.png` |
| Mobile navigation | `mobile-nav-open-390.png` |
| Products | `products-vansales-1440.png`, `products-vansales-390.png`, `products-merchandising-1440.png`, `products-merchandising-390.png` |
| Solutions | `solutions-sales-distribution-1440.png`, `solutions-sales-distribution-390.png` |

## 6. Checks

See `FINAL_QA_REPORT.md` section "V3.1 results" for exact command results, the interaction tests and Lighthouse. In summary, all of these ran on the final code:
- `npm ci`, typecheck, lint (0 errors, 1 pre-existing warning) and build: pass
- `test:db`: 30/30
- full QA: 344 page checks, 0 overflow, 0 axe violations, 53/53 interactions

Home mobile LCP is 3.3 s, with no measurable gain from self-hosting the font. A chunk preload was tried, measured and reverted.

## 7. Acceptance criteria

| Criterion | Status |
|---|---|
| IT services identity, with outsourcing complementary | Met. Outsourcing wording appears only on the engineering support page, its two child pages, the contact form, case study attribution and the fourth slide's eyebrow |
| Prominent hero headline and distinct slides | Met. Tested: one visible H1 of at least 36 px outside the carousel, and four distinct slide `h2`s |
| Services do not repeat staffing offerings | Met. Tested: 10 principal cards, with no separate outsourcing or dedicated-team card |
| Solutions communicate problems and outcomes | Met. The outcomes are stated as aims, not results (register C6) |
| Strong product showcases | Met, with **illustrative** previews. Real screenshots are needed from PriFab (register D7) |
| Consistent, polished desktop and mobile layouts | Reviewed at 1440 and 390 px in screenshots. QA checks overflow at eight widths |
| Credible copy | No invented clients, figures or testimonials. New copy is logged in the register (B12, C8–C10, D7, D8) |
| Orangebits standards without cloning | Met. Information architecture only |
| Checks and screenshot reviews documented | This report and `FINAL_QA_REPORT.md` |
