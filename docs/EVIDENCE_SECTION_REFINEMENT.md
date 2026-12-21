# Homepage evidence section refinement (13 December 2026)

## Baseline

- **Branch:** `claude/project-thread-mlh5ze`, restarted from `main` at `5bf2e8c` (the PR 11 merge). The working tree was clean.
- **Source:**
  - The section is in `src/pages/Home.tsx`, `<section aria-labelledby="proof-h">`.
  - Its numbers came from `CASE_STUDIES[].attribution` in `src/data/caseStudies.ts`.
- **Before:**
  - The intro read: "What we can show you, and how each piece of work reached us."
  - The cards were:
    - the 40s → 5s outcome card,
    - the roles card,
    - a "How each project reached us" card with two numbers (10 and 3),
    - the product screens card.

## Changes

**Files changed:** `src/pages/Home.tsx` and `scripts/qa.mjs` (the test for this section). This report is new.

1. **Removed the "How each project reached us" breakdown.** The card, its heading, its 10 and 3 rows, and the `EVIDENCE_TYPES` constant that computed them are gone. These numbers do not appear anywhere else on the homepage.
2. **New intro:** the owner's suggested supporting text, unchanged.
3. **No gap where the card was.** The "Real product screens" card now spans the right column under the roles card. The section is two balanced columns on desktop and a single stack on tablet and mobile, with no empty card and no filler.
4. **Case-study section intro, directly below:** "Each study states the PriFab engineer's role and how the work reached us" became "…role and the engagement context". This removes the same acquisition wording at the point where the evidence section leads into the case studies.

**Unchanged:**
- The 40s → 5s card: the outcome wording, the Front-End Lead role and its attribution line.
- The roles card.
- The four indicators in the intro section: 13 case studies, 7 sectors, 7 role types and 7 products. All four are still computed from the repository data, and the numbers match.
- The case-study cards and their evidence badges. Automotive, UAE real estate and insurance show "Engineer contribution", and AI shopping shows "Via a technology partner".
- Every case-study page.

**Not changed, for the owner to decide:** the "Why PriFab" section still says "…each stating the engineer's role and how the work reached us." It is outside this brief's scope, so I left it.

## Verification

**Code checks**

| Check | Result |
|---|---|
| `tsc --noEmit` | Clean |
| ESLint | 0 errors, 1 existing warning in `AdminDashboard.tsx` |
| Production build and prerender | Pass. The prerendered HTML no longer contains "How each project reached us" |

**Tests**

- The interaction suite passes 191 of 191 checks.
- The updated evidence test confirms:
  - the 40s → 5s outcome, its exact "about 40 seconds to about 5 seconds" wording and the Front-End Lead role,
  - the attribution line and the new engagement-context text,
  - that no acquisition breakdown remains,
  - that there are no testimonials.

**Accessibility:** axe (WCAG 2.2 AA) finds 0 violations in the section at 360, 768 and 1440 px.

**Responsive check** (screenshots before and after at 360, 390, 768, 1024 and 1440 px)

| Width | Section height before → after | Horizontal overflow |
|---|---|---|
| 1440 px | 882 → 929 px (longer intro) | None |
| 1024 px | 880 → 858 px | None |
| 768 px | 1326 → 1203 px | None |
| 390 px | 1734 → 1652 px | None |
| 360 px | 1786 px after | None |

**Other sections:** no other sections were changed. The hero, pillars, products, metadata, forms, CTAs and navigation are untouched.

**Merge and deploy:** nothing has been merged or deployed.
