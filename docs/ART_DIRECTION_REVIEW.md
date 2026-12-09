# Art direction review: human-designed, not AI-generated (December 2026)

Owner brief: the site must read as a carefully art-directed corporate technology website made by an experienced human design team, not an AI builder or SaaS template. This is a visual refinement. Routes, navigation, approved copy, forms, Supabase, analytics, consent, security headers and deployment configuration are unchanged.

Before-and-after screenshots at 1440, 1280, 768 and 390 px are delivered with the pull request (project files, `prifab-redesign/v3.3-art-direction/`).

## What the site already did well

The V3 design system was already restrained: one typeface (IBM Plex Sans), the logo cyan and green as accents, 4 px radius, no gradients, glows, blobs, glass panels or stock imagery. The work below removes what was left of the template look rather than restyling everything.

## What looked generated, and what changed

| Pattern found | Where | Change |
|---|---|---|
| Drawn "Illustrative" interfaces (browser frames, phones, dashboards, chat bubbles, API diagrams) standing in for real products and client systems | Homepage hero (4), homepage case studies (4), Products hero and both product showcases, Case studies list (13), case study pages, service pages, Engineering support | Removed site-wide (owner decision in the project thread). Replaced with typographic layouts that carry real content: the documented outcome, role, technology and attribution. `CaseVisual`, `HeroVisuals` and `ProductPreviews` are deleted; `visual` is removed from the case study data |
| An eyebrow label above every heading, often repeating the breadcrumb | Homepage (every section), every inner-page hero, closing bands | None on the homepage; `PageHero` hides its label when breadcrumbs are shown; the "Next step" label is gone from closing bands. Labels that carry information (product category, solution context) stay |
| Consecutive grids of identical boxed cards | Homepage services (3 × 3), solutions (icon tiles 3 × 2), delivery stages (boxed 4 + 3), case studies (three image cards), contact routes (three dark cells) | Each section now has a composition suited to its content (see below), and no two consecutive sections share one |
| Icon tile + heading + paragraph blocks | Homepage solutions | Problem-first list: the problem in the visitor's words, then the solution area as a link. No icon tiles |
| Large dark areas | Homepage contact band and every inner page's closing band sat directly on the dark footer | Closing bands are light (`paper`). Navy is used for one homepage band (products) and the footer |
| Pure white everywhere | Page background | A soft neutral off-white `canvas` (#F9FAFA) for the page; white is kept for content surfaces (header, the capability panel, the services and case study sections, form fields) |
| Oversized hero type and a shadowed floating panel | Homepage hero | `display-xl` capped at 48 px (was 56 px); no shadow on the capability panel |
| Tiny grey text and a translucent blurred bar | Breadcrumbs (12 px), case study filter counts (11 px), filter bar (`backdrop-blur`) | Breadcrumbs 14 px, counts 12 px in `ink-500`, solid filter bar |
| Coloured pill chips for technology stacks and audiences | Case studies list, Products | Plain text lists ("Technology: …", ruled "Who it is for" list) |

## Homepage, section by section

Reviewed in the rendered build at 1440, 1280, 768 and 390 px, top to bottom, against the nine questions in the brief.

| # | Section | Composition now | Review notes |
|---|---|---|---|
| 1 | Hero | Static H1 and introduction on `paper`; below, a white capability panel whose slide picker reads as four tabs (Software and digital, Enterprise software, Product engineering, Flexible engineering). Each slide is a heading, one sentence and two next steps | Says what PriFab does in the first screen without decoration. All carousel behaviour kept: 4 slides, stacked grid, autoplay with pause, arrow keys, `inert` hidden slides, reduced motion |
| 2 | Company introduction | Text-led split: heading left, two paragraphs right | Unchanged copy; label removed |
| 3 | Services | Grouped index on a white surface, using the Services menu groups: Build software (5) beside Modernise and automate (2) and Support and extend (2) | Replaces the 3 × 3 card grid. Structure now matches the navigation |
| 4 | Solutions | Heading left; right, six rows of "problem → solution area" | Problem-first, as the skill requires. No icon tiles |
| 5 | Products | The one navy band: VanSales and the Merchandising Solution side by side, separated by a rule, with "Built for / Main capabilities / What it changes" | Kept: the strongest, most specific content on the page. Cyan buttons only here |
| 6 | Technology | Reference table, rows by discipline | Kept; it is already a plain, credible table |
| 7 | Industries | Heading left; ruled link list | Kept; label removed |
| 8 | Delivery approach | Horizontal process timeline in two rows (4 + 3): a rule with a small marker per stage, "Stage n", title and sentence; the eighth cell is a text link to book a consultation | Replaces boxed cells and the dark CTA tile |
| 9 | Why PriFab | Definition list: claim on the left, explanation on the right | Replaces a 2 × 2 grid |
| 10 | Case studies | Editorial feature for the enterprise analytics study (documented outcome set as text beside the facts), then an index of three further studies with summary, role and attribution | No drawn visuals; attribution on every study; the 40 s to 5 s result is quoted exactly from the source |
| 11 | Insights | Unchanged (shown only when approved posts exist) | |
| 12 | Contact paths | Light section: three routes as rows (need, description, action) and the email fallback | Replaces three dark cells above the dark footer |

## Other pages

- **Products:** text-led hero; each lead showcase opens with positioning beside "The problem it addresses" and "Who it is for", then capabilities in three ruled columns, a five-step timeline and what it changes. The smaller products are a ruled two-column list. A real screenshot can be added beside the positioning block once approved.
- **Case studies:** one consistent editorial index (sector, solution type and any documented result on the left; title, summary, role, technology and attribution on the right). The filter, counts, URL parameter and 13 entries are unchanged.
- **Case study pages:** the drawn banner is gone; the documented result is set as text with a brand rule instead of a dark tile. Related studies use the shared index.
- **Service pages and Engineering support:** related case studies use the shared text index.
- **All inner pages:** duplicate hero label removed; light closing band.

## Not changed (deliberately)

- Copy, product names, CTAs, routes, navigation, forms, Supabase, admin, consent and analytics.
- Section eyebrows on inner pages other than heroes. They are quiet sentence-case labels and some carry information; review them page by page if the owner wants a further pass.
- The Solutions page diagram "How the two products fit together". It is an explanatory diagram of real product roles (three labelled nodes), not a picture of an interface.
- The footer.

## Still needed from PriFab

- Approved VanSales and Merchandising Solution screenshots (or product photographs). They are the single biggest credibility improvement left, and the layouts have room for them.
- Approved team or office photographs, if PriFab wants people on the About page.
