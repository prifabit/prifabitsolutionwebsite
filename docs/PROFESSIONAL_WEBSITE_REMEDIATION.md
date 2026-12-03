# PriFab website: remediation log

What this pass changed, and why. References are to `PROFESSIONAL_WEBSITE_AUDIT.md`. Git: `git diff 58f5952..HEAD` shows the full change set.

## 0000. V3.2.2: Hire a Developer refinements and cookie consent (3 December 2026)

An incremental release on V3.2.1. Layout, navigation, branding and the logo configuration are unchanged. There were no database, policy or migration changes. Nothing was deployed.

| Area | Before (checked in source) | After |
|---|---|---|
| Analytics | GA4 initialised on every page load whenever `VITE_GA_MEASUREMENT_ID` was set, with no consent step (`anonymize_ip`, which GA4 ignores) | GA4 only after opt-in. Consent Mode default denied for all four signals before any Google code; opt-out flag; react-ga4 imported on demand (out of the main bundle); one page view per route, de-duplicated; withdrawal stops tracking and deletes `_ga` cookies. `src/lib/analytics.ts` |
| Consent | None | `src/config/cookieConsent.ts`, the only place to change categories, storage key, version and expiry. `src/lib/cookieConsent.ts`, the manager that validates, stores, expires and syncs across tabs |
| Banner | None | Bottom banner with the approved wording; Accept all, Reject optional (identical style) and Cookie settings; not modal; space reserved under the page; hidden on the server so the prerendered homepage is unchanged. Shown only when GA4 is configured |
| Preferences | None | Modal dialog: Strictly necessary (always active), Analytics (switch, off by default, names GA4), Marketing ("Not used", no control); Save my preferences, Accept all, Reject optional; focus trap, Escape, focus return, live announcement |
| Footer | Privacy Policy and Terms | Adds Cookie Policy and a Cookie settings button on every page |
| Policies | Privacy Policy said "IP anonymisation is enabled" and mentioned a blog cache that no longer exists | New `/cookie-policy` (in the sitemap) listing only observed storage. Privacy Policy corrected and linked. Both are marked as drafts for legal review |
| Hire a Developer | Hero "Mid-level and senior developers working with"; Technologies "Developers for the stacks we work with … core technologies in PriFab's client work"; "suitable profiles" | "Technologies you can ask for", with an availability note; "Technologies you can request", with availability confirmed after the discovery call; "confirm what we can offer". Ten technologies, four categories and three engagement options unchanged. Original wording kept in register J3 and J4 |
| SEO | `/staff-augmentation` description listed the same three models as `/hire-developers` | Staff augmentation: engineering capacity for your own team (title, description, `serviceType`, menu note). Hire: individual developers, dedicated teams and project-based engagement (description, menu note). No redirect, no merge |
| QA | 87 interaction tests | 138 (51 new: consent, Hire form and admin). Existing tests unchanged and run as a returning visitor; the consent paths run from a first visit |

## 000a. V3.2 addendum: Hire a Developer (3 December 2026)

Added at the owner's request as an incremental change: a "Hire a Developer" service offering. Nothing was redesigned; every existing page, route, form, the logo configuration and the header CTA are unchanged.

| Area | Change |
|---|---|
| New page | `/hire-developers` (`src/pages/HireDevelopers.tsx`, content in `src/data/hireDevelopers.ts`): hero with the ten named technologies; three engagement options (Hire Individual Developers, Dedicated Development Teams, Project-Based Engagement); technologies grouped by type of work; a six-step engagement process; developer selection, onboarding, communication and delivery approach; a "Not sure hiring is the right model?" row; the enquiry form |
| Enquiry form | `src/components/forms/HireDeveloperForm.tsx`. Fields: engagement option, role, skills (checkboxes for the ten technologies plus free text), number of developers, experience, duration, expected start date, budget, details, name, business email, company, phone. Same validation pattern, honeypot and 2.5 s timing check as the existing forms. Submits through the existing `submitEnquiry` into `contact_submissions` with `service = "hire-developers"`; the answers are written into `message`, as the staff augmentation form does. Engagement option CTAs preselect the form (`?engagement=individual|team|project`) |
| Database and security | **No change.** No new table, column, constraint, policy or migration. The insert uses the existing anon INSERT policy and existing checks (field lengths, email format, rate limits) |
| Navigation | Services mega-menu, "Support and extend": "Hire a developer". The mobile accordion picks it up from the same data. The Services top-level item is highlighted on the new page. Not added to the header top level; Book a consultation stays the header CTA |
| Links | Services page (panel under "Support and extend"; the 10 principal service cards are unchanged), homepage hero slide 4 primary button and the third contact path card, the engineering support page (Roles section), the footer Services column |
| SEO | Title "Hire Developers and Dedicated Development Teams \| PriFab IT Solutions", a 152-character description, canonical `https://prifabit.com/hire-developers`, breadcrumbs, and `Service` structured data with an offer catalogue of the three options. Added to `scripts/generate-sitemap.mjs` |
| QA | 16 tests added (see the QA report). `/hire-developers` added to the key pages (screenshots and axe scans) and to `visual-review` |

Owner decisions recorded, not taken: the overlap between `/staff-augmentation` and `/hire-developers` (register I9) and the homepage link wording (I8). New claims are logged in register section I.

## 000. V3.2: refinement and final polish (3 December 2026)

This pass followed the V3.2 brief. It refines V3.1; it is not a redesign. Routing, page structure, Supabase, admin authentication, the migration files, RLS work, enquiry controls, blog sanitisation and analytics are unchanged. Product names are unchanged. Results and screenshots: `FINAL_QA_REPORT.md` (V3.2 results) and `VISUAL_REVIEW_REPORT.md` (V3.2 section).

| Area | Before (checked in source) | After |
|---|---|---|
| Navigation | Flat top-level links, with one Services dropdown (a single list of 10 links) | Services mega-menu in three groups (Build software; Modernise and automate; Support and extend) with a consultation panel; Solutions (7 areas), Products (lead products, business tools, demo links) and Company dropdowns; Industries as a direct link. Menus open on click, ArrowDown moves in, Escape closes and returns focus, outside click and focus loss close. Mobile uses the same data as an accordion. One source: `PRIMARY_NAV` in `src/lib/site.ts`. No new pages |
| Logo | PNG `<img>` repeated in the header, footer and admin sign-in, with the URL repeated in three JSON-LD blocks | One `BrandLogo` component and one config file (`src/config/brand.ts`). Fixed slot heights, SVG first with PNG 1x/2x fallback, light and dark variants, width from the artwork's proportions. Text wordmark until the official logo is supplied; the previous PNG can be restored in one line. Guide: `LOGO.md` |
| CTAs | 13 "Discuss your project" variants plus page-specific labels | Standard set in `CTAS`: Book a consultation (header, default closing band), Discuss a software project, Request a VanSales demo, Request a Merchandising demo, Contact PriFab. The contact form gained a "consultation" option so the header CTA preselects it |
| Homepage hero | H1 at the fixed `display-xl` size | H1 sized with a clamp so it sets in 3 lines at 1280–1440 px and 3 at 390 px; tighter spacing; full-width buttons on mobile. The four slides are unchanged |
| Homepage mobile LCP | 3.3 s (Lighthouse mobile, client-rendered) | The homepage is prerendered at build time and hydrated; the two body font files are preloaded. Measured 2.0 s, performance 99 (see the QA report). Other routes are served the SPA shell `app.html` |
| Products | Text-only hero | Hero has an illustrative product-family overview on the right, captioned "Illustrative overview, not product screenshots" |
| Services | Every deliverable listed, up to 6 technologies and a different CTA label per card | 3 deliverables, 4 technologies and the same two actions on every card ("Discuss this service", "Service details") |
| Solutions | Product links only in the featured area | Overview cards for areas with a PriFab product name it ("With PriFab HRMS", "With PriFab Admission and Fees Management") |
| Footer | Logo PNG; no consultation button | `BrandLogo`; Book a consultation button; How we deliver and Technology expertise links |
| QA | 53 interaction tests | 71: menus open and every menu link resolves; keyboard behaviour; brand slot; stable header height; consultation, Merchandising and software project presets; standard CTA destinations; Products overview labelling; prerendered `/` HTML and SPA shell for other routes; hydration without errors; mobile accordion. `visual-review` now covers 768 px and the open menus (51 screenshots) |

Technical notes:
- **Prerender build.** `npm run build` now runs a second Vite build (`--ssr src/entry-server.tsx`, output `dist-ssr/`, git-ignored) and `scripts/prerender.mjs`. The script waits for the lazy homepage to resolve, injects the HTML and the Helmet head tags into `dist/index.html`, and writes the untouched shell to `dist/app.html`. It fails the build if the page has no `h1` or does not have exactly one title and one description.
- **Hosting change (required).** `netlify.toml`, `public/_redirects` and `public/.htaccess` now fall back to `/app.html`. Any other host must do the same, or every non-home route would briefly show the homepage before the client router replaces it.
- **Sanitiser.** `src/lib/sanitize.ts` now checks `DOMPurify.isSupported` and returns an empty string when there is no DOM (only during the build). The browser path is unchanged: the same hook and options.
- `react-helmet-async` is bundled into the server build (`ssr.noExternal`) because it is CommonJS. No dependency was added or upgraded.

Owner decisions recorded, not taken: the logo (register H1), the "Request a Merchandising demo" label (H3), the consultation wording (H2), the menu labels (H4) and the standard CTA wording (H5).

## 00. V3.1: visual refinement, content quality and design (3 December 2026)

This pass followed the V3.1 brief. It is a refinement, not a redesign. Routing, Supabase, admin authentication, the migration files, RLS work, enquiry controls, blog sanitisation and analytics are unchanged. Full detail, the screenshot review and the acceptance criteria are in `VISUAL_REVIEW_REPORT.md`.

| Area | Before (checked in source) | After |
|---|---|---|
| Homepage H1 | 14 px company line; the slide `h2` acted as the headline | Visible `display-xl` H1 beside the carousel: "Custom software and digital solutions for growing businesses". It does not change with the slides |
| Hero slides | Software first slide did not explain PriFab; similar visuals | Four distinct headlines, CTAs and schematic visuals; picker in a four-cell grid |
| Services | Three separate cards for outsourcing, staff augmentation and dedicated teams | One principal service, "Engineering Support and Flexible Engagements", with three models. 10 principal cards with deliverables, technologies and specific CTAs. Former services remain as child pages (no URL removed) |
| Solutions | Seven text blocks in one layout | Overview grid with icons, a featured sales and distribution section linked to both lead products, then a consistent problem → help → outcomes → work → CTA layout |
| Products | Text and feature lists | VanSales and Merchandising Solution showcases with illustrative interfaces, problem, audience, grouped capabilities, workflow, value and demo CTAs; secondary product grid |
| Process | Seven narrow columns | 4 + 3 grid with the seven owner-named stages and a CTA cell |
| Skill | §5 required "dedicated" wording everywhere | Rewritten positioning and terminology rules; new H1, grid, icon, mock-up, Products and Solutions rules |
| Fonts | Google Fonts stylesheet (render-blocking) | Self-hosted `@fontsource/ibm-plex-sans`; CSP tightened to `font-src 'self'` |
| QA | No test for H1 prominence or service consolidation | New tests: visible H1 ≥ 36 px outside the carousel; distinct slide `h2`s; seven stages; 10 principal services with the three models inside engineering support; solution overview and product links; product showcase structure. `npm run visual-review` added |

Owner decisions recorded, not taken: product name (VanSales / Elite VanSales / VanSales AI, register D4), Cloud and Application Modernisation as a principal service (C3), real product screenshots (D7).

## 0. V3: independent audit fixes and repositioning (3 December 2026)

### Corrections to earlier reports
| Earlier statement | Correct position |
|---|---|
| Admin client check "falls back safely" (section 6) | False. It failed open. Fixed: `src/lib/adminAccess.ts` |
| Stock imagery removed | Removed from pages only. URLs stayed in source and seed data until V3 |
| Supabase "secured" | The migration was written but never applied, and its first draft had a race and trusted a spoofable IP header. Rewritten and tested locally (30/30). **Still not applied** |
| Security tests | The V2 QA had no admin authentication tests. V3 adds 14 browser checks with mocked auth (`scripts/qa.mjs` section 5) and a database test suite (`npm run test:db`) |
| V2 build | The committed V3 blog change briefly broke `npm run build` (sitemap script referenced a removed variable). Caught by this pass's build and fixed before packaging |
| Verification status | No claim in the content register has owner approval. The register now says so explicitly |

### Security and blog
- **Admin auth fails closed.** A single login form (`src/components/admin/AdminLoginForm.tsx`); the duplicate `src/components/AdminLogin.tsx` was deleted. The QA run also caught and fixed a hang in the new role check. Details in `SECURITY_REMEDIATION_REPORT.md`.
- **Migration rewritten.**
  - Drops every legacy policy.
  - `admin_users` has RLS with no client access.
  - Idempotent `NOT VALID` constraints.
  - The guard trigger uses an advisory lock and a trusted IP header.
  - Rollback script added.
- **Blog.**
  - Only Supabase rows with `published = true`.
  - Seeded fictional authors and slugs are filtered.
  - Company byline unless an author is approved; JSON-LD uses Organization in that case.
  - No `localStorage` or bundled fallback.
  - Legacy articles moved to `content/legacy-blog/` (not bundled).
  - Blog slugs removed from the sitemap.

### Repositioning: IT services and software first
| Change | Files |
|---|---|
| Navigation: About, Services ▾, Solutions, Products, Industries, Insights, Contact (Home through the logo and the mobile menu). Case studies, technologies and careers are linked from the footer and pages | `src/lib/site.ts`, `Header.tsx`, `Footer.tsx` |
| Hero carousel, 4 slides: software and digital, enterprise software, product engineering, flexible engineering. All slides are stacked in one grid cell, so there is no layout shift. Previous/next, slide picker and arrow keys; 7 s autoplay that pauses on hover or focus, has a pause button, and is off under reduced motion. Hidden slides are `inert`. Every slide has its own CTAs | `src/components/home/HeroCarousel.tsx`, `HeroVisuals.tsx` |
| Homepage flow: hero, company intro, 9 core services, 6 solutions, featured products (VanSales and the Merchandising Solution, each with audience, capabilities, value and its own demo CTA), technology, industries, 7-step delivery, Why PriFab, case studies, insights (only when posts exist), three contact paths | `src/pages/Home.tsx` |
| New Solutions page with 7 anchored areas, each linking its services and any PriFab product | `src/data/solutions.ts`, `src/pages/Solutions.tsx`, route, sitemap |
| Products moved to shared data, with audience, value and product-specific CTAs (`/contact?service=product-vansales` and so on). Names kept as they were; see register D4 | `src/data/products.ts`, `src/pages/Products.tsx`, contact form options |
| Services regrouped into Build, Modernise and Support. UI/UX and Product Engineering and Application Maintenance and Support added. Outsourcing services sit last | `src/data/services.ts`, `src/pages/Services.tsx` |
| Copy: About, Services, the staff augmentation page (now "Engineering support"), footer, meta and JSON-LD descriptions, `index.html` | pages |
| CTAs varied by context: "Plan an enterprise application", "Request a VanSales demo", "Compare engagement models", "Discuss a similar project" and others. The repeated "Hire dedicated engineers" button was removed from 6 places | pages |

### Repetitive-phrase sweep (`src/`, case-insensitive, before → after)
Counts are in the final QA report, section 8.

## 1. Mandatory UI/UX skill
- Added `.claude/skills/ui-ux-professional/SKILL.md`, a valid Claude Code skill with YAML `name` and `description`.
- It covers:
  - positioning
  - design philosophy
  - the token table
  - type, spacing, radius, shadow, button, icon, imagery and motion rules
  - UX, content and case study rules
  - WCAG 2.2 AA
  - the 8 review widths
  - implementation standards
  - a definition of done that points to `npm run qa`
- Claude Code discovers it automatically from `.claude/skills/` when working in this repository.

## 2. Design system (Phase C)
| Change | Files |
|---|---|
| Headings move from Newsreader serif to IBM Plex Sans 600. `display-*` sizes now carry their weight, and the hero maximum drops from 72px to 56px | `tailwind.config.js`, `index.html` (Newsreader removed from the font request) |
| `paper` changes from warm cream #F6F5F1 to cool neutral #F4F6F7. `line` becomes #E1E6E8 | `tailwind.config.js` |
| `leaf-700` darkened to #21704F to meet AA | `tailwind.config.js` |
| New tokens: `shadow-panel` (the only shadow) and `rounded` = 4px. All `rounded-[3px]` replaced | config, all components |
| `.eyebrow` / `.meta` changed to sentence-case sans with no uppercase tracking. Chips no longer use mono | `src/index.css` |
| Removed decorative `0{i+1}` numbering on Home, Services, Industries, About and case study sections. True sequences are kept as "Step 1…" | pages |
| Removed unused decorative `.grid-lines` utilities | `src/index.css` |
| Headings standardised to semibold. CTA labels standardised to sentence case ("Discuss your project", "Hire dedicated engineers", "Explore our capabilities") | all pages |
| Illustrative mock-ups are now `aria-hidden`, with a readable "Illustrative" badge | `CaseVisual.tsx` |

## 3. Homepage (Phase E priority). Superseded by V3, see section 0
The homepage was rebuilt as the 8 sections in the brief (`src/pages/Home.tsx`):

1. **Hero.** Headline "Build and scale your engineering team with PriFab". CTAs: Discuss your project, Explore our capabilities. A case study panel sits alongside.
2. **Credibility.** Four figures, all computed from the case study data: 13 contributions, 7 sectors, 40s → 5s, 8 roles. There are no client counts and no logos.
3. **Core services.** Eight services in priority order (dedicated teams, staff augmentation, custom, enterprise, web, mobile, e-commerce, AI).
4. **Engagement models.** Dedicated engineers, dedicated team and project-based delivery, each showing who directs the work and when it fits.
5. **Featured case studies.** The lead study is set out as Context, Challenge, PriFab contribution, Technology and Documented outcome. Each card shows its attribution label.
6. **Technology.** Technologies grouped by purpose. Items used in the case studies are marked.
7. **Delivery approach.** Five steps, with no time promises.
8. **Final CTA.**

Removed as repetitive: "What we bring", "Why PriFab" (6 reasons), the staff augmentation band, "Onboarding and scaling", and the industries grid (Industries remains in the navigation).

## 4. Content cleanup (Phase D)
| Removed or rewritten | Where |
|---|---|
| "If someone is not the right fit, we replace them" | Home |
| "Your engineers are not shared across other clients" / "Engineers stay dedicated to one client" / "Full-time, dedicated to one client" | Home, About, Staff augmentation |
| "Exclusive allocation", "working exclusively on your product" | Dedicated teams service |
| "Reply within one business day" (5 places) | Contact, CtaBand, both forms, staff augmentation |
| "First tickets in their first week" / "usually within the first week" / Week 0 / Week 1 timeline | Staff augmentation, Home |
| "Hire in weeks, not months" | Staff augmentation |
| "Shortlist from people we already know" (implies a bench) | Staff augmentation |
| "Businesses in the UK, US, UAE, Europe and India" | Footer, About meta, Home |
| "Client teams in the UK, Europe, the Gulf" | Careers. Replaced with regions evidenced in the source documents |
| UK street fragment "Manfield Avenue" | Site config. City only until a full address is supplied |
| "Engineering teams and software solutions that move businesses forward" | Home hero |
| "Three things, done properly" / "Principles we hold ourselves to" / "A dependable technology partner…" | About |
| Hot-linked Pexels stock photos | Blog list, blog post, blog OG image. **Correction (V3):** they were removed from rendering only. Pexels URLs remained in the bundled `blogContent.ts` and in the Supabase seed rows. V3 moved the legacy content out of the bundle and stripped the URLs; the seed rows are covered by the cleanup recommendation |
| "through a dedicated engineering engagement" (not in the source) | All 10 case studies that said it |

All remaining claims that need owner input are in `CONTENT_VERIFICATION_REGISTER.md`.

## 5. Case studies
- New `attribution` field (`direct` / `partner` / `withheld`) with public labels.
  - The label appears on the listing, the detail facts panel and the homepage cards.
  - No study is marked `direct`, because none is confirmed.
- Detail pages now follow the brief's structure:
  - Project overview
  - Business challenge
  - PriFab contribution
  - Technical implementation (with technology)
  - Documented results
  - Business value
- The CTA now uses the study's technologies instead of pluralising the role name.
- Facts were re-checked against both documents.
  - Every number on the site (40s, 5s, 30%) appears in the source.
  - The pension fund dashboard shows "discontinued by the client after a change in priorities".
- Status of each study: `CASE_STUDY_ATTRIBUTION_STATUS.md`.

## 6. Security (Phase F)
| ID | Fix | Status |
|---|---|---|
| P0-1 | New migration `supabase/migrations/20261202120000_harden_admin_and_enquiries.sql`. It adds an `admin_users` allow-list and changes `is_admin()` to check it. All "manage" and enquiry-read policies become admin-only | **Written, not applied.** Needs admin user ids inserted and sign-ups disabled first |
| P0-1 (client) | ~~`/admin` calls `is_admin()` and signs out non-admins. It falls back safely if the function is missing~~ **Correction (V3): this was wrong.** The fallback returned `true` on any RPC error, so the dashboard rendered when the check failed. The auth listener and the old login component could also bypass the check. All fixed in V3. See section 0 and `SECURITY_REMEDIATION_REPORT.md` | Fixed in V3 |
| P0-2 | `src/lib/sanitize.ts` (DOMPurify 3) sanitises blog HTML before rendering and forces `rel="noopener"` on `_blank` links | Done |
| P0-3 | The migration adds length and email CHECK constraints (`NOT VALID`, so existing rows are kept). The insert policy requires `status='new'`. A `BEFORE INSERT` trigger forces server fields and rate-limits: 3 per email per hour, 5 per IP per 10 minutes, 30 per minute globally | Written, not applied |
| T-4 | A second client-side spam signal: submissions completed less than 2.5 seconds after load are dropped, checked after validation so real users still see errors. The honeypot is kept. The server-side limits above are the real control | Done |
| P1-1 | Admin email tab now says plainly that it is not connected and warns against entering a mailbox password. The success alert is no longer misleading | Done |
| P1-2 | The migration deletes the placeholder admin row | Written, not applied |
| P2-1 | `Content-Security-Policy-Report-Only` added to `.htaccess` and `netlify.toml` | Done (report-only) |
| T-1 | `npm audit fix` applied (non-breaking). Remaining: react-router 6 advisories (fixed in v7, a major upgrade) and vite 5 dev-server advisories (dev only) | Partly done |

Recommended next step for spam: add Cloudflare Turnstile (free) verified in a Supabase Edge Function. This needs a site key from PriFab.

## 7. Performance
- Fixed desktop CLS (0.32 to ≤0.02): the route loading placeholder now fills the viewport, so the footer no longer jumps.
- Tested eager-loading the homepage. It grew the main bundle from 72 to 95 kB gzip and lowered mobile scores, so it was reverted.

## 8. Accessibility
- The axe violations found in v1 are fixed:
  - contrast
  - name mismatches
  - link names
  - the focusable scroll region
- Result: 0 violations on 16 key pages at desktop and mobile. See `FINAL_QA_REPORT.md`.

## 9. Tooling
- `scripts/qa.mjs` / `npm run qa`, a Playwright QA suite. It checks:
  - every sitemap route at 8 widths
  - console errors
  - SEO tags
  - internal links
  - axe
  - 15 interaction tests
- New dev dependencies: `playwright-core` and `@axe-core/playwright`.
- New runtime dependency: `dompurify` (security).

## 10. Not changed (deliberately)
- Routing, Supabase client, admin features, blog and job data flows, GA4, and the deploy workflow are all unchanged.
- No production deploy, no live database change, no real client names.
