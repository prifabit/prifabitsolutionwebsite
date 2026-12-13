# Visual redesign report (December 2026)

Branch `claude/project-thread-mlh5ze`, PR 8. Nothing has been merged or deployed.

The redesign follows the owner brief "Final Visual Redesign, Orangebits-Inspired Experience and Hero Carousel". We used orangebitsindia.com only as a reference for how the presentation should feel: a large photographic hero, image-led sections and bold headline hierarchy. No code, layout, text, logo or image was copied. PriFab's brand tokens are unchanged: ink `#0F1E24`, cyan `#05ADC9`, leaf green, paper neutrals and dark navy bands.

## 1. Hero carousel

The carousel is `src/components/visual/HeroCarousel.tsx` and its slide data is in `src/data/heroSlides.ts`.

| # | Pillar | Headline (owner wording) | Main CTA | Photo |
|---|---|---|---|---|
| 1 | AI Engineering | Build Intelligent Solutions. Transform What’s Possible. | Explore AI Engineering | Engineer holding a laptop in a glass-walled office corridor |
| 2 | Staff Augmentation | Scale Your Engineering Team. Accelerate Delivery. | Hire Developers | Developers reviewing code together |
| 3 | Software Engineering | Turn Your Ideas Into Powerful Software. | Explore Software Engineering | Web app on a laptop and a mobile app on a phone |
| 4 | Data Services | Prepare Better Data. Power Better AI. | Explore Data Services | Aerial car park with labelled bounding boxes (captioned "Illustration") |

Each slide also has a secondary link. These are hidden on small screens so the main CTA stays visible.

**Behaviour**
- **Autoplay:** each slide shows for 6.5 s. The progress bar's CSS animation drives the timing, so there are no JavaScript interval timers.
- **Pausing:** autoplay pauses on hover, while focus is inside the carousel and while the browser tab is hidden. Any manual step stops autoplay. A play/pause button resumes it, as WCAG 2.2.2 requires.
- **Controls:** previous and next arrows; pagination that shows as dots on mobile and as numbered pillar tabs with a progress line on desktop; left and right arrow keys while focus is inside the carousel; and horizontal swipe on touch screens (vertical scrolling is unaffected).
- **Transitions:** a 900 ms crossfade, plus a slow 1.05 to 1.0 zoom on the active photo.
- **Reduced motion:** no autoplay and no zoom. Slide changes are instant, and the manual controls still work.
- **Accessibility:** inactive slides have `aria-hidden` and `inert`, so their links cannot be focused. The section is labelled by the page's single H1, "PriFab IT Solutions: your technology and engineering partner".

**Loading and layout**
- **Images:** each slide is a `<picture>` with AVIF and WebP sources at 640, 1024, 1600 and 2200 px wide.
- **Preloading:** only slide 1's photo is in the prerendered HTML, with an AVIF `<link rel="preload">` on the homepage only. Slides 2 to 4 are added after the page's `load` event.
- **Mobile:** each slide has its own `object-position` for mobile cropping. The hero is 592 px tall on phones, and its CTA stays on screen at 390 × 844.

## 2. Photography

Every photo is a real Unsplash photo. The licence allows free commercial use with no attribution required. None of the images is AI-generated. There are 22 in all, listed in `docs/IMAGE_CREDITS.md` and `src/data/images.ts`, and they are served from `public/images` as AVIF and WebP.

- **Annotation illustrations:** two photos carry bounding-box labels drawn by PriFab to illustrate annotation, and both are captioned as illustrations.
- **People:** nobody in the photos is presented as PriFab staff.
- **Product screens:** these remain PriFab's real screenshots with demo data.

## 3. Homepage sections

1. **Hero carousel.**
2. **"Your Technology & Engineering Partner":** a company introduction with four fact tiles: 13 case studies, 7 sectors, 7 kinds of role and 7 products. All four numbers are computed from `src/data`.
3. **"Technology Capabilities That Move Your Business Forward":** four `ServiceCard`s, each with a photo, a pillar icon, a value line, capabilities and a "View service" link.
4. **AI Engineering feature (`ServiceFeature`):** the photo is on the left, with a layered note. It lists six offerings and a note saying these are built with each client, not deployed products.
5. **Staff Augmentation feature:** a dark band with the photo on the right, the six-step screening model, and a note that availability is confirmed per requirement and that we keep no bench.
6. **Software Engineering:** a different layout, with the real Asset Management Platform screenshot beside a grid of six capability tiles.
7. **Data Services:** a full-width image-led band with annotation boxes, then six category tiles. No accuracy or capacity figures are given.
8. **Industries:** eight `IndustryCard` photo tiles. Each shows its case-study count, or "PriFab products" for distribution. It is a swipe row on phones and a grid from 640 px.
9. **"Selected Work by PriFab Engineers":** a `CaseStudyCarousel` of the four case studies. Each card shows the industry photo, the PriFab role, the documented outcome, the challenge, the contribution, the stack and the attribution note (for example "Module Leader through a technology partner"). All 13 studies are still on /case-studies.
10. **"Software We Build and Run Ourselves":** `ProductTabs` for VanSales, Merchandising Solution and the Asset Management Platform. The tabs are user-controlled and keyboard-operable. Real screenshots are used where they exist. Merchandising has no approved screenshot, so it shows its capabilities instead of a mock-up.
11. **Why PriFab:** a photo, a case-study count panel and six reason cards.
12. **Technologies:** six group cards (Frontend, Backend, Mobile, AI and data, Databases, Cloud and DevOps). Only documented technologies are shown, as register C11 requires.
13. **Delivery process:** a six-step `ProcessTimeline`, horizontal on desktop and vertical on mobile.
14. **Testimonials:** `TestimonialCarousel` is built, but `src/data/testimonials.ts` is empty because no approved testimonials exist. Nothing renders.
15. **FAQ:** unchanged content, with FAQPage JSON-LD.
16. **"Let’s Build Something That Moves Your Business Forward.":** a photographic CTA with "Discuss Your Project", "Hire Developers" and four route links.
17. **Footer:** a gradient rule, four pillar link cards, contact details with icons, LinkedIn and WhatsApp, and columns for Services, Products, Case studies and Company, plus the legal links.

## 4. Service pages

All four pillar pages now have a photographic hero (`PageHero` with `photo` and `pillar`), using the same photo as the matching hero slide. The case-study cards on the pillar pages now use the photo card. The forms, anchors and Hire Developers route are unchanged.

## 5. Reusable components

`src/components/visual/` contains: `HeroCarousel`, `Picture`, `PillarIcon`, `ServiceCard`, `ServiceFeature`, `IndustryCard`, `CaseStudyCarousel`, `ProductTabs`, `ProcessTimeline`, `TestimonialCarousel` and `CtaSection`.

Other changes:
- `SectionHeading` gained `align` and `size` props.
- There is a new `useReveal` hook. It fades content in as you scroll, only after hydration and only for content below the fold. It is off under reduced motion.
- No new dependencies were added.

## 6. Preserved functionality

The following are all unchanged:
- routes and redirects
- the sitemap
- prerendering
- the Supabase forms
- GA4 consent
- admin
- product links and all 13 case-study pages

`HomeFeatures.tsx` was replaced by the new sections.

## 7. Results

- **Typecheck:** clean.
- **Lint:** 0 errors. The one warning in `AdminDashboard.tsx` was already there.
- **Production build:** passes, and the homepage is prerendered.
- **Interaction QA:** 187 of 187 tests pass. This includes the new tests for the carousel, autoplay and hover pause, controls and keys, swipe, reduced motion, inert slides, preload, case carousel, product tabs, image attributes and CLS < 0.1.
- **Full QA:** 414 page checks at widths 360, 375, 390, 430, 768, 1024, 1280, 1440 and 1920. There was no horizontal overflow, no console errors and no axe WCAG 2.2 A/AA violations. Each page had exactly one H1, all 62 internal links worked, the JSON-LD was valid, and there were no duplicate titles and no description-length problems.
- **After QA:** one fix moved the slide 4 "Illustration" caption on mobile, because it overlapped the H1. That change was checked by screenshot only.
- **Not tested:** live Supabase, live GA4 and the beta server. The sandbox cannot reach them.

## 8. Open items

- **Photos (L15):** the owner may want to replace stock photos with PriFab's own team or office photography.
- **Testimonials (L17):** add only client-approved ones.
- **Product name (L18 / D4):** the brief says "Elite VanSales" and the site says "VanSales". This is still open.
- **Merchandising screenshots:** none approved yet.
- **Page length:** the homepage is long on mobile (about 23,500 px at 390 px wide).
