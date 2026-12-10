# PriFab beta: independent quality review and controlled refinement

Date: 10 December 2026. Branch `claude/project-thread-0eo585`, based on `main` at 384c2f4 (the commit deployed to beta.prifabit.com on 10 December, per the `hostinger` branch build "Built site from 384c2f4"). Nothing was merged or deployed.

## How the review was done (and its limits)

- **The live host could not be opened from the review workspace.** Its network policy refuses `beta.prifabit.com`, and the Chrome extension was not connected. Instead I reviewed the exact deployed artefact: the `hostinger` branch (the built files Hostinger serves) and a local production build of the same commit, run with `vite preview`. The prerendered homepage HTML on the `hostinger` branch was checked directly for scripts, iframes and the suspicious text.
- Rendered at 1440, 768 and 390 px (full page and section by section), plus the QA suite's 8 widths (360 to 1920).
- What this cannot show: anything injected by a visitor's own browser extensions, CDN or host-level changes on Hostinger, and real Supabase or GA4 network behaviour (Supabase was a placeholder; GA4 is consent-gated).

## Phase 1: inspection findings

| Area | Finding |
|---|---|
| Third-party scripts and widgets | The deployed `index.html` loads one first-party module script and two JSON-LD blocks. No iframes, chat widgets, ad or shopping scripts. GA4 loads only after consent (CSP allows only `googletagmanager.com`). |
| Console and network | No console errors from site code at 1440 or 390 px. The only failed request is the blog query to the placeholder Supabase URL in the local build (expected; on beta it goes to the real project). |
| Homepage links and CTAs | Covered by the QA suite's link check (all internal links resolve) and interaction tests. |
| Overflow | None at 1440, 768 or 390 px, before or after. |

## Phase 2: specific findings

### 1. Shopping text between the case studies: **confirmed, site content**

"Buy these trainers when the price drops below my limit.", "Watching the price. I will place the order automatically when it drops." and "You might also like…" are **rendered by the site itself**. They are hard-coded sample chat bubbles in the drawn illustration for the "AI shopping assistant with agentic purchasing" case study (`src/components/CaseVisual.tsx`, kind `shopping-agent`). They are in the prerendered HTML on the `hostinger` branch, so they are not a third-party script, widget or extraction artefact. On the homepage that card sits between the real estate and insurance studies, where the sentences read as stray shopping copy.

**Fixed:** the illustration now uses neutral bars with no readable sentences (affects `/case-studies`, the case study page and related-study cards), and the homepage no longer shows drawn case-study visuals at all (see 2). A QA test now fails if the sentences reappear on the homepage.

### 2. Illustrative dashboards and interfaces

| Visual | Where | Assessment | Action |
|---|---|---|---|
| 4 case-study drawings (dashboard with "loaded in ~5s", phone app, shopping chat, API diagram) | Homepage case studies | Generic, drawn stand-ins for client systems. Add no information the text does not already give; the dashboard restates the 40 s → 5 s claim inside a fake UI | **Removed from the homepage.** Section is now text-led |
| 13 case-study drawings | `/case-studies`, case study pages, service and engineering-support pages | Same pattern; some contain small words ("Rent due", "Checkout", "Ask the assistant", "For you") | Kept (outside the homepage brief, and a site-wide removal was reverted on 9 December). Only the shopping text was neutralised. **Owner decision** |
| 4 hero carousel drawings (orders screen, workflow, lifecycle, collaboration) | Homepage hero | Generic wireframes, labelled "Illustrative". Decorative rather than explanatory | Kept. **Owner decision** (see below); the most visible element, and taste matters here |
| VanSales and Asset Management Platform screenshots | Products page | Genuine product screenshots with demo data (PR 3) | Kept. These are the model to follow |
| Merchandising showcase and Products hero overview | Products page | Labelled illustrations | Kept until real screenshots are supplied |

No screenshots or client work were created.

### 3. Delivery-process numbering: **confirmed, fixed**

The "How we deliver" `<ol>` had 8 items: the 7 stages plus the consultation CTA as an eighth list item (a dark tile). Screen readers announced "list, 8 items". Now the list holds exactly the 7 stages (Stage 1 to Stage 7) as ruled columns, and the CTA ("Start with a conversation about your requirements." + Book a consultation) sits below the list, outside it. Copy unchanged. QA checks both conditions.

### 4. Case-study claims and attribution

- Every figure on the homepage matches the source: the only number is "about 40 seconds to about 5 seconds" (CS-09). Nothing was strengthened or added.
- Attribution labels are shown on every homepage study and the attribution note is kept verbatim.
- All 13 studies remain "Pending" name approval (`docs/CASE_STUDY_ATTRIBUTION_STATUS.md`); no names were added.
- **Owner to note:** the shared attribution note ends "…and the visuals are illustrative rather than screenshots of client systems." The homepage no longer shows visuals, but the sentence is still true of the case studies pages, so it was left unchanged rather than reworded.
- **Owner to confirm (existing register items):** "UAE real estate developer" narrows the field (CS-01); "agentic purchasing" in the CS-10 title is a characterisation of the source; all name approvals.

### 5. Technology section

Before: 6 groups, 40 items, of which 17 were grey-dotted as not evidenced in any case study (register C2), with a dot legend. After: the homepage lists only the 23 evidenced items as plain comma-separated text, no dots or legend; the full list stays on `/technologies`. Heading and intro changed (register **C11, owner decision**). No logo wall was ever present; none added.

### 6. Visual rhythm

| Section | Before | After |
|---|---|---|
| Products band (navy) | **Bug (confirmed):** 3 lead products in a 2-column filled grid left an empty slate-coloured block beside the Asset Management Platform at 768 px and above | 3 equal columns from 1024 px; stacked below. No empty cell |
| Delivery approach | 8 boxed cells, one dark | 7 ruled columns, CTA row below |
| Case studies | Boxed feature with dark drawing + 3 boxed image cards | Ruled feature (title left, facts right) + 3 ruled text entries |
| Technology | Bulleted chips with dot legend | Plain lists |

Unchanged: palette, type, hero, services grid, solutions, industries, why PriFab, contact band, footer. No gradients, glows, blobs, glass, new colours or animation were added; the page has fewer boxes and one fewer dark tile. The page remains on `paper`/white alternation (not pure white, not dark).

## Confirmed versus suspected issues

| Status | Issue |
|---|---|
| Confirmed, fixed | Shopping sentences rendered from `CaseVisual` `shopping-agent` |
| Confirmed, fixed | CTA inside the numbered delivery list (8 list items for 7 stages) |
| Confirmed, fixed | Empty filled cell in the homepage products band (since the third lead product was added) |
| Confirmed, fixed | Homepage case-study drawings imitate client systems and restate a claim in a fake UI |
| Confirmed, flagged | Unverified technologies on the homepage (C2) |
| Suspected, not fixed | Hero wireframes read as template decoration |
| Suspected, not fixed | Repeated boxed grids remain in Services (3 × 3) and the dark three-cell contact band sits directly above the dark footer |
| Suspected, not fixed | The intro paragraph lists products "for field sales, retail execution, HR, billing and education" but not asset management, now a lead product |
| Not verifiable here | Anything injected on beta by a visitor's browser extension or by the host; please spot-check beta once in a private window |

## Changes implemented

| File | Change |
|---|---|
| `src/pages/Home.tsx` | Products band column count; technology list filtered to documented items; delivery list of 7 with CTA outside; text-only case studies section; `CaseVisual` import removed |
| `src/components/CaseVisual.tsx` | `shopping-agent` drawing: sample sentences replaced with neutral bars |
| `scripts/qa.mjs` | Two new homepage checks: approach list is exactly 7 with the CTA outside; no shopper sentences |
| `docs/CONTENT_VERIFICATION_REGISTER.md` | C11 added (homepage technology wording) |

Not touched: production, DNS, Supabase, migrations, auth, backend, deploy configuration, routes, navigation, forms, consent, analytics.

## Items requiring owner approval

1. **C11** homepage technology heading, intro and evidenced-only list (or confirm C2 items so they can return).
2. Keep or remove the **hero carousel drawings** (recommendation: replace with real VanSales/Asset screenshots, or remove, when you are ready; I left them because a broader removal was reverted).
3. Keep or remove the **drawn case-study visuals on `/case-studies` and detail pages** (recommendation: remove, for the same reason they were removed from the homepage).
4. Whether to add asset management to the intro paragraph's product list.
5. Existing open items: case study name approvals (all 13), C2, D4/D10/D11 product names.

## Validation

See the PR and `evidence/` for raw output.

- `npm run typecheck`: clean.
- `npm run lint`: 0 errors, 1 existing warning (`AdminDashboard.tsx:95`, unchanged).
- `npm run build`: passes; homepage prerendered at 84 KB HTML (was 99 KB).
- QA suite (`QA_GA_ID=G-QATEST1234 node scripts/qa.mjs`, build with `VITE_GA_MEASUREMENT_ID=G-QATEST1234`): all clean. 360 page checks across 45 routes × 8 widths: 0 overflow, 0 console errors, 0 broken links (63 checked), 0 axe violations, one H1 per page, SEO checks clean; 177/177 interaction tests passed, including the 2 new ones.
- Not run: `npm run test:db` and `test:db:concurrency` (no enquiry, form or Supabase code changed).

## Screenshots

`before/` (deployed commit 384c2f4) and `after/` (this branch): full homepage at 1440, 768 and 390 px, plus the four changed sections (products, technology, approach, case studies) at each width. Captured with consent pre-set to "reject optional" so the banner does not cover content.

## Remaining risks and recommendations

- The live host was not inspected directly; please open beta once in a private window to confirm nothing else injects content.
- The biggest remaining credibility gain is real product screenshots (Merchandising, and a production build of the Asset platform without the "DEV" badge) and approved case study names.
- Merging this PR to `main` deploys to beta via the Hostinger workflow. Merge only when you approve.
