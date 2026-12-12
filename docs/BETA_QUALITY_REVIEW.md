# PriFab beta: independent quality review and controlled refinement (PR 5)

Updated 10 December 2026, after the owner's decisions on PR 5 and the final adjustments (attribution note clause, compact mobile hero). Branch `claude/project-thread-0eo585`, based on `main` at 384c2f4 (the commit deployed to beta.prifabit.com; the `hostinger` branch build is "Built site from 384c2f4"). **Not merged, not deployed.**

## How the review was done (and its limits)

- The live host could not be opened from the review workspace (its network policy refuses `beta.prifabit.com`, and the Chrome extension was not connected). I reviewed the exact deployed artefact instead: the built files on the `hostinger` branch and a local production build of 384c2f4 run with `vite preview`.
- Rendered at 1440, 768 and 390 px; the QA suite covers 45 routes at 8 widths (360 to 1920).
- Not covered: anything a visitor's browser extension or the host might inject, and real Supabase and GA4 traffic (Supabase is a placeholder locally; GA4 is consent-gated).

## Phase 1: inspection findings

| Area | Finding |
|---|---|
| Third-party scripts and widgets | The deployed `index.html` loads one first-party module script and two JSON-LD blocks. It has no iframes, chat widgets, ad scripts or shopping scripts. GA4 loads only after consent. |
| Console and network | No console errors from site code. The only failed request locally is the blog query to the placeholder Supabase URL, which is expected. |
| Links and CTAs | Every internal link resolves (QA link check). All 10 hero links resolve, including anchors (QA). |
| Overflow | None at any width, before or after. |

## Findings and what was done

### 1. Shopping text between the case studies: confirmed, site content, removed

"Buy these trainers when the price drops below my limit.", "Watching the price. I will place the order automatically when it drops." and "You might also like…" were hard-coded chat bubbles. They sat in the drawn illustration for the "AI shopping assistant with agentic purchasing" case study (`CaseVisual.tsx`, kind `shopping-agent`). They are present in the deployed prerendered HTML, so they did not come from a third-party script, a widget or text extraction. That component has now been deleted with the other case-study drawings (see 3). A QA test fails if the sentences return to the homepage.

### 2. Hero: drawings removed, carousel replaced by a static layout (owner decision)

Without the four drawn wireframes, the carousel only hid three of the four service areas behind controls and a timer. So the carousel was replaced, not just emptied. The H1, lede and both hero CTAs ("Discuss a software project", "See our products") are unchanged. Beside them, a ruled list shows all four service areas at once. Each area keeps its existing label, headline (`<h2>`), sentence and both of its links (8 links). No screenshot was added: the VanSales and Asset screenshots are detailed back-office screens that would not stay legible at hero size. There are no floating panels, fragments, gradients or motion.

Removed code: `HeroCarousel.tsx` and `HeroVisuals.tsx`. Behaviour lost on purpose: autoplay, slide picker, previous/next, pause, and arrow keys. Navigation, the header CTA and every hero destination are unchanged.

**Mobile compaction (owner decision).** At 390 px the hero measured 1,658 px tall. Below 640 px only, the spacing is now tighter: hero padding, the gap between the intro and the list, each area's padding, and the gaps between label, headline, summary and links. The summaries are 15.2 px and the links 14 px, both with unchanged line spacing. All content stays visible: H1, lede, both CTAs, all four areas and all eight links. At 390 px the hero now measures **1,394 px** (each area is 192 to 243 px, down from 271 px). At 768 and 1440 px the hero measures exactly as before (1,181 px and 894 px, with the same per-area heights), so the desktop layout is unchanged.

### 3. Case-study illustrations: removed everywhere (owner decision)

The drawn interfaces are gone from the homepage, `/case-studies`, every case study page (the banner below the header), related-study cards, service pages ("Relevant case studies") and the Engineering support page ("What our engineers have done"). `CaseVisual.tsx` is deleted. On `/case-studies`, each wide entry now has the title and any documented result on the left and the summary, role, attribution and technology on the right.

**No case-study text, figure, role, technology or attribution label was changed.** The `visual` field stays in `src/data/caseStudies.ts`, unused, so an approved screenshot could be mapped later.

**Attribution note (owner decision, applied):** the shared note's closing clause, "and the visuals are illustrative rather than screenshots of client systems", is removed. No visuals remain for it to describe. The rest of the note is unchanged word for word, and the sentence now ends at "…unless publication has been approved." The note comes from one constant (`ATTRIBUTION_NOTE` in `src/data/caseStudies.ts`), so the homepage, the `/case-studies` intro and every case study page change together. No case-study fact, figure, name, contribution or technology changed.

### 4. Delivery-process numbering: fixed

The `<ol>` held 8 items: the 7 stages plus the consultation CTA. It now holds exactly the 7 stages, as ruled columns, and the CTA sits below the list. QA checks both conditions.

### 5. Technology section: count reconciled, approved wording applied

**Discrepancy found:** the first version of this report claimed 23 evidenced technologies, but the code used `TECH_GROUPS.slice(0, 6)`, which dropped the seventh group, Quality engineering. It rendered **21**. The report was wrong.

**Resolution:** Quality engineering is included. Jest and Detox are both marked `documented`, and they appear in a case study's contribution ("Automated testing with Jest and Detox") and its stack. The homepage now takes every group in `TECH_GROUPS`, keeps only items marked `documented`, and drops any group left empty. Nothing is hard-coded. A QA test compares the rendered items with the `documented` entries in `src/data/technologies.ts`.

| Group | Rendered (documented) | On `/technologies` only (register C2) |
|---|---|---|
| Front-end engineering | React.js, TypeScript, Tableau embedding | Next.js, Angular, Vue.js |
| Mobile engineering | React Native, Expo, Redux Toolkit, Kotlin / Java (Android), Swift (iOS) | Flutter |
| Backend and APIs | Node.js, Express.js, GraphQL, FastAPI (Python), WebSockets | NestJS, Django, PHP / Laravel, .NET |
| Data stores | PostgreSQL | MySQL, MongoDB, Redis |
| Cloud and DevOps | AWS (Lambda, S3, EC2), GitHub Actions, Azure DevOps, Firebase | Azure, Docker, Kubernetes |
| AI and data | AI / NLP recommendations, Agentic workflows, Data visualisation | Generative AI integration, Machine learning, Computer vision, Data annotation |
| Quality engineering | Jest, Detox | Manual and exploratory QA |
| **Total** | **23 in 7 groups** | 19 |

Before PR 5, the homepage showed 6 groups and 39 items, 18 of them unevidenced. Each of the 23 rendered names was spot-checked against `src/data/caseStudies.ts`.

Heading: "Technologies across our documented projects". Intro: "A selection of technologies used across the projects featured in our case studies. Explore our Technology page for the broader range of tools and platforms we work with." (Register C11, approved.)

### 6. Company introduction: updated (owner wording)

"We also build and maintain our own business software, including solutions for field sales, retail execution, asset management, HR, billing and education." The rest of the paragraph is unchanged. (Register C12, approved.)

### 7. Products band: fixed

Three lead products in a 2-column filled grid left an empty slate-coloured cell. They now get 3 columns from 1024 px, stacked below that.

### Visual rhythm

The homepage now has fewer boxes and no drawn interfaces. The hero, case studies, delivery stages and technology are ruled typographic lists. Palette, type, light theme, navy products band, services grid, solutions, industries, contact band and footer are unchanged. No gradients, glows, blobs, glass, new colours, illustrations or animation were added. The homepage HTML went from 99 KB to 66 KB.

## Confirmed versus suspected issues

| Status | Issue |
|---|---|
| Confirmed, fixed | Shopping sentences rendered from the case-study drawing |
| Confirmed, fixed | CTA inside the numbered delivery list (8 list items for 7 stages) |
| Confirmed, fixed | Empty cell in the homepage products band |
| Confirmed, fixed | Drawn hero and case-study interfaces (owner decision) |
| Confirmed, fixed | Report count of 23 did not match the 21 rendered (now 23, derived and tested) |
| Confirmed, fixed (owner decision) | The attribution note's "visuals are illustrative" clause no longer applied; removed |
| Suspected, not changed | The services 3 × 3 boxed grid, and the dark three-cell contact band directly above the dark footer, still repeat a boxed pattern |
| Not verifiable here | Anything injected on beta by a browser extension or the host |

## Files changed in PR 5

| File | Change |
|---|---|
| `src/pages/Home.tsx` | Static hero list replaces the carousel (compact below 640 px); intro product list; technology section (all groups, documented only, approved wording); 7-stage list with CTA outside; text-only case studies; 3-column products band |
| `src/pages/CaseStudies.tsx` | Drawings removed; wide entry re-laid as title/result left, details right |
| `src/pages/CaseStudyDetail.tsx` | Banner drawing and related-card drawings removed; related cards bordered |
| `src/pages/ServiceDetail.tsx`, `src/pages/StaffAugmentation.tsx` | Related-study drawings removed |
| `src/components/CaseVisual.tsx`, `src/components/home/HeroCarousel.tsx`, `src/components/home/HeroVisuals.tsx` | Deleted (no longer used) |
| `src/data/caseStudies.ts` | Comment: `visual` kept but not rendered. `ATTRIBUTION_NOTE`: closing clause about illustrative visuals removed (owner decision) |
| `scripts/qa.mjs` | Carousel tests replaced by static-hero tests (4 areas, distinct h2s, 2 links each, no carousel or drawings, 10 hero links resolve); new tests for the 7-stage list, shopping sentences, and the technology list against the data |
| `scripts/visual-review.mjs` | Captures the hero once instead of 4 slides |
| `docs/CONTENT_VERIFICATION_REGISTER.md` | C10 note, C11 approved wording, C12 added |
| `docs/CASE_STUDY_ATTRIBUTION_STATUS.md` | Visuals line updated; note change recorded |
| `.claude/skills/ui-ux-professional/SKILL.md` | Carousel, H1 and imagery rules match the new design |
| `docs/BETA_QUALITY_REVIEW.md` | This report |

Not touched: production, DNS, Supabase, migrations, auth, security headers, backend integrations, deployment configuration, routes, navigation, forms, consent, analytics.

## Validation

Final run, on the final code:

- `npm run typecheck`: clean.
- `npm run lint`: 0 errors, 1 existing warning (`AdminDashboard.tsx:95`, unchanged).
- `npm run build` (with `VITE_GA_MEASUREMENT_ID=G-QATEST1234`, as QA requires): passes.
- **Full QA suite** (`QA_GA_ID=G-QATEST1234 node scripts/qa.mjs`, 45 routes × 8 widths, 360 page checks): 0 overflow, 0 console errors, 0 broken links (63 checked), 0 missing alt text, 0 SEO issues, 0 axe violations, one H1 per page. **172/172 interaction tests passed.** These include:
  - The hero has 4 areas, each with a distinct h2 and 2 links, and no carousel or drawings.
  - All 10 hero links resolve, including anchors.
  - The hero is static under reduced motion.
  - The delivery list holds exactly 7 stages, with the CTA outside it.
  - The homepage has no shopper sentences.
  - The technology list equals the documented data, including Quality engineering.
  - Navigation, the mobile menu, forms, consent, routing and product CTAs all work.
- Hero height measured in the rendered page: 1,394 px at 390 px (was 1,658), 1,181 px at 768 px (unchanged) and 894 px at 1440 px (unchanged).
- The earlier PR 5 round had two test-side failures (a technology test that split "AWS (Lambda, S3, EC2)" at its commas, and an old carousel reduced-motion test). Both tests were fixed then and pass in this final run.
- Not run: `npm run test:db` and `test:db:concurrency`, because no form, enquiry or Supabase code changed.

## Screenshots

- **Final (`final/`)**: full pages of home, `/case-studies` and a case study page (`/case-studies/ai-shopping-platform`), plus the homepage hero section, each at 1440, 768 and 390 px.
- **Mobile hero comparison**: `hero-390-previous-round.png` (1,658 px) and `final/section-hero-mobile-390.png` (1,394 px).
- **Earlier rounds** (`../before/` is the deployed commit 384c2f4; `../after/` is the previous PR 5 round): full pages of home, `/case-studies`, a case study page, a service page and `/staff-augmentation`.
- Captured with consent pre-set to "reject optional", so the banner does not cover content.

## Remaining owner decisions

1. Case study name approvals (all 13 pending), C2 technologies, and the D4/D10/D11 product names, all carried over.
2. Optional further pass: the services 3 × 3 card grid and the dark contact band above the dark footer.

## Remaining risks and recommendations

- Beta itself was not inspected directly. After merging, open the homepage once in a private window.
- At 390 px the hero is still about 1,400 px, because it shows all four areas with their eight links. Making it shorter would mean hiding content, which the brief rules out.
- Merging PR 5 into `main` deploys to beta through the Hostinger workflow. Merge only when you approve.
