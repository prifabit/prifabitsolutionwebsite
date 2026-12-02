# PriFab website: final QA report

Date: 2 December 2026. Environment: production build (`npm run build`) served by `vite preview` on localhost, headless Google Chrome (Linux) driven by Playwright. Supabase was pointed at a placeholder URL and all requests to it were intercepted, so no real database was contacted. **Nothing has been deployed.**

## Recommendation

**READY FOR FINAL OWNER REVIEW.** It is **not ready for production** until the blockers in section 9 are cleared. The most important blocker is applying the Supabase hardening migration (P0-1/P0-3).

## 1. Commands and results

| Command | Result |
|---|---|
| `npx tsc -p tsconfig.app.json --noEmit` (`npm run typecheck`) | **0 errors** (baseline: 39) |
| `npx eslint .` (`npm run lint`) | **0 errors, 1 warning** (pre-existing `react-hooks/exhaustive-deps` in `AdminDashboard.tsx`, intentional mount-only load) |
| `npm run build` | **Pass.** Sitemap generated (50 URLs). Main JS 219.6 kB (71.7 kB gzip); CSS 56 kB (10.4 kB gzip); every page lazy-loaded |
| `npm run qa` (`scripts/qa.mjs`) | See sections 2 to 5. Full output in `qa-output/qa-report.json` (git-ignored) |
| `npm audit --omit=dev` | 2 advisories in production deps: `react-router` 6 (high) and `react-router-dom` (moderate), fixed only in v7 (major). Not exploitable as used (no SSR, no user-controlled navigation targets). Upgrade recommended |
| `npm audit` (all) | 17 remaining, mostly dev tooling (eslint plugins, vite dev server, brace-expansion via tooling). `npm audit fix` (non-breaking) applied |

## 2. Routes, responsive layout and console

53 sitemap routes, plus `/admin/login`, a 404 URL and a filtered case study URL, at **360, 390, 430, 768, 1024, 1280, 1440 and 1920 px**:

| Check | Result |
|---|---|
| Page loads | **424** |
| Horizontal overflow | **0** |
| Console errors (excluding blocked placeholder Supabase/GA requests) | **0** |
| Pages without exactly one `h1` | 0 public pages. `/admin/login` had none; fixed after the run (now `h1`) |
| Images without `alt` | **0** |

## 3. SEO

Checked at 1440 px on every route:

| Check | Result |
|---|---|
| Duplicate titles | **0** |
| Missing meta description | **0** |
| Description outside 70–165 characters | **0** |
| Missing canonical (public pages) | **0** |
| Invalid JSON-LD | **0** (types: Organization, WebSite, BreadcrumbList, Service, CollectionPage, Article, BlogPosting, ContactPage) |
| Internal links checked | 62 unique, **0 broken** |
| `robots.txt` | Allows all, disallows `/admin`, references sitemap |
| Admin routes | `noindex` |

Limitation: the site renders on the client. Google renders JavaScript, but other crawlers and social previews see the `index.html` defaults. Prerendering is recommended (P2).

## 4. Accessibility

`@axe-core/playwright` with the wcag2a, wcag2aa, wcag21a, wcag21aa and wcag22aa tags, on 16 key pages at 1440 px and 390 px (32 scans, reduced motion):

**0 violations.** The first run found contrast, label-name, link-name and scrollable-region issues, which were fixed and then re-tested.

Manual and keyboard checks (automated in the interaction tests):
- the skip link is the first Tab stop
- the services menu closes with Escape
- form errors are linked with `aria-describedby`
- the visible focus outline is defined globally

Not done: screen-reader testing with NVDA, JAWS or VoiceOver, and testing on physical devices.

## 5. Interaction tests (15/15 passed)

1. Contact: empty submit shows inline errors linked to fields
2. Contact: invalid email rejected
3. Contact: backend failure shows an error with an email fallback
4. Contact: success state and correct payload (`status: 'new'`)
5. Contact: a submission within 2.5 s of load is dropped (bot signal)
6. Contact: `?service=` preselects the option
7. Hiring: empty submit shows validation
8. Hiring: success and structured payload
9. Case studies: 13 listed, the filter narrows to 2 and updates the URL
10. Case study: discontinued status shown on the pension fund dashboard
11. Case study: 40s → 5s result shown
12. Header: services menu opens and closes with Escape
13. Keyboard: the first Tab reaches the skip link
14. Blog: article renders sanitised content
15. Mobile: menu opens, navigates and closes

After the run, the privacy-policy links in both forms were changed from `<a>` to router `<Link>`. Re-checked: the link navigates to `/privacy-policy`, and axe is clean on `/contact` and `/staff-augmentation`.

## 6. Lighthouse (measured)

Lighthouse 12, local production build (not the live host), default mobile throttling and the desktop preset:

| Page | Mobile P / A / BP / SEO | Mobile LCP / CLS | Desktop P / A / BP / SEO |
|---|---|---|---|
| `/` | 94 / 100 / 100 / 100 | 2.7 s / 0.008 | 100 / 100 / 100 / 100 |
| `/staff-augmentation` | 94 / 100 / 100 / 100 | 2.7 s / 0 | 100 / 100 / 100 / 100 |
| `/case-studies` | 95 / 100 / 100 / 100 | 2.6 s / 0 | 100 / 100 / 100 / 100 |
| `/case-studies/enterprise-analytics-performance` | 95 / 100 / 100 / 100 | 2.7 s / 0 | 100 / 100 / 100 / 100 |
| `/contact` | 97 / 100 / 100 / 100 | 2.3 s / 0 | 100 / 100 / 100 / 100 |

Before the CLS fix, desktop performance was 83–88 (CLS 0.32). Re-measure on the deployed host, where TLS, CDN, GA4 and real Supabase calls will change the numbers.

## 7. Security verification

| Check | Result |
|---|---|
| Secrets in repo or bundle | None. Only `VITE_SUPABASE_URL` and the anon key via env. No service-role key referenced anywhere |
| Real client, partner or project names in `src/`, `public/`, `dist/`, `docs/`, `.claude/` | **0 matches** (searched all 15 names) |
| Blog HTML rendering | Sanitised with DOMPurify. Script, iframe, event-handler and style attributes removed |
| Admin RLS | **Vulnerable in the current live schema** (any authenticated user). Fix written in `supabase/migrations/20261202120000_harden_admin_and_enquiries.sql`, **not applied** |
| Enquiry insert | Constraints, forced status and rate limits written in the same migration, **not applied**. Client-side honeypot and timing check active |
| Headers | X-Frame-Options, nosniff, Referrer-Policy and Permissions-Policy present. CSP added in report-only mode |

## 8. Supabase verification status

**Not verified against the live project.** No credentials were available, and the brief forbids touching production data. To verify on staging:
- Confirm that `contact_submissions` and `blog_posts.published` exist as in the migrations.
- Apply the hardening migration.
- Insert admin ids into `admin_users` and disable public sign-ups.
- Then test:
  1. A new non-admin account cannot select from `contact_submissions` or update `blog_posts`.
  2. An admin can.
  3. Anon inserts succeed with `status='new'` and fail with any other status.
  4. A fourth enquiry from the same email within an hour is rejected.
  5. The site's contact and hiring forms show success, and the row appears in Admin → Enquiries.

## 9. Production deployment blockers

1. **Apply the Supabase hardening migration** on staging, then production, and disable e-mail sign-ups (P0-1, P0-3).
2. Run one real enquiry on each form against staging and confirm it appears in the admin dashboard.
3. Get owner confirmation of the items in `CONTENT_VERIFICATION_REGISTER.md` (company facts, delivery promises, products, roles).
4. Get legal review of the Privacy Policy, the Terms, and the GA4 consent position for UK and EU visitors.
5. Decide on case study name approvals. The site can launch anonymised.
6. Set the `VITE_*` secrets in GitHub Actions / Netlify. Check the CSP report-only console on staging, then enforce it.

Recommended soon after launch (not blockers):
- Upgrade to React Router 7.
- Add prerendering.
- Add Turnstile verification through an Edge Function.
- Supply an SVG logo.
- Wire email notifications server-side.

## 10. Screenshots

Full-page screenshots of 16 key pages at 390 px (mobile) and 1440 px (desktop), plus the open mobile menu. They are in `qa-output/screenshots/` when `npm run qa` runs, and copies are delivered alongside the zip.
