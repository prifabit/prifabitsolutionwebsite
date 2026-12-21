---
name: ui-ux-professional
description: PriFab website UI/UX standards. Read and follow this skill whenever implementing, reviewing, or modifying any PriFab website page, component, style, copy, form, or case study, before writing code or content.
---

# PriFab UI/UX professional standards

Mandatory: read and follow this skill whenever you implement, review or modify any PriFab website UI, UX or public content. If a request conflicts with these rules, say so and ask before breaking them.

The goal is a site that makes PriFab look credible, capable and worth contacting for a serious software or IT services engagement. The goal is not to look trendy.

## 1. Positioning (do not drift)

- Lead message (four-pillar brief, December 2026): **PriFab is an India-based technology and engineering partner** serving domestic and international clients (target markets USA, UK and UAE). Homepage H1 "Build smarter. Scale faster. Engineer what's next." with the eyebrow "PriFab: your technology and engineering partner".
- **Four service pillars, always in this order:** 1 AI Engineering (`/services/ai-engineering`), 2 Staff Augmentation (`/services/staff-augmentation`), 3 Software Engineering (`/services/software-engineering`), 4 Data Services (`/services/data-services`). The order and summaries live in `src/data/pillars.ts`; the Services menu, homepage, Services page and footer read from it or follow it.
- AI Engineering leads, but **the site is never AI-only**, and Staff Augmentation (PriFab's established revenue stream) must stay highly visible: a header button ("Hire developers"), a homepage band, its own pillar page and `/hire-developers`.
- Staff Augmentation is an **engineering capacity partner, not a recruitment agency**. Fulfilment is demand-led, through PriFab engineers and approved technology and resource partners; say so where relevant. Never claim headcount, a bench, deployment within a set number of days, contract-to-hire or replacement guarantees, or availability statistics.
- `/services/staff-augmentation` explains why to partner with PriFab; `/hire-developers` captures specific hiring intent ("Hire React developers" etc.) with its own form. Keep both, with their own canonicals.
- AI copy must distinguish **client delivery experience** (the two AI case studies, individual contributions through a technology partner), **solutions we propose** and (only if they exist and are approved) internal prototypes. Never present proposed solutions as deployed PriFab products.
- Data Services: no tools, formats, capacity, accuracy percentages, certifications or specialist domains (medical, autonomous driving) unless verified. Output format and tooling are agreed per project.
- **Products** (PriFab's own software) stay separate from client case studies and services. Product names come from PriFab. Do not rename, remove or replace a product without written approval (register D4).
- Specialist service pages (custom, web, mobile, enterprise, e-commerce, UI/UX, maintenance, cloud, digital transformation) sit under Software Engineering; dedicated teams and workstream delivery sit under Staff Augmentation (`pillar` field in `src/data/services.ts`).
- PriFab is based in India. Never claim offices, partnerships or a presence in other countries beyond what the register confirms (A5, A6, L12).
- Never invent company size, revenue, client counts, years, certifications, offices, partnerships, delivery capacity, testimonials, ratings, logos or screenshots.

## 2. Design philosophy

- Design for trust, clarity and conversion. Hierarchy comes from size, weight, spacing and alignment, not decoration.
- One restrained, consistent language across every page. Consistency beats variety.
- Every element must have a job. If you cannot say what a section, badge, icon or animation does for the visitor, remove it.
- Avoid the generic "AI-generated" look: no gradient blobs, glassmorphism, glowing borders, gradient text, floating shapes, emoji icons, rows of identical generic icon cards, tracked-uppercase monospace eyebrows, decorative 01/02/03 numbering, or slogans. Numbers are fine for a genuinely ordered sequence (delivery stages, a product workflow) inside an `<ol>`.
- **Grids:** never more than 4 columns of text cards. Seven delivery stages go in a 4 + 3 grid (the eighth cell may hold the CTA) or a timeline, not 7 narrow columns.
- Do not copy popular templates, or any competitor's text, layout, icons or section order. Reference sites are for information architecture only.
- **Carousels:** approved by the owner in the December 2026 visual redesign brief, used selectively. The homepage hero (`HeroCarousel`) is the only autoplaying one: four pillar slides, about 6.5 s, paused on hover, focus and hidden tab, stopped by any manual step, never autoplaying under reduced motion, with a play/pause button, arrows, dots, arrow keys and swipe. Other carousels (`CaseStudyCarousel`, `ProductTabs`, `TestimonialCarousel`) are user-controlled only. Do not add further carousels without owner approval.
- **Homepage (four-pillar brief, December 2026):** hero (H1, one sentence, "Discuss your project" and "Explore our services", a Hire developers link, a panel of documented roles), at a glance (computed facts only), the four pillar cards, one compact band per pillar in order, industries, four case studies with attribution, products, why PriFab, documented technologies (register C11 wording), how an engagement works, FAQ (mirrored in FAQPage JSON-LD) and contact paths (one per pillar). Each section keeps to one idea and short text; detail lives on the inner pages. The delivery stages stay on `/about#approach`.
- **Homepage H1:** one visible, prominent `<h1>`, with the eyebrow above it saying what PriFab is. Never hide an H1 visually or add headings for search engines only.
- **CTAs:** say what happens next, in context ("Request a VanSales demo", "Plan an enterprise application"). Do not repeat the same label in every band.

## 3. Design system (source of truth)

Tokens live in `tailwind.config.js`; component classes in `src/index.css`. Use them. Do not hard-code hex values, arbitrary pixel sizes or one-off shadows in components.

| Token | Value | Use |
|---|---|---|
| `ink-900` | #0F1E24 | Headings, primary buttons, dark bands |
| `ink-600/500` | #3C5059 / #566B74 | Body / secondary text (both pass AA on white and `paper`) |
| `paper` | #F4F6F7 | Alternate section background (cool neutral, not cream) |
| `line` | #E1E6E8 | Rules and borders |
| `brand-500` | #05ADC9 | Logo cyan: accents, focus rings, dark-band buttons only |
| `brand-700` | #0A7488 | Links and small brand text on light backgrounds (AA) |
| `leaf-500` | #49BF93 | Logo green: use sparingly, never for body text |

- **Type:** IBM Plex Sans for everything (headings 600, body 400); the system monospace stack (`font-mono`) only inside illustrative mock-ups and code. Fonts are self-hosted with `@fontsource/ibm-plex-sans` (no Google Fonts request). Scale: `display-xl` (hero, one per page), `display-lg`, `display-md` (section titles), `display-sm` (card/sub-section titles), then `text-xl`, `text-lg`, base 16-17px, `text-sm`. Nothing smaller than 12px outside mock-ups. Body measure 60-75 characters.
- **Labels/eyebrows:** `.eyebrow` = sentence case, semibold, `brand-700`, 14px. No uppercase tracking.
- **Spacing:** Tailwind 4px scale; sections use `.section` (clamp 64-112px). Gutters via `.shell` (max 80rem).
- **Radius:** 4px (`rounded`) for buttons, fields, cards. Nothing pill-shaped except filter chips.
- **Shadows:** none by default. One soft shadow token for raised panels only (`shadow-panel`).
- **Buttons:** `.btn-primary` (main action, one per view), `.btn-secondary`, `.btn-brand` / `.btn-ghost-light` on dark bands, `.link-arrow` for text links. Use the standard CTA set in `src/lib/site.ts` (`CTAS`), never hand-typed variants: "Discuss your project" (header primary and default closing band, `/contact?service=consultation`), "Hire developers" (header secondary, `/hire-developers`), "Discuss an AI project", "Discuss a software project", "Discuss a data project" (each to its pillar page's `#enquiry` form), "Request a VanSales demo", "Request a Merchandising demo" (product contexts) and "Contact PriFab" (general). Product demo labels come from `demoLabel()` in `src/data/products.ts`.
- **Icons:** lucide-react only, 16-20px outline, `aria-hidden`. Use them for direction (arrows), status, and wayfinding where each icon stands for a distinct category and always sits next to its text label (the seven solution areas use `SolutionIcon`). One icon per category, reused wherever that category appears. No icons as decoration.
- **Imagery:** real, licensed photography only (since the December 2026 visual redesign brief): Unsplash photos listed in `src/data/images.ts` and `docs/IMAGE_CREDITS.md`, served from `public/images` as AVIF and WebP through `Picture`. Never AI-generated images, never photos presented as PriFab's own team or office, never invented product screenshots. Drawn annotation boxes on a stock photo are labelled "Illustration". No drawn interfaces on the homepage or for case studies (removed in PR 5: case studies are text-led, never illustrated client systems). Where an illustrative mock-up remains (the Merchandising showcase, "Illustrative interface, not a product screenshot"; the Products hero, "Illustrative overview, not product screenshots"), it must be labelled,, use generic labels (Stop 1, Item A, Store A), show only listed capabilities, and contain no figures or customer names. Real screenshots only with written approval and demo data only. VanSales and the Asset Management Platform use real screenshots supplied by PriFab (register D10, D11): `ProductScreen` entries in `src/data/products.ts`, WebP files in `public/products/<id>/` at two widths, rendered by `ProductScreenshot` with width, height and descriptive `alt`. Its copy lists only features marked "Live" in PriFab's evidence pack; never claim partial or planned items.
- **Motion:** at most a 200-600ms fade/rise on hero load and hover colour transitions. Everything is disabled under `prefers-reduced-motion`.

## 4. UX standards

- A first-time visitor must understand what PriFab does, for whom, and how to engage, within the first screen.
- The primary CTA is visible in the header and in the hero on every page; each page ends with one clear next step. Do not repeat CTAs without a reason.
- Navigation: 7 top-level items plus the two header buttons. The structure lives in `PRIMARY_NAV` (`src/lib/site.ts`): Services (mega-menu, one column per pillar in order, the column heading links to the pillar page), Products and About Us dropdowns, Industries, Case Studies, Insights (`/blog`) and Contact (shown from 1280 px; the header CTA covers it below). Solutions sits under About Us and in the footer. Every menu link must point to an existing page or anchor; never add a link to a page that does not exist. Menus open on click, ArrowDown moves into them, Escape closes and returns focus, and they close on outside click or when focus leaves. Mobile uses the same data as an accordion. Mobile menu must be full-height, scroll-locked, closable with Escape, and have 44px targets.
- **Logo:** always render `<BrandLogo />` (`src/components/brand/BrandLogo.tsx`); never a raw `<img>` of the logo. The asset is configured only in `src/config/brand.ts` (official PriFab logo since December 2026, light and dark PNG variants). Never generate, redraw, stretch or crop a logo. Steps in `docs/LOGO.md`.
- **Prerendering:** the homepage is prerendered at build time (`src/entry-server.tsx`, `scripts/prerender.mjs`) and hydrated. Components on the homepage must render the same on server and client: no `window`, `localStorage` or random values during render (use effects). Every other route is served the SPA shell `dist/app.html`, so the host must fall back to `/app.html`, not `/index.html`.
- Forms: visible labels, required markers, inline errors linked with `aria-describedby`, loading, success and failure states, and an email fallback on failure. Never `alert()`.
- No horizontal scrolling at any width. No layout shift from late-loading fonts or images (set dimensions).
- Avoid duplicated sections and repetitive copy across a page.
- **Products page:** VanSales, the Merchandising Solution and (since December 2026) the Asset Management Platform each get a full showcase (positioning, a real screenshot or a labelled illustrative interface, problem, who it is for, grouped capabilities, workflow, what it changes, demo CTA). Other products sit in a smaller secondary section that never competes with the two lead products. Products with a page of their own (`page` in `src/data/products.ts`; since December 2026, PriFab ATS at `/products/prifab-ats`) appear as `ProductCard`s in the "Our products" grid, with their content in a data file (`src/data/prifabAts.ts`) and real screenshots under `public/images/<id>/`.
- **Solutions page:** problem first, then how PriFab helps, what should change and the services or products involved. Link to Products rather than repeating product detail or Services copy.

## 5. Content standards

- Natural, professional British English. Short headings that state the value ("Custom software and digital solutions for growing businesses"), not slogans.
- Banned unless substantiated in writing: world-class, best-in-class, cutting-edge, revolutionary, leading, seamless, unparalleled, guaranteed, 24/7.
- No unverified numbers. Promises about response times, replacements, onboarding speed, exclusivity or working hours need owner confirmation; log them in `docs/CONTENT_VERIFICATION_REGISTER.md` and use neutral wording until confirmed.
- Use the same terms everywhere: the four pillar names exactly ("AI Engineering", "Staff Augmentation", "Software Engineering", "Data Services"), "Hire developers", "dedicated development team", "defined engineering workstream", "case studies", "Discuss your project", "Request a [product] demo".

## 6. Case studies

- Source of truth: the two supplied case study documents. Do not add clients, outcomes, figures, responsibilities or technologies.
- Every project describes the documented contribution of a PriFab engineer, not the whole platform as PriFab's.
- Attribution must be explicit on each study: direct client, via a delivery partner, individual dedicated resource, or identity withheld. Partners (e.g. technology services firms) are never shown as end customers.
- No real end-customer, partner or project names, logos or screenshots in `src/` or `public/` without documented approval. The real names live only in the confidential approval register outside the repository.
- Keep source-backed facts exactly: the enterprise analytics study (~40s to ~5s dashboard load); the pension fund dashboard was discontinued after a change in client priorities.
- Status and approval: `docs/CASE_STUDY_ATTRIBUTION_STATUS.md`.

## 7. Accessibility (WCAG 2.2 AA)

- Semantic landmarks, one `h1` per page, ordered headings, skip link.
- Contrast 4.5:1 for text, 3:1 for UI and large text. Do not rely on colour alone.
- Visible `:focus-visible` outline on every interactive element; full keyboard operation; targets at least 24px (aim 44px on mobile).
- Meaningful `alt` text; decorative images `alt=""` and icons `aria-hidden`.

## 8. Responsive checks

Review every change at 360, 390, 430, 768, 1024, 1280, 1440 and 1920px wide. Stack to one column below 640px. Use `minmax(0,1fr)` / `min-w-0` to stop overflow.

## 9. Implementation standards

- React + TypeScript + Tailwind as in the repo. No new UI libraries. A new dependency needs a security or correctness reason.
- Reuse `src/components/ui/*` (`PageHero`, `SectionHeading`, `ButtonLink`, `CtaBand`, `Breadcrumbs`) and `Seo`. Keep page data in `src/data/*`.
- Keep components under ~300 lines; split when larger.
- Preserve routing, Supabase, admin, enquiries and GA4 (`src/lib/analytics.ts`).
- Any HTML from Supabase must go through `sanitizeHtml` (`src/lib/sanitize.ts`) before rendering.
- Every route needs a unique title, description, canonical and accurate JSON-LD via `<Seo>`.

## 9a. Cookies, analytics and privacy (V3.2.2)

- **Never call GA, gtag or react-ga4 directly, and never add a tracking or advertising script, pixel or embed outside the consent manager.** Use `trackEvent`, `trackCta` and `trackPageView` from `src/lib/analytics.ts`; they do nothing without consent.
- **Categories:** they live in `src/config/cookieConsent.ts`. Mark one active only when the technology really exists on the site. When a category is added or its purpose changes materially, raise `version`, so that every visitor is asked again. Update the Cookie Policy and `docs/COOKIE_AND_TRACKING_AUDIT.md` in the same change.
- **Opt-in for everyone:**
  - optional categories are off by default, with no pre-ticked boxes
  - Reject optional is styled exactly like Accept all
  - dismissing is not consent
  - the site works fully without consent
- **The consent record holds only** version, decision, choices and timestamp. No identifiers, profiles or fingerprinting.
- **New site storage:** do not set a cookie or storage key from site code without listing it in the Cookie Policy. Unless it is strictly necessary, put it behind consent.
- **Policy pages:** list only storage and providers actually observed. Never invent cookie names, durations or providers, and never claim legal compliance.
- **Tests:** QA builds with `VITE_GA_MEASUREMENT_ID=G-QATEST1234` and runs with `QA_GA_ID` set (section 8). The other sections seed a "reject optional" record. Keep both.
- **Consent decisions are sequenced (V3.2.3).** `apply()` in `src/lib/analytics.ts` numbers every decision; an async step (the react-ga4 import) must check that its decision is still the latest, and that analytics is still allowed, before it initialises or sends anything. Keep this pattern for any future async loader. Timing tests must be deterministic: hold the chunk with a controlled promise (see `holdGaChunk` in `scripts/qa.mjs`), never rely on network speed or real Google access.
- **Frozen clocks in tests:** Playwright's `page.clock` applies to the whole browser context. Freeze time only in a context of its own.

## 10. Definition of done for any UI change

1. `npm run typecheck` and `npm run lint` are clean; `npm run build` passes.
2. `node scripts/qa.mjs` (Playwright against `vite preview`) shows no overflow, console errors or broken links at the widths above.
3. Copy checked against sections 5 and 6; new claims logged in the verification register.
4. Screenshots reviewed at mobile and desktop.
5. Report exactly what was and was not tested. Never report an unrun test as passing.
6. Changes touching enquiries or Supabase: `npm run test:db` and `npm run test:db:concurrency` pass; form field limits stay equal to the database constraints. These are local emulations: never describe Supabase security as verified until `docs/SUPABASE_STAGING_VALIDATION_PLAN.md` has passed on real staging.
7. Routing changes: keep `normaliseCurrentUrl()` (`src/lib/safePath.ts`) running before the router (defence in depth and clean URLs). The site uses React Router 7 in declarative mode (`BrowserRouter`, `Routes`); keep `useTransitions={false}` on the router unless the owner approves the different loading behaviour, and keep QA section 9 (routing) passing. `StaticRouter` is imported from `react-router-dom` (there is no `/server` entry in v7).
