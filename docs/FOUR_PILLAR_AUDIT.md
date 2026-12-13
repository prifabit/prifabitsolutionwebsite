# Four-pillar repositioning: Stage 0 audit (internal)

13 December 2026. Branch `claude/project-thread-mlh5ze`, started from PR 7 (`claude/project-thread-cvivuu` at dcdf0c2), which already contains PR 6 (logo, merged into `main` on 12 December).

## How the audit was done

- **Repository:** working tree clean before any change. `main` = b7ebdc1 (PR 6 merged). PR 7 (simplified 7-section homepage) is open and unmerged; this branch fast-forwards onto it, so PR 7's homepage is the baseline that was evolved.
- **Live beta:** `beta.prifabit.com` cannot be reached from the build workspace (the network policy refuses the host). As in the PR 5 review, the repository is treated as the source of truth: beta is built from `main` by `.github/workflows/deploy.yml` (Hostinger branch).
- **Inputs used for content integrity:** `docs/CONTENT_VERIFICATION_REGISTER.md`, `docs/CASE_STUDY_ATTRIBUTION_STATUS.md`, `docs/BETA_QUALITY_REVIEW.md` and the project skill `.claude/skills/ui-ux-professional`. The confidential approval register was not needed and no real client or partner names were used.
- **Baseline checks before changes:** `npm run typecheck` clean, `npm run lint` 0 errors (1 existing warning in `AdminDashboard.tsx`).

## Architecture (keep)

Vite 5 + React 18 + TypeScript + Tailwind 3, React Router 7 (declarative, `useTransitions={false}`), react-helmet-async, Supabase (`contact_submissions` for every enquiry form, admin auth), consent-gated GA4 (`src/lib/analytics.ts`), homepage prerendered at build (`src/entry-server.tsx`, `scripts/prerender.mjs`), other routes served `app.html`. Sitemap generated from data files. Hosting: Hostinger via `.htaccess` (and a Netlify config). QA: `scripts/qa.mjs` (Playwright, 8 widths, axe, links, consent, routing). No reason to change any of this.

## Existing content worth retaining

- **13 anonymised case studies** with explicit attribution (`withheld` / `partner`), roles and source-backed figures only (~40 s to ~5 s; 30% faster load). The four named in the brief exist with correct facts: enterprise analytics (Front-End Lead), UAE property platform (Senior Mobile Consultant), AI shopping assistant (Module Leader, via a technology partner), vehicle insurance (Backend Developer).
- **Seven products** with evidence-pack copy and real screenshots for VanSales and the Asset Management Platform; demo CTAs and `/products#…` anchors.
- **Staff augmentation and Hire a Developer** content: three engagement models, technical screening, client interviews, written terms; no guarantees (B8–B11 removed). Strong base for the new Staff Augmentation pillar.
- Service detail pages for custom, web, mobile, enterprise, e-commerce, UI/UX, maintenance, cloud, digital transformation, dedicated teams and workstream delivery.
- Technology map with `documented` flags, and the owner-approved homepage technology wording (register C11).
- Forms: honeypot, timing check, inline errors, success and failure states with an email fallback; field limits equal to database constraints.

## Content requiring improvement

- Positioning says "IT services and software company"; AI is one card ("AI and data solutions"), Data Annotation is a sub-page bullet, Staff Augmentation is labelled "Engineering support" and framed as complementary. All conflict with the new brief.
- Header CTA "Book a consultation"; the brief asks for "Discuss Your Project" with "Hire Developers" as the secondary route.
- Homepage hero is product-led (VanSales screenshot), which mixes products with services positioning.
- Contact page meta mentions offices in Dubai and the UK. These are on the existing site but unverified (register A5, A6). The brief forbids claiming offices that do not exist: wording to be reviewed (see limitations).

## Missing service pages

- `/services/ai-engineering` (only a generic "AI and data solutions" page).
- `/services/software-engineering` (no umbrella page for the build services).
- `/services/data-services` (annotation is a bullet on a data-engineering sub-page).
- `/services/staff-augmentation` (the page lives at `/staff-augmentation`; `/services/staff-augmentation` only redirects).
- `/insights` (the blog is at `/blog`).

## Missing conversion opportunities

- No AI, Software Engineering or Data Services enquiry form with the fields the brief lists (use case, integrations, project stage; data type, volume, output format).
- Staff augmentation and Hire a Developer forms do not capture **country**; the staff augmentation form misses experience level and start date.
- No "Hire Developers" route in the header.
- Contact form has no options for the four pillars.

## Design and UX problems

- Services mega-menu has three groups and 11 links that do not match the four pillars.
- The 10-service Services page reads as a catalogue rather than four clear capabilities.
- The owner's PR 7 asked for a shorter homepage; the new brief asks for 15 sections. Resolution: keep each section compact (one idea, short text, details on inner pages) and keep the PR 7 FAQ.

## SEO issues

- No pages targeting AI development, RAG chatbots, AI agents, data annotation, image/video/text annotation or software engineering terms.
- Organization JSON-LD describes an IT services company only.
- `/staff-augmentation` vs `/hire-developers` overlap (register I9) remains; keep them distinct: partner overview vs hiring intent.

## Technical issues

- None blocking. Old URLs that move must keep working: client-side `<Navigate>` plus server 301s in `.htaccess` and `_redirects`.
- `scripts/qa.mjs` hard-codes the homepage section order, the nav structure and the `/staff-augmentation` URL; it must be updated with the redesign.

## Existing features that must not break

Supabase enquiries and admin dashboard, GA4 consent manager and its QA section, homepage prerender and hydration, path guard (`normaliseCurrentUrl`), case-study and service URLs, product anchors and demo CTAs, `/hire-developers?engagement=…#enquiry` preselection, mobile menu accessibility, sitemap generation, deploy workflow (typecheck + lint gate).

## Decisions taken for implementation

1. **Palette:** keep the logo-derived tokens (ink navy `#0F1E24`, cyan `#05ADC9`, leaf green). The suggested `#356CF6` blue would clash with the cyan and green logo merged in PR 6; the suggested navy and cyan are close to the existing ink and brand tokens.
2. **Routes:** four pillar pages under `/services/…`. `/staff-augmentation` → `/services/staff-augmentation`, `/services/ai-and-machine-learning` → `/services/ai-engineering`, `/services/data-engineering-and-annotation` → `/services/data-services`, `/insights` → `/blog` (blog URLs unchanged). All with redirects. Case-study URLs unchanged.
3. **Existing build services** become sub-pages of Software Engineering; dedicated teams and workstream delivery stay under Staff Augmentation.
4. **Forms** reuse `submitEnquiry` and the existing table with new `service` values (`ai-engineering`, `software-engineering`, `data-services`, `staff-augmentation`); no database change.
5. **Project skill** rules that conflict with the owner's new brief (positioning, header CTA, homepage scope, "never an AI company") are updated in the same branch, so future work follows the new direction.
