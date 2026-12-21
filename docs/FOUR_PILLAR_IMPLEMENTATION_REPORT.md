# Four-pillar repositioning: implementation report

13 December 2026. Branch `claude/project-thread-mlh5ze`. Not merged, not deployed.

## 1. Summary of changes

PriFab is now presented as an India-based technology and engineering partner with four service pillars, in the owner's order: **AI Engineering, Staff Augmentation, Software Engineering, Data Services**. Each pillar has its own page, process, FAQs (mirrored in FAQPage JSON-LD) and enquiry form. The header, Services menu, Services page, homepage and footer all follow the same order. Staff Augmentation stays highly visible: a "Hire developers" header button, a homepage band, its own page and the improved `/hire-developers` page. Architecture, Supabase, GA4 consent, prerendering and routing guard are unchanged.

## 2. Routes

| Route | Status |
|---|---|
| `/services/ai-engineering` | New |
| `/services/staff-augmentation` | New canonical home of the staff augmentation page (was `/staff-augmentation`) |
| `/services/software-engineering` | New |
| `/services/data-services` | New |
| `/`, `/services`, `/hire-developers`, `/about`, `/contact` | Modified |
| `/staff-augmentation` | 301 → `/services/staff-augmentation` (hash kept client-side) |
| `/services/ai-and-machine-learning` | 301 → `/services/ai-engineering` |
| `/services/data-engineering-and-annotation` | 301 → `/services/data-services` |
| `/insights` | 301 → `/blog` (blog and post URLs unchanged) |

301s are in `public/.htaccess` (Hostinger), `public/_redirects` and `netlify.toml`, plus a client-side redirect. All case-study, product and other service URLs are unchanged. Sitemap regenerated (43 URLs).

## 3. Components

- **New:** `ServiceEnquiryForm` (config-driven form for the pillar pages), `EnquirySection`, `CaseStudyCard` (industry, challenge, contribution, outcome, technologies, attribution), `StepList`, `FaqList` (+ `lib/faq.ts`), `HomeFeatures`, `RedirectTo`; pages in `src/pages/pillars/`; data in `src/data/pillars.ts`, `aiEngineering.ts`, `staffAugmentation.ts`, `softwareEngineering.ts`, `dataServices.ts`, `delivery.ts`.
- **Reused:** `PageHero`, `SectionHeading`, `ButtonLink`, `CtaBand`, `Seo`, `Breadcrumbs`, `BrandLogo`, `ProductScreenshot`-era product data, `submitEnquiry`, `FormStatus`, `HireDeveloperForm`, `ServiceDetail` (now shows the pillar in breadcrumbs).
- **Removed:** `HiringForm` (replaced by `ServiceEnquiryForm` with the extra fields), `ServiceCard`, old `pages/StaffAugmentation.tsx` (rebuilt as the pillar page).

## 4. Content retained

All 13 case studies, unchanged, with attribution labels; the four named in the brief are on the homepage with challenge, contribution, outcome (only the source-backed ~40 s → ~5 s) and attribution. Seven products, demo CTAs and anchors unchanged. Specialist service pages kept under Software Engineering and Staff Augmentation. Owner-approved technology wording (register C11) and delivery stages (B12) reused. Contact details unchanged.

## 5. New service content

See register section L (L1–L7). AI Engineering separates client delivery experience from proposed solutions; Data Services names no tools, formats, capacity or accuracy figures; Staff Augmentation describes demand-led fulfilment through PriFab engineers and approved partners and makes none of the forbidden claims.

## 6. Forms and integrations

Four pillar forms plus the existing contact and Hire developers forms, all through `submitEnquiry` → Supabase `contact_submissions` (no schema or policy change). New `service` values: `ai-engineering`, `staff-augmentation`, `software-engineering`, `data-services`. Country added (required on Staff Augmentation, Hire developers and AI). Client-side validation, database length limits, honeypot and minimum-time spam checks, success and failure states with an email fallback, accessible labels and privacy note. GA4 events go through the consent-gated `trackEvent`.

## 7. SEO

Unique titles and descriptions (70–165 characters) for every route, canonicals, Open Graph, Service + FAQPage + BreadcrumbList JSON-LD on pillar pages, ItemList on `/services`, updated Organization description and `knowsAbout`. Keywords from the brief used in titles and copy without stuffing. Internal links between pillars, case studies and hire pages. India base stated; no new office claims.

## 8. Tests and build

- `npm run typecheck`: clean. `npm run lint`: 0 errors (1 existing warning in `AdminDashboard.tsx`). `npm run build`: passes, homepage prerendered.
- Full `scripts/qa.mjs` (build with `VITE_SUPABASE_URL=https://example.supabase.co`, `VITE_GA_MEASUREMENT_ID=G-QATEST1234`; run with `QA_GA_ID`): **175/175 interaction tests**, 368 page checks at 360–1920 px, 0 overflow, 0 console errors, 0 axe violations, 0 broken links (62), 0 invalid JSON-LD, 0 duplicate titles. QA was updated for the new structure (pillar order, header CTAs, section order, new form fields, redirects).
- Not run: `npm run test:db` and the concurrency test (no database change), real Supabase or GA4 traffic, the live beta host (refused by the build environment's network policy).

## 9. Needs PriFab confirmation

Register section L, especially: headline choice (L1); AI offerings and any internal prototype (L3); each Data Services category (L4); new staff augmentation models, communication screening and AI/ML staffing (L5); ERP/CRM and SaaS services (L6); Python/Django (L7); Dubai and UK offices (L12). Earlier open items (B, C, D4, J, K) still apply.

## 10. Git

Branch `claude/project-thread-mlh5ze`, built on PR 7 (`claude/project-thread-cvivuu`, which includes merged PR 6). Commits: audit; navigation/routes/redirects; QA, register and skill; pillar pages and forms; homepage and Services page; this report. Intermediate commits are a staged history; only the branch tip was built and tested.

## 11. Before beta approval and production

1. Owner review of register section L and the homepage length (desktop ~10,200 px vs ~5,000 px in PR 7).
2. Decide PR 7: this branch contains it and replaces its homepage, so merging this PR supersedes PR 7.
3. Deploy to beta, check the 301s on Hostinger and submit one test enquiry per form to confirm they reach the Enquiries tab.
4. Supabase staging run (K3) and the GA4 items (J1, K1) before production.
