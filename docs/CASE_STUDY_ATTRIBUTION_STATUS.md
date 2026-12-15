# Case study attribution status

This file is public-safe: it contains no end-customer, partner or project names. The real names, and the questions PriFab must answer for each row, are in the **confidential** register `INTERNAL-case-study-approval-register.md`. That file is kept outside this repository and outside `public/` and `dist/`, and must never be committed.

## Attribution model

| Value | Public label | Meaning |
|---|---|---|
| `direct` | "Direct client engagement" | PriFab contracted directly with the client. **No study has this status yet.** |
| `partner` | "Delivered through a technology partner. End customer not named." | The source names a delivery or technology partner. The partner is never shown as the end customer |
| `withheld` | "Individual engineer contribution. Client identity withheld." | The source documents a PriFab engineer's role, but not the contracting route |

Every study also states that it covers the engineer's documented contribution, not ownership of the wider platform. Since PR 5 (December 2026) no drawn visuals are shown for case studies; they are text-led. On the owner's instruction, the closing clause of the shared attribution note ("and the visuals are illustrative rather than screenshots of client systems") was removed; the rest of the note is unchanged.

## Status by study

| Ref | Public title | Attribution | Role | Source-backed figures | Notes | Name approval |
|---|---|---|---|---|---|---|
| CS-01 | Property owner app for a UAE real estate developer | withheld | Senior Mobile Consultant | none | Descriptor narrows the field | Pending |
| CS-02 | Multi-role rental management app | withheld | React Native Dev / Lead React Dev | 30% faster load | | Pending |
| CS-03 | OTT video streaming app for Android | withheld | Android Developer | none | | Pending |
| CS-04 | Food ordering app with multiple delivery modes | withheld | React Native Dev / Lead React Dev | none | | Pending |
| CS-05 | Membership-based dining and rewards app | **partner** | React Native Developer | none | Partner is a software services company | Pending |
| CS-06 | Appointment and patient management app | withheld | React Native Dev / Lead React Dev | none | | Pending |
| CS-07 | Live order tracking for food delivery | withheld | React Native Developer | none | | Pending |
| CS-08 | High-traffic fashion e-commerce app for a retail group | withheld | React Native Dev / Senior Mobile Consultant | none | | Pending |
| CS-09 | Recovering performance on an enterprise analytics platform | withheld | Front-End Lead | ~40s → ~5s dashboard load | Lead homepage study | Pending |
| CS-10 | AI shopping assistant with agentic purchasing | **partner** | Module Leader | none | Partner is a global technology services company | Pending |
| CS-11 | AI-enabled fashion e-commerce storefront | **partner** | Front-End Developer | none | Same partner as CS-10 | Pending |
| CS-12 | Simplified trade management dashboard for a pension fund | withheld | Front-End Developer | none | **Discontinued by the client after a change in priorities.** Shown as engineering work, not as a launched product | Pending |
| CS-13 | Backend services for a B2C vehicle insurance platform | withheld | Backend Developer | none | | Pending |
| CS-14 | Order management and portfolio tracking for a trading platform | withheld | Full Stack Developer | none | Added December 2026 (portfolio C) | Pending |
| CS-15 | Reliability and observability for a multi-model AI chatbot platform | withheld | AI Developer | 40% fewer system failures | Portfolio C | Pending |
| CS-16 | AI patient assistant grounded in verified medical documents | withheld | AI Engineer | none | Portfolio C | Pending |
| CS-17 | AI stock analysis assistant with sentiment and trend prediction | withheld | AI Full Stack Developer | 90% less stock analysis time | Portfolio C | Pending |
| CS-18 | AI research assistant for equity analysis and options strategies | withheld | AI Engineer | none | Portfolio C | Pending |
| CS-19 | AI knowledge assistant for enterprise employee support | withheld | Senior Mobile Consultant / Lead React Dev | none | Updated portfolio A | Pending |
| CS-20 | Real-time bus tracking app for daily commuters | withheld | Senior Mobile Consultant / Lead React Dev | none | Updated portfolio A | Pending |

## Verification performed

### December 2026 update
- Two further documents were supplied: an updated portfolio A (10 studies, one of them listed twice) and a new portfolio C (5 studies).
- Duplicates skipped: the updated portfolio A repeats CS-01 to CS-08 (the property owner app appears twice in the document). These were not added again. Its two new studies became CS-19 and CS-20.
- Portfolio C had no overlap with existing studies. Its five studies became CS-14 to CS-18.
- New figures, both in portfolio C: 40% fewer system failures (CS-15) and 90% less stock analysis time (CS-17). No other numbers were added.
- No product, client or partner names from the new documents were added to `src/`.
- Case study cards for the two new sectors (enterprise AI, transport) use the existing neutral software and AI photos until dedicated photos are chosen.

### Earlier verification

- Every number in `src/data/caseStudies.ts` was matched against the two source documents. Only 40s, 5s and 30% occur in the data, and all three are in the source.
- Removed "through a dedicated engineering engagement", which is not in the source, from 10 studies.
- Searched `src/`, `public/`, `dist/`, `docs/` and `.claude/` for all real customer, partner and project names. There were 0 matches.

## How to publish a name after approval

1. Record the written approval (who, when, scope) in the confidential register.
2. Update `title`, `client`, `deliveryPartner` and `attribution` in `src/data/caseStudies.ts`. Change `attribution` to `direct` only if PriFab held the contract.
3. If the slug changes, add a redirect from the old slug (`App.tsx` route plus `_redirects`).
4. Use real screenshots only if the approval covers them.
