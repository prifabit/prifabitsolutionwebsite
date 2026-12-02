# PriFab website redesign: developer notes

## Stack (unchanged)
React 18, TypeScript, Vite 5, Tailwind CSS 3, React Router 6, Supabase, React Helmet Async, React GA4, Lucide. No new runtime dependencies were added.

## Structure
- `src/lib/site.ts`: company contact details, offices, social links, primary navigation. Edit contact data here only.
- `src/lib/analytics.ts`: GA4 init (no duplicate page views) and `trackEvent` / `trackCta` helpers.
- `src/lib/enquiries.ts`: form submission to Supabase `contact_submissions`.
- `src/data/caseStudies.ts`: the 13 case studies (public, anonymised wording only).
- `src/data/services.ts`: service catalogue driving `/services` and `/services/:slug`.
- `src/data/technologies.ts`: capability map; `documented: true` marks technologies evidenced in case studies.
- `src/components/ui/*`: shared layout primitives (PageHero, SectionHeading, ButtonLink, CtaBand, Breadcrumbs).
- `src/components/CaseVisual.tsx`: illustrative HTML/CSS project visuals (labelled "Illustrative").
- `src/components/Seo.tsx`: per-page title, description, canonical, OG/Twitter, JSON-LD and breadcrumbs.
- `scripts/generate-sitemap.mjs`: builds `public/sitemap.xml` from the data files. Runs before every build.

## Case study publication rules
Everything in `src/` ships to the browser. Do not put unapproved client names, partner names or internal project names in `src/`. When a name is approved:
1. Update `title`, `client` / `deliveryPartner` in `src/data/caseStudies.ts`.
2. If the slug changes, add a redirect for the old slug (Netlify `_redirects` / Hostinger `.htaccess`).
3. Run `npm run build` to regenerate the sitemap.

## Design tokens
See `tailwind.config.js` (colours `ink`, `paper`, `line`, `brand`, `leaf`; fonts IBM Plex Sans / Newsreader / IBM Plex Mono; fluid `display-*` sizes; `section` spacing) and component classes in `src/index.css` (`.shell`, `.section`, `.eyebrow`, `.btn-*`, `.field`, `.chip`, `.article-body`).

## Scripts
`npm run dev` · `npm run typecheck` · `npm run lint` · `npm run build` · `npm run preview`
