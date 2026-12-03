# PriFab website: final QA report (V3, updated for V3.1, V3.2, V3.2.1, V3.2.2, V3.2.3 and V3.2.4)

Date: 3 December 2026.

**Environment:**
- Production build (`npm run build`) served by `vite preview` on localhost.
- Headless Google Chrome (Linux) driven by Playwright.
- Supabase points at a placeholder URL (`example.supabase.co`). Every request to it is intercepted or mocked, so no real database was contacted.
- **Nothing has been deployed.**

## Status

**READY FOR STAGING VALIDATION.** The code, tests and documents are ready for the Supabase staging steps in `SUPABASE_STAGING_VALIDATION_PLAN.md` (V3.2.3; it supersedes `SECURITY_REMEDIATION_REPORT.md` section 5).

It is **not ready for production**. Production waits on:
- the Supabase hardening, applied and verified on staging
- real form tests on staging
- owner verification of the content register
- legal review

See section 9.

## V3.2.4: React Router 7 (3 December 2026, branch `release/v3.2.4`)

Status is unchanged: **ready for staging validation, not for production.** V3.2.4 is on its own branch and has not been merged, pushed or deployed. Supabase staging is still blocked on owner input.

What changed: React Router 6.30.6 to 7.18.7 (clears the four React Router advisories), `useTransitions={false}` to keep the V3.2.3 loading behaviour, Node 22 for builds, a type-check and lint step before deploying, and a `Cache-Control` header for `app.html`. Routes, content and design are unchanged.

| Command | Result |
|---|---|
| `npm ci`; `npm ls --all` | exit 0; no errors |
| `npm audit --omit=dev` | 0 vulnerabilities (V3.2.3: 2, React Router) |
| `npm audit` | 2, development server only (`vite`, `esbuild`) |
| `npm run typecheck`; `npm run lint` | 0 errors; 1 existing lint warning |
| `npm run build` (QA analytics ID) | OK; homepage prerender identical to V3.2.3 apart from `data-discover` attributes |
| `npm run test:db`; `npm run test:db:concurrency` | 44/44; 5/5 (local emulations) |
| `QA_GA_ID=G-QATEST1234 npm run qa` | **170/170** (159 from V3.2.3 plus 11 new routing and form checks in section 9); 360 page checks; 0 axe violations; 0 broken links of 63 |
| No analytics ID, `QA_ONLY=consent npm run qa` | 2/2 |
| Route storage audit | Identical to V3.2.3 in all four consent states |
| Visual review | 67/67 screenshots pixel-identical to V3.2.3 |
| Logo slot check (temporary copy) | 31/31 |
| Lighthouse (same-session comparison) | Home unchanged (99 mobile, 100 desktop). Hire developers and cookie policy, mobile: first paint about 0.15 s slower and performance 1 point lower (95 and 96) because the main bundle grew by about 6 kB gzip |

The new QA section 9 includes a check that the loading indicator replaces the old page while a lazy page downloads. It failed on React Router 7 before the fix, passes after it, and passes on V3.2.3.

Full details: `release-evidence/V3.2.4/` (regression, router migration, security, performance and release decision reports).

## V3.2.3: controlled remediation (3 December 2026)

Status is unchanged: **ready for staging validation, not for production.** Production blockers: `V3.2.3_REMEDIATION_REPORT.md`, section 10.
- Nothing was deployed.
- No database was contacted. The migration SQL is unchanged and was not applied anywhere.
- Design, routes, content and product names are unchanged.

Full details are in `V3.2.3_REMEDIATION_REPORT.md`.

### Commands and results

| Command | Result |
|---|---|
| `npm ci` | Pass |
| `npm audit` / `--omit=dev` | Before: 17 (2 low, 12 moderate, 3 high) / 2. After `npm audit fix` (dev tools only): 4 / 2. Remaining production advisories: `react-router` 6 (see the remediation report, section 3) |
| `npm run typecheck` | Pass, 0 errors |
| `npm run lint` | Pass, 0 errors, 1 warning (pre-existing) |
| `npm run build` (test ID) | Pass. Main JS 223.11 kB (72.60 kB gzip), +0.4 kB on V3.2.2 |
| `npm run qa` (full, test ID) | 360 page checks at 8 widths (360 to 1920 px), **0 overflow**, 0 console errors, one `h1` everywhere, 0 images without alt, 0 SEO issues (45 pages), footer Cookie settings on every route at every width, 63 links with 0 broken, 36 axe scans with **0 violations**, **159/159 interactions pass** (21 new: 11 consent edge, 1 path guard, 9 forms) |
| `QA_ONLY=consent` (no ID build) | 2/2. No react-ga4 chunk is emitted |
| Consent section on a V3.2.2 build (negative control) | 50/56: the 5 edge cases V3.2.3 fixes, plus the new path guard check, fail as expected |
| `npm run test:db` | **44/44** (30 + 14 new) |
| `npm run test:db:concurrency` (new, local PostgreSQL 16) | **5/5**; without the lock 4/5 (negative control) |
| Route storage audit (`scripts/route-storage-audit.mjs`, 42 routes × 4 states) | No choice or reject: no cookie, no Google request. Accept: consent record, stand-in `_ga`, Google requests. **Accepted then withdrawn: no cookie and no Google request on any route** |
| Logo slot check (temporary copy, 5 widths) | 31/31 |
| React Router 7 trial branch, full QA | 150/150 (not merged) |
| `npm run visual-review` | 67 screenshots, pages and consent states. Reviewed. **Byte-identical to the V3.2.2 screenshots** (git shows no change), so no visual change |
| Name scan | **0 files** |
| Lighthouse | Local preview, first visit with the banner. Home mobile 99/100/100/100 in 3/3 runs, LCP 1.9 to 2.0 s (median 2.0 s, same as V3.2.2), CLS 0; desktop 100 ×4, LCP 0.4 s. `/hire-developers` mobile 96/100/100/100 in 3/3, LCP 2.3 to 2.5 s (median 2.5 s, same as V3.2.2), CLS 0.002; desktop 100 ×4, LCP 0.5 s, CLS 0.005. `/cookie-policy` mobile 97/100/100/100, LCP 2.3 s. No performance change is claimed: V3.2.3 made no visual or loading change |

### New checks in the QA suite (V3.2.3)
- **11 consent edge checks** (section 8). They cover the brief's ten items plus three extra cases. The react-ga4 download is held with a controlled promise, so the results are deterministic.
- **The path guard check.**
- **9 form checks** (section 4):
  - message length 9 versus 10 characters
  - Contact and careers failure states: answers kept and the email fallback filled in
  - the Contact payload and service value
  - optional fields sent as null
  - honeypot
  - the careers timing signal, using a frozen page clock in its own browser context
  - field limits
  - public pages never reading enquiries

**One test-harness issue was found and fixed during the run.** The first version of the careers timing check froze the clock for the shared browser context, which would have disabled later form tests. It now uses its own context. A control run showed a normal submission still goes through.

## V3.2.2: Hire a Developer refinements and cookie consent (3 December 2026)

Status is unchanged: **ready for staging validation, not for production.**
- Nothing was deployed.
- No database, policy or migration changed: `git diff` shows no change under `supabase/`.
- No compliance claim is made. The Cookie Policy and Privacy Policy are drafts for legal review (register J5).

The cookie and tracking details, including the storage actually observed, are in `COOKIE_AND_TRACKING_AUDIT.md`.

### Build used for testing

The consent banner appears only when a GA4 measurement ID is configured. QA, screenshots and Lighthouse therefore used a production build made with the placeholder ID `VITE_GA_MEASUREMENT_ID=G-QATEST1234`.

The test environment's proxy blocks Google, so the real gtag.js could not load. The QA suite replaces it with a stand-in that follows the same `dataLayer` protocol, honours Consent Mode and the opt-out flag, sets `_ga` and sends `/g/collect` requests. Real Google cookie names and lifetimes must be checked on staging (audit, section 3).

A build without a measurement ID was also tested, using `QA_ONLY=consent` and no `QA_GA_ID`.

### Commands

| Command | Result |
|---|---|
| `npm run typecheck` | Pass, 0 errors |
| `npm run lint` | Pass, 0 errors, 1 warning (pre-existing, `AdminDashboard.tsx`) |
| `npm run build` (test ID) | Pass. Main JS 222.7 kB (72.4 kB gzip), V3.2.1 221.8 kB (72.3 kB gzip). react-ga4 is now a separate 12.8 kB (4.6 kB gzip) chunk loaded only after consent. New `CookiePolicy` chunk 7.5 kB (2.7 kB gzip). Sitemap 42 URLs |
| `npm run build` (no ID) | Pass. No react-ga4 chunk is emitted |
| `npm run test:db` | **30/30 pass** |
| `npm run qa` (full, test ID) | 360 page checks at 8 widths, **0 overflow**, 0 console errors, one `h1` everywhere, 0 images without alt, 0 SEO issues, footer Cookie settings present on every public route at every width, 63 links with 0 broken, 36 axe scans with **0 violations**, **138/138 interactions pass** (51 new) |
| `QA_ONLY=consent` (test ID) | 44/44. Re-run after the Cookie Policy mobile table change below |
| `QA_ONLY=consent` (no ID) | 2/2 |
| Route storage audit (42 routes × no choice, reject, accept) | No choice or reject: no cookie, no Google request, only `prifab-cookie-consent` in storage after a choice. Accept: the `_ga` cookie (from the stand-in) and the gtag.js and collect requests |
| `npm run visual-review` | 67 screenshots, including the 13 new cookie screens; reviewed |
| Name scan | **0 files** |
| Lighthouse (local preview, first visit with the banner) | Home mobile 99/100/100/100 in 3/3 runs, **LCP 2.0 s** (V3.2 median 2.0 s), CLS 0; desktop 100 ×4, LCP 0.4 s. `/hire-developers` mobile 96/100/100/100 in 3/3, LCP 2.5 s (same as V3.2.1), CLS 0.002; desktop 100 ×4. `/cookie-policy` mobile 97/100/100/100 |

**After the full run, the screenshot review found one issue.** At 390 px the Cookie Policy's storage table was a sideways-scrolling region, and its text looked cut off at the edge. Below 640 px it is now a list of the same items, and the table is kept from 640 px. After the fix, `/cookie-policy` was re-checked at 360, 390, 430, 640, 768 and 1440 px with 0 overflow and 0 axe violations, the consent suite was re-run (44/44), and the screenshots were regenerated. The full suite was not repeated for this change, which touches one page.

The `/hire-developers` CLS of 0.002 (it was 0) is the banner's own text re-wrapping when the web font loads. Lighthouse names `#cc-banner-text`. It is far below the 0.1 threshold.

### How the existing tests were adapted (nothing removed or weakened)

- **Sections 1–7 run as a returning visitor who rejected optional cookies.** A stored record means the banner does not cover the elements those tests click. All their assertions are unchanged.
- **Section 1 gained a check** that the footer Cookie settings button exists on every route at every width.
- **The banner itself, first visits and every consent path are tested in the new section 8**, with no stored choice. Section 8 includes overflow at all 8 widths and axe scans with the banner and dialog open.
- **`QA_ONLY=consent`** runs only section 8.

### Tests added (51)

**Cookie consent (44)**
- **First visit:**
  - banner wording and policy link
  - three buttons, with Accept all and Reject optional styled identically (colour, size, weight, height and width)
  - not modal
  - Consent Mode default with all four signals denied and nothing else queued
  - no Google request, cookie or storage
  - browsing with the banner open stores and sends nothing
- **Accept all:**
  - only version, decision, choices and timestamp stored
  - consent update before `js` and `config`, and ad signals never granted
  - gtag.js loaded once, with one page view
  - collect requests carry ad_storage denied
  - `_ga` only after consent
  - one page view per SPA route with no second initialisation
  - a CTA event sent
- **Returning visitor:** no banner, one page view per load.
- **Withdrawal from the footer:**
  - the current choice is shown
  - saving sets the opt-out flag, sends the denied update and deletes `_ga`
  - focus returns to the footer
  - nothing is sent afterwards
  - the next load does not request gtag.js
- **Reject optional (mobile):** persisted, with nothing loaded across pages and reloads.
- **Custom:**
  - necessary is always active, analytics is a switch (off) and marketing shows "Not used"
  - the three required buttons
  - opening preferences loads nothing
  - analytics can be enabled alone while marketing and ad signals stay off
  - a tampered marketing grant is ignored
- **Keyboard and dismissal:**
  - the dialog opens with focus on its heading
  - Tab and Shift+Tab are trapped
  - Space toggles the switch
  - Escape closes without saving and returns focus to the banner
  - the backdrop and the close button store nothing
  - keyboard use of the banner moves focus to the main content and announces the choice
- **Records:** seven invalid, outdated, expired or tampered records are discarded and the visitor is asked again.
- **Other tabs:** they stay in step.
- **Layout:**
  - no overflow with the banner or dialog at 8 widths
  - banner at most 40% of the viewport
  - the end of the footer is never hidden
  - the mobile menu sits above the banner
- **Accessibility:** axe with the banner (3 pages × 2 widths) and with the dialog.
- **Footer and policy pages:**
  - footer Cookie settings works on 10 page types
  - the Cookie Policy content and its in-page button work
  - the Privacy Policy is corrected
  - returning refusers never contact Google
- **Builds:** the prerendered homepage has no banner and no Google code, and the main bundle has no gtag loader.

**No-ID build (2)**
- no banner, dataLayer, request or cookie
- the dialog shows analytics as not used

**Hire a Developer and admin (7)**
- all three engagement options preselect the form from their buttons and from the URL; unknown values are ignored
- technology checkboxes toggle on and off
- the email fallback is pre-filled with every answer
- answers are kept after a failed submission
- no promise of developer availability on the page
- the two engagement pages keep separate canonicals, titles and descriptions (engineering support: capacity; Hire: developers, teams and projects)
- the admin Enquiries tab shows a `hire-developers` enquiry with company, email, phone, service and every answer (read mocked)

The existing Hire form tests still cover:
- required fields
- the success payload through the existing `contact_submissions` insert (service, status, company, phone, every answer)
- the failure state
- the bot timing check

## V3.2 addendum: Hire a Developer (3 December 2026)

Covers the new `/hire-developers` page, its navigation and its enquiry form. Status is unchanged: ready for staging validation, **not** for production. Nothing was deployed and no database, policy or migration was changed (`git diff` shows no change under `supabase/`).

### Commands (all run on the final code unless stated)

| Command | Result |
|---|---|
| `npm run typecheck` | Pass, 0 errors |
| `npm run lint` | Pass, 0 errors, 1 warning (pre-existing, `AdminDashboard.tsx`) |
| `npm run build` | Pass. New route chunk `HireDevelopers` 21.2 kB (7.0 kB gzip). Main JS 221.8 kB (72.3 kB gzip). Sitemap now 41 URLs |
| `npm run test:db` | **30/30 pass** |
| `npm run qa` (full) | 352 page checks at 8 widths (the new page included), **0 overflow**, 0 console errors, every page has one `h1`, 0 images without alt, 0 SEO issues, 62 links with 0 broken, 36 axe scans (the new page at both widths) with **0 violations**, **87/87 interactions pass** |
| `npm run visual-review` | 54 screenshots, including `hire-developers` at 1440, 768 and 390 px; reviewed |
| Name scan (all confidential names) | **0 files** |
| Lighthouse `/hire-developers` (local preview) | Mobile 96/100/100/100 in all three runs, LCP 2.5 s, CLS 0. Desktop 100/100/100/100, LCP 0.6 s |

The screenshot review found one layout issue after the full QA run: at 768 px the "Full technology list" link wrapped onto three lines beside the section intro. It was fixed with `whitespace-nowrap` (one class). After the fix the page was re-checked at all 8 widths (0 overflow) and with axe at 390 and 1440 px (0 violations), typecheck and lint were re-run, and `visual-review` was re-run. The full QA suite was not repeated for this one-class change.

`smallTargets` (an informational count, not a pass/fail check) reports 11 on `/hire-developers` at 390 px: the 10 skill checkboxes are 16 px, but each sits inside a 44 px-tall label that toggles it, so the actual tap target is the label.

### Tests added (16; none removed or weakened)

- Book a consultation remains the only header CTA, and no Hire link appears in the header with menus closed
- "Hire a developer" is in the Services mega-menu under "Support and extend" and is not a top-level item; the link opens the page
- three engagement options with the requested names
- all ten named technologies are shown
- process, developer selection, onboarding, communication and delivery sections are present
- no guarantee, certification, "within 24/48 hours", risk-free or replacement wording on the page
- SEO title, 70–165 character description, canonical `https://prifabit.com/hire-developers`, `Service` structured data with three offers, and breadcrumbs
- an engagement option CTA preselects the form
- empty submit shows inline errors for every required field, linked with `aria-describedby`
- all requested fields are present (role, skills, number of developers, experience, duration, expected start date, budget, contact details)
- backend failure shows the error with the email fallback
- success: the payload goes to the existing `contact_submissions` insert with `service = "hire-developers"`, status `new`, company, phone and every structured answer in the message
- a submission within 2.5 s of load is dropped (bot signal)
- the page is linked from the Services "Support and extend" group, the homepage (two places), the engineering support page and the footer
- mobile: the accordion link opens the page with no horizontal overflow

Two existing homepage CTAs now point to the new page (hero slide 4 and the third contact path). The existing test "all 8 slide CTAs resolve" covers the changed slide link and still passes.

## V3.2 results (3 December 2026)

This section covers the V3.2 refinement (navigation, logo component, standard CTAs, page polish and homepage prerendering). The V3.1 and V3 sections below are kept for reference; where they differ, this section is current. Status is unchanged: ready for staging validation, **not** for production.

### Commands (all run in this pass, on the final code)

| Command | Result |
|---|---|
| `npm ci` | Pass (exit 0). 296 packages added from the lockfile. No dependency added, removed or upgraded (`package.json` changed only in the `build` script) |
| `npm run typecheck` | Pass, 0 errors |
| `npm run lint` | Pass, 0 errors, 1 warning (pre-existing `react-hooks/exhaustive-deps` in `AdminDashboard.tsx`) |
| `npm run build` | Pass. Client build, server build and prerender. Main JS 221.4 kB (72.2 kB gzip), up from 213.7 kB (70.1 kB) in V3.1 for the menus, the logo component and hydration. CSS 57.8 kB (10.7 kB gzip). "Prerendered / (94 KB HTML); SPA shell written to dist/app.html" |
| `npm run test:db` | **30/30 pass** (PGlite; migration files unchanged) |
| `npm run qa` (full, final build) | 344 page checks at 8 widths, **0 overflow**, 0 console errors, every page has one `h1`, 0 images without alt, 0 SEO issues, 58 links with 0 broken, 34 axe scans with **0 violations**, **71/71 interactions pass** |
| `npm run visual-review` | 51 screenshots (1440, 768 and 390 px, plus open menus) written to `screenshots/visual-review/` and reviewed |
| `npm audit` | Unchanged: 17 (2 low, 12 moderate, 3 high). No dependency changed in V3.2 |
| Name scan (case-insensitive, all confidential names) over `src`, `public`, `docs`, `.claude`, `content`, `scripts`, `supabase`, `dist` | **0 files** |

The first full QA run in this pass found **one accessibility issue** on every page: axe `label-content-name-mismatch` (2 nodes per page). The header and footer logo links are named "PriFab IT Solutions home", but the text wordmark inside them read as "PriFabIT Solutions" because its two words were separate elements with no space between them. A space was added, a spot check on three pages at both widths showed 0 violations, and the full run was repeated on the final build, with the results above.

No test was removed, skipped or weakened. Eighteen tests were added:
- the prerendered homepage hydrates without errors (console and page errors checked)
- the Services, Solutions, Products and Company menus open
- ArrowDown moves focus to the first menu link; Escape closes the menu and returns focus to its button
- the brand slot is present in the header and links home (desktop and mobile)
- the header's Book a consultation goes to `/contact?service=consultation`, and that option is preselected
- all 34 menu links resolve, including anchors
- the header height is the same on five pages
- the VanSales and Merchandising demo CTAs have the standard labels and destinations, and the Merchandising preset is selected
- the Products hero overview is captioned as illustrative and hidden from assistive technology
- Discuss a software project and the footer consultation button link correctly, and the software project preset is selected
- the not-found page offers Contact PriFab
- the raw HTML for `/` contains the H1, exactly one title and exactly one description
- `/services`, `/products` and `/contact` are served the empty SPA shell
- the mobile accordion expands a section and its links navigate

### Lighthouse (Lighthouse 12, local `vite preview`, Supabase blocked, final build)

Mobile was run three times per page; the table shows the median run, with the range in brackets.

| Page | Mobile P/A/BP/SEO | Mobile LCP / CLS | Desktop P/A/BP/SEO | Desktop LCP / CLS | V3.1 mobile P / LCP |
|---|---|---|---|---|---|
| `/` | 99/100/100/100 (95–99) | **2.0 s** (1.9–2.7) / 0 | 100/100/100/100 | 0.5 s / 0 | 92 / 3.3 s |
| `/services` | 95/100/100/100 | 2.6 s (2.6–2.7) / 0 | 100/100/100/100 | 0.6 s / 0 | 97 / 2.5 s |
| `/solutions` | 95/100/100/100 | 2.7 s / 0 | 100/100/100/100 | 0.6 s / 0 | 96 / 2.5 s |
| `/products` | 96/100/100/100 (95–96) | 2.5 s (2.5–2.6) / 0 | 100/100/100/100 | 0.5 s / 0 | 94 / 2.9 s |
| `/contact` | 96/100/100/100 | 2.3 s (2.3–2.4) / 0 | 100/100/100/100 | 0.5 s / 0 | 98 / 2.2 s |

Homepage mobile LCP, step by step (Lighthouse mobile, local preview):

| State | Runs | Performance | LCP | FCP |
|---|---|---|---|---|
| V3.2 menus and hero, client-rendered | 2 | 89–90 | 3.3 s | 2.3 s |
| + homepage prerendered at build time | 5 | 98 in 4 runs, 91 in 1 | 2.0 s in 4 runs, 3.1 s in 1 | 2.0 s in 4 runs, 2.4 s in 1 |
| + body fonts preloaded | 5 | 99 in every run | 2.0 s | 1.5 s |
| Final build (table above) | 3 | 99, 95, 99 | 2.0, 2.7, 1.9 s | 1.5, 2.0, 1.6 s |

Notes, stated plainly:
- **The homepage improvement is measured, and it comes from prerendering.** The browser now receives the hero HTML and can paint it before the JavaScript runs. CLS stayed at 0.
- `/services` and `/solutions` mobile LCP is 0.1–0.2 s slower than in V3.1, and `/contact` 0.1 s slower. These pages are still client-rendered, and the main bundle is 2 kB (gzip) larger. `/products` is 0.4 s faster. These differences are within normal run-to-run variation on a local machine; they were not investigated further.
- All numbers are from a local preview with simulated throttling. Re-measure on the real host after deployment.

### Prerendering: what to check on the host

- `/` must serve `dist/index.html` (the prerendered page). Every other route must fall back to **`/app.html`** (the empty shell), not to `index.html`. `netlify.toml`, `public/_redirects` and `public/.htaccess` are updated. Another host needs the same rule.
- If the fallback is left pointing at `index.html`, other routes still work, but visitors briefly see the homepage before their page renders.
- The QA test "Prerender: other routes are served the empty SPA shell" checks this against the preview server, which uses the same rule.

### Logo restore check

Setting `logo: { light: PREVIOUS_PNG_LOGO, dark: null }` was tested on a copy of the code: it typechecks, the PNG shows at 144 × 40 px in the header at 1440 px and 115 × 32 px at 390 px (proportions kept), the header stays the same height, and the footer shows it on a white plate. The repository keeps the text wordmark.

## V3.1 results (3 December 2026)

This section covers the V3.1 visual refinement. Sections 0 to 10 below are the V3 results and are kept for reference; where they differ, this section is current. Status is unchanged: ready for staging validation, **not** for production.

### Commands (all run in this pass, on the final code)

| Command | Result |
|---|---|
| `npm ci` | Pass (exit 0). 296 packages added from the lockfile |
| `npm run typecheck` | Pass, 0 errors |
| `npm run lint` | Pass, 0 errors, 1 warning (pre-existing `react-hooks/exhaustive-deps` in `AdminDashboard.tsx`) |
| `npm run build` | Pass. Main JS 213.7 kB (70.1 kB gzip), CSS 56.0 kB (10.4 kB gzip) |
| `npm run test:db` | **30/30 pass** (PGlite; migration files unchanged) |
| `npm run qa` (full, final build) | 344 page checks at 8 widths, **0 overflow**, 0 console errors, every page has one `h1`, 0 images without alt, 0 SEO issues, 57 links with 0 broken, 34 axe scans with **0 violations**, **53/53 interactions pass** |
| `npm run visual-review` | 29 screenshots written to `screenshots/visual-review/` and inspected |
| `npm audit` | Unchanged from V3: 17 (2 low, 12 moderate, 3 high). `--omit=dev`: 2 in react-router 6, fixed only in v7 (a major upgrade, not done). The new font package adds none |
| Name scan (case-insensitive, all confidential names) over `src`, `public`, `docs`, `.claude`, `content`, `scripts`, `supabase`, `dist` | **0 files** |

The first full QA run in this pass found **one failure**: the homepage was 9 px too wide at 360 px. It was fixed (see `VISUAL_REVIEW_REPORT.md` issue 7). The full run was then repeated on the final build, with the results above. No test was removed, skipped or weakened. Two were updated for the new design: the first slide's expected headline, and the Solutions check now asserts the seven expected IDs instead of counting `section[id]`. Eight tests were added:
- one visible H1 of at least 36 px, outside the carousel
- distinct slide `h2`s
- seven delivery stages
- 10 principal services, with the three engagement models inside engineering support
- the Solutions overview links to all seven areas
- the sales and distribution section links to both products and their demo forms
- the product showcases have a labelled illustrative preview, a workflow and a demo CTA
- the VanSales demo CTA wording

### Lighthouse (Lighthouse 12, local `vite preview`, Supabase blocked)

| Page | Mobile P/A/BP/SEO | Mobile LCP / CLS | Desktop P/A/BP/SEO | Desktop LCP / CLS | V3 mobile P / LCP |
|---|---|---|---|---|---|
| `/` | 92/100/100/100 | 3.3 s / 0 | 99/100/100/100 | 0.9 s / 0 | 92 / 3.1 s |
| `/services` | 97/100/100/100 | 2.5 s / 0.024 | 100/100/100/100 | 0.6 s / 0 | 95 / 2.7 s |
| `/solutions` | 96/100/100/100 | 2.5 s / 0 | 100/100/100/100 | 0.6 s / 0 | 96 / 2.4 s |
| `/products` | 94/100/100/100 | 2.9 s / 0 | 100/100/100/100 | 0.5 s / 0 | 98 / 2.1 s |
| `/contact` | 98/100/100/100 | 2.2 s / 0 | 100/100/100/100 | 0.6 s / 0 | 97 / 2.4 s |

Notes, stated plainly:
- The homepage row is from the final build. The other four rows were measured before the final 360 px fix, which changed only a few hero utility classes in the shared CSS.
- **Self-hosting the font did not produce a measurable LCP improvement.** The Google Fonts request is no longer render-blocking, but the home mobile LCP is 3.3 s against 3.1 s in V3, within run-to-run variation. The LCP element is now hero text (the H1 or lede); render delay comes from client-side rendering of the JavaScript bundle on a throttled connection.
- `/products` mobile is slower than in V3 (2.9 s against 2.1 s). The page now carries the two showcases and their illustrative previews.
- **A chunk preload was tried and reverted.** Preloading the homepage chunk and its imports gave home mobile LCPs of 2.9, 3.2 and 3.0 s, but made every other page slower (contact 2.8 s, products 3.3 s, services 2.8 s, solutions 3.2 s), so it was removed.
- Prerendering remains the recommended next step for mobile LCP. Re-measure on the real host.

## 0. Corrections to the V2 QA report

| V2 statement | Correction |
|---|---|
| "Missing meta description 0; outside 70–165 characters 0" | **Inaccurate.** Every page carried two description tags: the static one in `index.html` and the per-page one from Helmet. The V2 script read only the first, static, tag. V3 fixes the duplicate (`data-rh="true"`). The script now reads the last tag and flags any count other than 1 |
| "Interaction tests 15/15", presented as covering security | They included **no admin authentication tests**. The admin client failed open on RPC errors and could be bypassed (see `SECURITY_REMEDIATION_REPORT.md`) |
| "Blog: article renders sanitised content" | It tested a bundled legacy article that is no longer published. Replaced with tests against mocked Supabase rows |
| Supabase | Unchanged: still **not verified against any real project** |

## 1. Commands and results (all run in this pass)

| Command | Result |
|---|---|
| `npm ci` | Pass. Clean install from the lockfile |
| `npm run typecheck` | **0 errors** |
| `npm run lint` | **0 errors, 1 warning.** The warning is pre-existing: `react-hooks/exhaustive-deps` in `AdminDashboard.tsx`, an intentional mount-only load |
| `npm run build` | **Pass.** The sitemap has 40 URLs, with blog slugs no longer listed. Main JS is 213.6 kB (69.9 kB gzip) and CSS 51.7 kB; every page is lazy-loaded. The committed blog change had broken this build script with a stale variable; this build found it and it was fixed |
| `npm run test:db` (PGlite migration tests) | **30/30 pass** |
| `npm run qa` (full) | 344 page checks, 57 links, 34 axe scans, 45/45 interactions. Details are in sections 2 to 5. The last full run came before six meta descriptions were shortened; see section 3 |
| `npm audit --omit=dev` | 2 advisories in react-router 6 (1 high, 1 moderate). They are fixed only in v7, a major upgrade, which was not done |
| `npm audit` (all) | 17 (2 low, 12 moderate, 3 high), mostly in dev tooling |

## 2. Routes, responsive layout and console

The run covered 40 sitemap routes plus `/admin/login`, a 404 URL and a filtered case study URL. Widths: **360, 390, 430, 768, 1024, 1280, 1440 and 1920 px**.

| Check | Result |
|---|---|
| Page loads | **344** |
| Horizontal overflow | **0.** The first V3 run found overflow on `/products` at 360 px (+46 px) and 390 px (+16 px): the long "Request a Merchandising Solution demo" button did not wrap. Fixed, then re-run clean |
| Console errors (excluding blocked placeholder Supabase and GA requests) | **0** |
| Pages without exactly one `h1` | **0.** The carousel has one fixed `h1`; slide headlines are `h2` |
| Images without `alt` | **0** |

## 3. SEO

| Check | Result |
|---|---|
| Duplicate titles | **0** |
| Description tags per page | **1 on every route.** Re-checked on all 42 routes after the final edits |
| Description length outside 70–165 characters | **0 after the final edits.** The full run flagged six pages: `/`, `/about` and `/industries` (too long), `/terms` and the 404 page (too short), and `/admin/login` (missing). All six were fixed, then re-checked with a targeted script on all 42 routes |
| Missing canonical (public pages) | **0** |
| Invalid JSON-LD | **0** |
| Internal links | 57 unique, **0 broken** |
| Blog JSON-LD author | Organization unless the author is approved (tested) |

Limitation: the site renders on the client. Prerendering is still recommended.

## 4. Accessibility

axe-core scans (WCAG 2.0, 2.1 and 2.2 A/AA tags) ran on 17 key pages, including `/`, `/solutions` and the new UI/UX service page. Each page was scanned at 1440 and 390 px with reduced motion. Result: **0 violations.**

Carousel accessibility, all automated:
- `aria-roledescription` on the carousel and on each slide
- hidden slides are `aria-hidden` and `inert`
- the active slide picker is marked `aria-current`
- arrow keys change slides
- every control is at least 44 px
- the live region is polite only when autoplay is off

Not done: screen-reader testing with NVDA, JAWS or VoiceOver, and testing on physical devices.

## 5. Interaction tests: 45/45 passed

**Forms (8)**
- contact form validation
- invalid email rejected
- backend failure shows an email fallback
- success state and payload
- submissions within 2.5 s are dropped (bot signal)
- `?service=` preset
- hiring form validation
- hiring form success and payload

**Case studies and navigation (6)**
- case study filter
- discontinued status shown
- 40s → 5s result shown
- services menu closes with Escape
- skip link is the first Tab stop
- mobile menu

**Carousel (9)**
- 4 slides, with the first visible on load
- hidden slides are inert
- next, previous and wrap-around
- slide picker and arrow keys
- `aria-current` on the active picker
- autoplay advances after 7 s and pauses while hovered
- the pause button stops autoplay
- reduced motion disables autoplay
- all 8 slide CTAs resolve, including the `#models` anchor

**Products and solutions (4)**
- homepage products section with the VanSales demo CTA
- product demo preset on the contact form
- VanSales and Merchandising Solution anchors
- 7 solution areas

**Blog (5)**
- backend unavailable shows the unavailable state and no legacy posts
- the query sends `published=eq.true` and the seeded example is hidden
- an unapproved author is shown as the company, the JSON-LD author is Organization, and a script in the content does not run
- a seeded slug is not shown
- nothing is written to localStorage

**Admin authentication (13)**
- Listed in `SECURITY_REMEDIATION_REPORT.md` section 2.
- Covers a valid admin, a non-admin, sign-out, an unauthenticated visitor, an RPC 500, a network failure, `null` and `"true"` responses, an expired session, an existing session on `/admin/login`, a failed login followed by typing, and valid non-admin and admin logins.
- These tests found a real hang in the new role check, which was fixed.

All 45 were re-run after the final code edits, and all pass.

## 6. Lighthouse (measured on the final build, local preview)

Lighthouse 12, with default mobile throttling and the desktop preset. Supabase requests were blocked.

| Page | Mobile P/A/BP/SEO | Mobile LCP / CLS | Desktop P/A/BP/SEO | Desktop CLS |
|---|---|---|---|---|
| `/` (carousel) | 92/100/100/100 | 3.1 s / 0 | 99/100/100/100 | 0 |
| `/services` | 95/100/100/100 | 2.7 s / 0.024 | 100/100/100/100 | 0 |
| `/solutions` | 96/100/100/100 | 2.4 s / 0 | 100/100/100/100 | 0.001 |
| `/products` | 98/100/100/100 | 2.1 s / 0 | 100/100/100/100 | 0 |
| `/contact` | 97/100/100/100 | 2.4 s / 0 | 100/100/100/100 | 0.02 |

Home mobile LCP rose from 2.7 s in V2 to 3.1 s, with the carousel and a longer page. Re-measure on the real host.

## 7. Security verification

| Check | Result |
|---|---|
| Secrets in the repo or bundle | None. Only the Supabase URL and anon key are read from env. `.env.local` is git-ignored and excluded from the zip |
| Real client, partner or project names in `src/`, `public/`, `dist/`, `docs/`, `.claude/`, `content/`, `scripts/` and `supabase/` | **0 matches** for every name in the confidential register (re-run in V3) |
| Admin client | Fails closed. 13 browser scenarios pass |
| Admin RLS | **Still vulnerable in the live schema.** The fix is written and tested locally, but **not applied** |
| Enquiry abuse controls | Written and tested locally, but **not applied.** Concurrency is untested; staging step 8 covers it |
| Blog HTML | Sanitised with DOMPurify. A script in post content does not execute (tested) |
| Headers | X-Frame-Options, nosniff, Referrer-Policy and Permissions-Policy are set. CSP is report-only |

## 8. Repositioning checks

**Acceptance test (first-time visitor).** At 390, 1024 and 1440 px, the first screen shows:
- the company line "software development, digital solutions and IT services"
- the headline "Custom software, enterprise apps and digital products."
- a body text that mentions PriFab's own products

Flexible engineering is the fourth slide, and engineering support is listed last among the services. Screenshots: `screenshots/desktop-home.png` and `screenshots/mobile-home.png`.

**Repetitive-phrase sweep in `src/`** (lines matching, case-insensitive, V2 → V3):

| Phrase | V2 | V3 |
|---|---|---|
| hire dedicated | 11 | 0 |
| dedicated engineer | 17 | 3 (case study engagement facts) |
| dedicated developer | 14 | 2 |
| staff augmentation | 27 | 11 (service name, page and form value) |
| dedicated team | 9 | 4 (service name) |
| IT outsourcing | 7 | 4 (service page) |
| dedicated resources, hire developers, resource augmentation | 0 | 0 |

## 9. Production blockers

**V3.2.3:** the current, complete list is in `V3.2.3_REMEDIATION_REPORT.md`, section 10. The staging steps are now in `SUPABASE_STAGING_VALIDATION_PLAN.md`. The list below is kept from V3 for reference.

1. Apply the Supabase migration on **staging**, following `SECURITY_REMEDIATION_REPORT.md` section 5:
   - disable sign-ups
   - add the admin IDs
   - run the permission and enquiry tests, including the concurrency test and the IP header check
2. Submit real contact and hiring forms on staging, and confirm the rows appear in the admin dashboard.
3. Get owner approval of the content register, especially:
   - D4: the product name (VanSales, Elite VanSales or VanSales AI)
   - C3: whether Cloud and Application Modernisation is genuinely offered
   - D7: real product screenshots to replace the illustrative previews
   - B5 and B12: delivery claims, which now lead the site
   - C5 to C7: the new services and positioning
   - G1 to G3: the blog
4. Run the database cleanup for the seeded blog posts, after owner approval.
5. Get legal review of the Privacy Policy, the Terms, GA4 consent for UK and EU visitors, and the "PriFab engineers" wording in case studies.
6. Apply the production migration only with written approval. Then set the deployment secrets, and enforce the CSP after reviewing its reports.
7. V3.2: configure the host to fall back to `/app.html` for every route except `/` (see "Prerendering: what to check on the host"), and decide the logo (register H1).

Recommended:
- Turnstile with an Edge Function for the forms
- React Router 7
- prerendering (done for the homepage in V3.2; other pages could follow the same approach)
- re-run Lighthouse on the real host

## 10. Screenshots

`npm run qa` writes full-page screenshots of 17 key pages at 390 and 1440 px, plus the open mobile menu, to `qa-output/screenshots/`. Copies are delivered with the zip.

V3.1: `npm run visual-review` writes the 29 review screenshots listed in `VISUAL_REVIEW_REPORT.md` section 5 to `screenshots/visual-review/`. They are committed.

V3.2: `npm run visual-review` now writes 51 screenshots (1440, 768 and 390 px, plus the open desktop menus and the mobile accordion), listed in `VISUAL_REVIEW_REPORT.md`. They are committed.
