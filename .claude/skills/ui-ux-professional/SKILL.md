---
name: ui-ux-professional
description: PriFab website UI/UX standards. Read and follow this skill whenever implementing, reviewing, or modifying any PriFab website page, component, style, copy, form, or case study, before writing code or content.
---

# PriFab UI/UX professional standards

Mandatory: read and follow this skill whenever you implement, review or modify any PriFab website UI, UX or public content. If a request conflicts with these rules, say so and ask before breaking them.

The goal is a site that makes PriFab look credible, capable and worth contacting for a serious software or IT services engagement. The goal is not to look trendy.

## 1. Positioning (do not drift)

- Lead message (V3, owner brief): **an IT services, software development and digital solutions company**. It builds custom software, enterprise applications, web and mobile apps and digital products, and it develops its own products (VanSales, the Merchandising Solution, HRMS, CRM, billing, admissions).
- Outsourcing, staff augmentation and dedicated teams are **one complementary offering**, presented last in groupings and never as the headline. Do not repeat "dedicated", "hire" or "outsourcing" wording across sections. Prefer "engineering support" or "extend your team".
- Keep four journeys distinct: **Services** (what we build), **Solutions** (business problems), **Products** (PriFab's own software) and **Engineering support** (`/staff-augmentation`).
- Product names come from PriFab. Do not rename, remove or replace a product without written approval (see register D4).
- A first-time visitor should understand within seconds that PriFab builds software and business solutions, and also offers flexible engineering support.
- Never present PriFab as a freelancer marketplace, a generic website shop, a large multinational, or an AI company.
- Never invent company size, revenue, client counts, years, certifications, offices, partnerships, delivery capacity, testimonials, ratings, logos or screenshots.

## 2. Design philosophy

- Design for trust, clarity and conversion. Hierarchy comes from size, weight, spacing and alignment, not decoration.
- One restrained, consistent language across every page. Consistency beats variety.
- Every element must have a job. If you cannot say what a section, badge, icon or animation does for the visitor, remove it.
- Avoid the generic "AI-generated" look: no gradient blobs, glassmorphism, glowing borders, gradient text, floating shapes, emoji icons, rows of identical icon cards, tracked-uppercase monospace eyebrows, decorative 01/02/03 numbering, or slogans.
- Do not copy popular templates, or any competitor's text, layout, icons or section order. Reference sites are for information architecture only.
- **Carousels:** only the homepage hero. At most 4 slides. Every slide must be distinct and have its own CTAs. Stack the slides in one grid cell so the first slide renders immediately without layout shift. Include previous/next buttons, a slide picker, Left/Right arrow keys and a pause button. Autoplay must pause on hover and focus and be off under `prefers-reduced-motion`. Mark hidden slides `aria-hidden` and `inert`. One page `<h1>` that does not change with the slides.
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

- **Type:** IBM Plex Sans for everything (headings 600, body 400); IBM Plex Mono only inside illustrative UI mock-ups and code. Scale: `display-xl` (hero, one per page), `display-lg`, `display-md` (section titles), `display-sm` (card/sub-section titles), then `text-xl`, `text-lg`, base 16-17px, `text-sm`. Nothing smaller than 12px outside mock-ups. Body measure 60-75 characters.
- **Labels/eyebrows:** `.eyebrow` = sentence case, semibold, `brand-700`, 14px. No uppercase tracking.
- **Spacing:** Tailwind 4px scale; sections use `.section` (clamp 64-112px). Gutters via `.shell` (max 80rem).
- **Radius:** 4px (`rounded`) for buttons, fields, cards. Nothing pill-shaped except filter chips.
- **Shadows:** none by default. One soft shadow token for raised panels only (`shadow-panel`).
- **Buttons:** `.btn-primary` (main action, one per view), `.btn-secondary`, `.btn-brand` / `.btn-ghost-light` on dark bands, `.link-arrow` for text links. Primary CTA label: "Discuss your project".
- **Icons:** lucide-react only, 16-20px, stroke default, used for direction (arrows) and status, not decoration.
- **Imagery:** no stock people, fake offices or invented product screenshots. Illustrative mock-ups must be labelled "Illustrative". Real screenshots only with written approval.
- **Motion:** at most a 200-600ms fade/rise on hero load and hover colour transitions. Everything is disabled under `prefers-reduced-motion`.

## 4. UX standards

- A first-time visitor must understand what PriFab does, for whom, and how to engage, within the first screen.
- The primary CTA is visible in the header and in the hero on every page; each page ends with one clear next step. Do not repeat CTAs without a reason.
- Navigation: at most 7 top-level items plus the CTA. Mobile menu must be full-height, scroll-locked, closable with Escape, and have 44px targets.
- Forms: visible labels, required markers, inline errors linked with `aria-describedby`, loading, success and failure states, and an email fallback on failure. Never `alert()`.
- No horizontal scrolling at any width. No layout shift from late-loading fonts or images (set dimensions).
- Avoid duplicated sections and repetitive copy across a page.

## 5. Content standards

- Natural, professional British English. Short headings that state the value ("Dedicated engineers who work inside your team"), not slogans.
- Banned unless substantiated in writing: world-class, best-in-class, cutting-edge, revolutionary, leading, seamless, unparalleled, guaranteed, 24/7.
- No unverified numbers. Promises about response times, replacements, onboarding speed, exclusivity or working hours need owner confirmation; log them in `docs/CONTENT_VERIFICATION_REGISTER.md` and use neutral wording until confirmed.
- Use the same terms everywhere: "dedicated engineers", "dedicated team", "project-based delivery", "case studies", "Discuss your project".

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

## 10. Definition of done for any UI change

1. `npm run typecheck` and `npm run lint` are clean; `npm run build` passes.
2. `node scripts/qa.mjs` (Playwright against `vite preview`) shows no overflow, console errors or broken links at the widths above.
3. Copy checked against sections 5 and 6; new claims logged in the verification register.
4. Screenshots reviewed at mobile and desktop.
5. Report exactly what was and was not tested. Never report an unrun test as passing.
