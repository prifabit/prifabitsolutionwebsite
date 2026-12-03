# PriFab website: professional audit (Phase A)

> **V3 note (3 December 2026).** An independent audit found errors in the follow-up reports, not in this audit's findings. The admin fallback was described as safe when it failed open. Stock image URLs were said to be removed when they remained in source and seed data. Supabase hardening was written but never applied. See `PROFESSIONAL_WEBSITE_REMEDIATION.md` section 0 and `SECURITY_REMEDIATION_REPORT.md`. The homepage structure recommended below (8 sections, outsourcing first) was replaced in V3 by an IT services and software-first structure, at the owner's request.

> **V3.1 note (3 December 2026).** A visual refinement pass followed: a prominent homepage H1, distinct hero slides, one engineering support service in place of three staffing cards, problem-first Solutions, and full VanSales and Merchandising showcases. See `VISUAL_REVIEW_REPORT.md` and `PROFESSIONAL_WEBSITE_REMEDIATION.md` section 00.

Date: 2 December 2026. Auditor: Claude (acting as the multidisciplinary review team in the brief).
Scope: the supplied repository at three points in Git history:

| Commit | State |
|---|---|
| `70c6c01` | Original site as supplied |
| `58f5952` | Previous redesign pass (redesign v1, delivered earlier the same day) |
| `HEAD` | This pass. See `PROFESSIONAL_WEBSITE_REMEDIATION.md` |

Earlier reports (`DEPLOYMENT_READY_REPORT.md`, `TESTING_GUIDE.md`, `DEPLOYMENT_CHECKLIST.md`) were treated as claims to verify. **The original "deployment ready" claim does not hold.** The original build had 39 TypeScript errors and 7 ESLint errors. The contact form stored nothing. Stock photos were shown as client logos. Several claims were unverified. Admin access was open to any registered user (P0-1 below).

---

## 1. Architecture

- **Stack:** React 18, TypeScript and Vite 5 single-page app, with Tailwind 3, React Router 6 (BrowserRouter, all routes lazy-loaded), react-helmet-async, react-ga4 and lucide-react.
- **Data:** Supabase (`@supabase/supabase-js`), anon key in `VITE_*` env vars.
  - **Tables:** `blog_posts`, `job_postings`, `clients`, `social_media`, `contact_submissions`, `admins` (unused for auth).
  - **Auth:** Supabase email and password. `/admin` is a client-side dashboard.
- **Content sources:**
  - Case studies, services and technologies: static TypeScript in `src/data/`.
  - Blog: Supabase, then the admin's `localStorage`, then built-in articles.
  - Jobs: Supabase only.
- **Deploy:** GitHub Actions FTP to Hostinger (`.github/workflows/deploy.yml`). `netlify.toml` is also present. SPA fallback comes from `public/_redirects` and `.htaccess`.
- **SEO:**
  - Per-route `<Seo>` (Helmet) with JSON-LD.
  - Build-time `sitemap.xml` (50 URLs) and `robots.txt`.
  - Client-side rendering only, with no prerendering.

## 2. Design assessment

| Area | Original | Redesign v1 | Verdict for this pass |
|---|---|---|---|
| Overall look | Gradients, glows, blur blobs, gradient text, stock imagery: generic template | Restrained editorial system, but with **serif display + tracked-uppercase mono eyebrows + 01/02/03 numbering + cream background**: a widely recognised "AI-generated editorial" pattern | Rework: sans-led enterprise system, no numbering or mono labels |
| Typography | Inconsistent sizes | Hero 72px over 5 lines; serif/sans/mono mix | Rework: one family (IBM Plex Sans), controlled scale, hero max 56px |
| Colour | Saturated blues and purples, unrelated to logo | Logo cyan and green, warm cream `paper` | Keep brand colours, change cream to a cool neutral, darken `leaf-700` for AA |
| Homepage | Slider, stock logos, inflated stats | 11 sections, several repetitive ("What we bring", "Why PriFab", staff band, onboarding, industries) | Restructure to the 8 sections in the brief |
| Components | Ad hoc | Good primitives (`PageHero`, `SectionHeading`, `CtaBand`, `ButtonLink`) | Keep; tokenise radius and shadow |
| Motion | Several animations | One rise on load, respects reduced motion | Keep |
| Imagery | Pexels stock photos | Illustrative CSS mock-ups labelled "Illustrative" plus Pexels blog thumbnails | Keep mock-ups (hidden from AT); remove hot-linked stock blog photos |

## 3. Page-by-page audit (state at `58f5952`)

Scores: 1 = poor, 3 = acceptable, 5 = strong. H = hierarchy, T = typography, C = content, S = spacing, R = responsive, N = navigation, A = CTA placement, X = accessibility, E = SEO, V = conversion.

| Page | H | T | C | S | R | N | A | X | E | V | Main issues | Priority |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Home | 3 | 2 | 3 | 3 | 4 | 4 | 3 | 3 | 4 | 3 | Oversized 5-line serif hero, generic headline ("move businesses forward"), 11 sections with overlapping messages, unconfirmed promises ("we replace them", "not shared across other clients", "first week"), unverified markets list | P1 |
| Services | 4 | 3 | 3 | 4 | 4 | 4 | 4 | 4 | 4 | 3 | Decorative group numbers; 12 services dilute positioning (data annotation, digital transformation) | P2 |
| Service detail (×11) | 4 | 3 | 3 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | "Exclusive allocation / working exclusively" promise; 0-padded step numbers | P1 (copy) |
| Staff augmentation | 4 | 3 | 3 | 4 | 4 | 4 | 4 | 3 | 4 | 4 | "Dedicated to one client", "approve every engineer", "first tickets in first week", "reply within one business day"; table scroll region not focusable | P1 |
| Technologies | 4 | 3 | 4 | 4 | 4 | 4 | 3 | 4 | 4 | 3 | Fine; documented-vs-offered marker is good practice | P3 |
| Industries | 4 | 3 | 4 | 4 | 4 | 4 | 3 | 4 | 4 | 3 | Decorative numbering | P3 |
| Case studies | 4 | 3 | 4 | 4 | 4 | 4 | 4 | 2 | 4 | 4 | Attribution type not shown per study; aria-label/visible-name mismatch on 13 image links; low-contrast mock-up labels | P1 |
| Case study detail (×13) | 4 | 3 | 4 | 4 | 4 | 4 | 4 | 3 | 4 | 4 | Section structure differs from brief; "dedicated engineering engagement" asserted without source; CTA built "Module Leaders" from role text | P1 |
| Products | 4 | 3 | 3 | 4 | 4 | 4 | 4 | 4 | 4 | 3 | Feature lists carried over from old site, unverified | Verify |
| Blog / post | 4 | 3 | 3 | 4 | 4 | 4 | 3 | 2 | 4 | 3 | Hot-linked stock photos; image links without names; **unsanitised HTML render** (P0-2) | P0/P1 |
| Careers | 4 | 3 | 3 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | "client teams in the UK, Europe, the Gulf" unverified | P2 |
| About | 3 | 3 | 3 | 4 | 4 | 4 | 3 | 4 | 4 | 3 | Slogan headings ("Three things, done properly"), numbered principles, "engineers stay dedicated to one client", "Founded in 2019" unverified | P2 |
| Contact | 4 | 3 | 3 | 4 | 4 | 4 | 5 | 4 | 4 | 4 | "Reply within one business day" promise; UK office address incomplete | P1 |
| Privacy / Terms | 4 | 4 | 3 | 4 | 4 | 4 | 3 | 4 | 4 | n/a | Drafts, need legal review | Legal |
| 404 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | n/a | Fine | n/a |
| Footer | 4 | 3 | 3 | 4 | 4 | 4 | 4 | 4 | n/a | n/a | "Businesses in the UK, US, UAE, Europe and India" unverified | P2 |
| Admin | 3 | 2 | 3 | 3 | 3 | 3 | n/a | 2 | noindex ok | n/a | Visually separate from public site (good). "Email config" tab collects an SMTP password, persists nothing and reports "saved successfully" (misleading) | P1 |

## 4. Content-quality issues

Every public string was reviewed and classified. The full list of retained claims is in `CONTENT_VERIFICATION_REGISTER.md`. Summary:

| Class | Examples |
|---|---|
| REMOVE | Inflated stats (50+ projects, 25+ clients, 20+ years) *(v1)*; stock-photo client logos *(v1)*; "40% sales efficiency" *(v1)*; "we replace them"; "not shared across other clients"; "first tickets in their first week"; markets list in footer, About and home; hot-linked stock blog photos |
| REWRITE | Home hero and section headings; About headings; staff augmentation "Hire in weeks, not months"; "Exclusive allocation"; case study engagement wording; reply-time promises; UK office address |
| VERIFY WITH OWNER | Founded 2019; contact email and phone variants; Dubai and UK offices; LinkedIn URL; client interviews before start; working-hours overlap; roles offered; product feature lists; data annotation and digital transformation services; blog article authorship |
| REQUIRES LEGAL REVIEW | Privacy Policy; Terms; publication of any client, partner or project name; use of "PriFab engineer" for contractors |
| KEEP | Case study facts (verified against both source documents, see `CASE_STUDY_ATTRIBUTION_STATUS.md`); service descriptions; technology map; engagement model explanations |

## 5. Technical issues

| ID | Issue | Priority |
|---|---|---|
| T-1 | `npm audit`: 3 high / 12 moderate advisories (mostly dev tooling: brace-expansion, eslint plugins, vite dev server; runtime: react-router 6 open-redirect and ReDoS advisories) | P2 |
| T-2 | Admin "Email config" is non-functional and misleading | P1 |
| T-3 | Homepage lazy chunk + 60vh loading fallback caused desktop CLS of 0.32 (footer pushed down) | P1 |
| T-4 | Spam protection was a honeypot only | P1 |
| T-5 | Blog list falls back to the admin's own `localStorage`; visitors only see Supabase or built-in posts (by design, but confusing for editors) | P3 |
| T-6 | Client-side rendering only: crawlers that do not run JS see an empty shell; link previews rely on `index.html` defaults | P2 |
| T-7 | No automated test suite in the repo | P2 |

## 6. Security issues

| ID | Issue | Evidence | Priority |
|---|---|---|---|
| **P0-1** | **Any authenticated user is treated as an admin.** `is_admin()` returns `auth.uid() IS NOT NULL`; all "manage" policies are `TO authenticated USING (true)`; enquiries are readable by any authenticated user. If e-mail sign-up is enabled (Supabase default), anyone can call `auth.signUp` with the public anon key and then read every enquiry (personal data) and edit blog, jobs and clients. | `supabase/migrations/20250704092917_bright_palace.sql`, `20250829074225_heavy_villa.sql` | **P0** |
| **P0-2** | **Stored XSS path.** Blog post HTML from Supabase was rendered with `dangerouslySetInnerHTML` without sanitising. Combined with P0-1, an anonymous attacker could inject script into public pages. | `src/pages/BlogPost.tsx` | **P0** |
| **P0-3** | **Enquiry insert unconstrained.** Anon can insert arbitrary sizes, set `status`, and flood the table; no rate limit. | migration policy `WITH CHECK (true)` | **P0** (data integrity / abuse) |
| P1-1 | Admin SMTP form invites entering a mailbox password into a client-side form | `EmailConfigForm.tsx` | P1 |
| P1-2 | Placeholder admin row with dummy bcrypt hash seeded ("password: prifab2024" comment) | first migration | P1 (hygiene; table unused for auth) |
| P2-1 | Basic security headers present, but no Content-Security-Policy | `.htaccess`, `netlify.toml` | P2 |
| OK | No service-role key or secrets in the repo or bundle; only the anon key via env | grep of `src/`, `dist/` | n/a |
| OK | `/admin` is `noindex` and disallowed in robots.txt | n/a | n/a |

## 7. SEO issues (state at v1)

- Unique titles, descriptions and canonicals on all routes, plus valid JSON-LD.
- Some descriptions were over 165 characters.
- The CSR-only rendering limits SEO (T-6).
- The blog OG image used hot-linked stock photos.
- No fake reviews or ratings. Organization schema contains only facts taken from the site.

## 8. Performance issues

- Main bundle 220 kB (72 kB gzip). Supabase (34 kB gzip) is split out and loaded only where needed.
- Fonts: 3 families including the serif Newsreader, which is now removed.
- Desktop CLS 0.32 on most pages (T-3).
- Third-party: Google Fonts, plus GA4 only when the env var is set.

## 9. Accessibility issues

axe-core (WCAG 2.0/2.1/2.2 A and AA tags) on 16 key pages × 2 viewports found these issues in the v1 state:

- color-contrast on mock-up labels and `leaf-700` text.
- label-content-name-mismatch on 13 case study image links.
- link-name on 13 blog image links.
- scrollable-region-focusable on the staff augmentation table.

Skip link, landmarks, one `h1` per page, form labels and error association were already in place.

## 10. Priority summary

| Priority | Count | Items |
|---|---|---|
| P0 | 3 | P0-1 admin RLS, P0-2 XSS, P0-3 enquiry abuse |
| P1 | 10 | Home structure and copy; unconfirmed promises (8 places); attribution per case study; staff augmentation copy; contact promise; admin email config; CLS; spam; a11y violations; services exclusivity copy |
| P2 | 7 | npm advisories; markets claims; CSR/prerender; security headers; About copy; services breadth; test suite |
| P3 | 3 | Industries numbering; technologies; blog storage behaviour |
