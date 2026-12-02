# PriFab website: remediation log

What this pass changed, and why. References are to `PROFESSIONAL_WEBSITE_AUDIT.md`. Git: `git diff 58f5952..HEAD` shows the full change set.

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

## 3. Homepage (Phase E priority)
The homepage is rebuilt as the 8 sections in the brief (`src/pages/Home.tsx`):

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
| Hot-linked Pexels stock photos | Blog list, blog post, blog OG image |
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
| P0-1 (client) | `/admin` calls `is_admin()` and signs out non-admins. It falls back safely if the function is missing | Done |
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
