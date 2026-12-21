# Quality, credibility and conversion refinements (December 2026)

This report covers the refinement work on branch `claude/project-thread-mlh5ze`, which was restarted from `main` after PR 8 merged. It is not merged and not deployed. This was a refinement, not a redesign: the hero carousel, section structure, brand and pillar order are unchanged.

## Implemented

### 1. Content corrections

- **Data Services duplicate:** the introductory sentence appeared twice on the homepage. One copy was shown on mobile and the other on desktop, but both were in the HTML. It now appears once.
- **Hero tagline:** this repeated "Your Technology & Engineering Partner", the heading of the section directly below. It now reads "PriFab IT Solutions" visibly. The H1 adds the four services for screen readers and search engines.
- **Software Engineering page:** the "Learn more" link labels are now "View {capability}".
- **Homepage review:** no other duplicate headings or paragraphs were found.

### 2. SEO

- **Homepage title:** "PriFab IT Solutions | AI Engineering, Staff Augmentation & Data Services" (the owner's suggestion).
- **Homepage description:** the owner's suggested sentence, which also covers custom software.
- **Open Graph and Twitter tags:** these follow the title and description automatically through `Seo`.
- **Duplicates:** QA found no duplicate titles across the 43 sitemap URLs and the extra routes it checks. Canonicals and JSON-LD are valid.

### 3. Staff Augmentation

- **Homepage section:**
  - The intro now uses the owner's positioning sentence and states that fulfilment is requirement-led, through internal engineers and approved partners.
  - Three engagement-model cards were added: individual developers, dedicated teams and flexible engagement.
  - The CTAs are "Hire Developers" and "Request Developer Profiles", plus a link to how staff augmentation works.
  - The existing note "we do not keep a bench of idle developers" is kept.
- **Staff Augmentation page:** the secondary hero CTA now reads "Discuss your hiring requirements".
- **/hire-developers:**
  - The page now has a photographic hero.
  - The main CTA now reads "Request developer profiles".
- **Hiring form:** this already captures every field in the brief: name, business email, company, country, skills, number of developers, experience, duration, expected start date and additional requirements. Budget and phone are optional. The form's structure and its Supabase submission are unchanged.

### 4. Credibility

There is a new homepage section, "Engineering Experience You Can Build On", placed before the case studies. It contains:

- **Documented outcome:** a feature card for 40s → 5s dashboard load time. It names the role (Front-End Lead) and the client type, carries the attribution label, and links to the case study.
- **Roles:** the roles PriFab engineers have held, taken from the case-study data.
- **How each project reached us:** counts computed from each case study's attribution: 10 as an individual engineer in a client team, 3 through a technology partner. Direct engagements appear here automatically once any are published.
- **Real product screens:** a link to the VanSales and Asset Management Platform screenshots.

Testimonials and logos were deliberately not added. None are approved, so the testimonial carousel still renders nothing.

### 5. Case-study cards

The cards are used on the homepage carousel and on the pillar pages. The order is unchanged: automotive, UAE real estate, AI shopping, insurance.

- **Evidence badge:** each photo now carries one of "Engineer contribution", "Via a technology partner" or "Delivered by PriFab".
- **Labels:** "Challenge" is now "Business problem".
- **Documented outcome:** shown on every card, using each study's first documented result. The automotive result is highlighted.
- **Attribution:** the full attribution line remains on each card.

### 6. Products

- **Layout:** the screenshot area is larger, taking 8 of 12 columns.
- **Mobile screens:** VanSales shows its three real mobile app screens in a row.
- **Asset Management Platform:** shows two more desktop screens.
- **Status labels:** lead products show "Available · demo on request". The four secondary products have a line asking visitors to request details and a demo. No product is labelled "under development", because there is no evidence either way.

### 7. Technologies

The groups are renamed Frontend Engineering, Backend Engineering, Mobile Engineering, AI and Data, Databases, and Cloud and DevOps. Each card links to the relevant service page. Only documented technologies are shown (register C11).

### 8. Service pages

- **New "Why PriFab" sections:** AI Engineering, Software Engineering and Data Services each have their own, written for that service rather than shared.
  - **AI:** built inside your systems, controlled by design, engineering not demos, hands-on AI experience.
  - **Software:** end-to-end delivery, documented work, our own products, working software early.
  - **Data:** pilot batch first, your guidelines, review and rework, we also build AI.
- **Already in place:** Staff Augmentation already had a Why PriFab section. The Data Services page keeps its pilot-batch call to action. It has no case studies, because none involve annotation work.

## Test results

**Code checks**

| Check | Result |
|---|---|
| Typecheck | Clean |
| Lint | 0 errors (one existing warning in `AdminDashboard.tsx`) |
| Production build and prerender | Pass |

**Automated QA**

| Check | Result |
|---|---|
| Page checks | 414, at 360, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 px |
| Overflow | None |
| Console errors | None |
| H1 | One per page |
| Images | All have alt text |
| Links | 62 checked, none broken |
| JSON-LD | All valid |
| Titles | No duplicates |
| axe | One colour-contrast issue (small product captions), fixed. The re-run is clean |
| Interaction tests | 189 of 189, after the fix |

The interaction tests include new checks for:

- the duplicate sentence
- the new title, description and OG title
- the hiring CTAs
- the absence of "Learn more"
- the evidence section and the absence of testimonials

**Forms**

All forms are tested with the Supabase request intercepted, so nothing reaches the real database. The tests check required fields, validation, the honeypot, the timing check, the error fallback, the success message and the stored `service` value for each form.

No real staging submission was made. This workspace cannot reach Supabase.

**Lighthouse** (local production preview, Lighthouse 12)

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| Home, mobile | 93 | 100 | 96 | 100 | 3.0 s | 0 | 30 ms |
| Home, desktop | 100 | 100 | 96 | 100 | 0.7 s | 0 | 0 ms |
| Hire developers, mobile | 93 | 100 | 100 | 100 | 2.9 s | 0.002 | 30 ms |

- **Best practices:** the 96 is caused by the blocked Supabase request in the sandbox.
- **Production:** real-world numbers on Hostinger will differ.

## Owner decisions

1. **"Elite VanSales":** the brief lists the product as "Elite VanSales", but the site and the product evidence pack say "VanSales" (register D4). Confirm the name and it is a one-line data change.
2. **Testimonials:** send any approved client testimonials. Each needs the exact wording, the person's name and role, the company, and permission to publish.
3. **Client and partner logos:** only with written permission.
4. **Founder and leadership profile:** add one if you approve publishing it.
5. **Product status:** confirm which secondary products are available now and which are in development.
6. **Staging test:** run one real test enquiry per form on beta after merging.
