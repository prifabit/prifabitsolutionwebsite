# Content verification register

These are public claims that need the owner to confirm them before launch. Each one is still live in neutral wording, unless the Status column says otherwise. When an item is confirmed, record who confirmed it and the date, then update the source file.

**No item in this register has been approved.** Every "Verify", "Legal" and "Owner decision" item is open. "Removed" means the claim is not on the public site, not that it was approved or rejected.

Status values:
- **Verify:** live on the site in neutral wording; the owner must confirm it.
- **Legal:** needs legal review.
- **Owner decision:** a choice only PriFab can make (naming, publication).
- **Removed:** taken off the public site until it is confirmed.

Revised 3 December 2026 (V3): A9 reclassified (the blog no longer shows built-in articles); B1–B7 locations updated after the homepage rewrite; C5–C7, D4–D6 and G1–G4 added for the repositioning and blog changes.

Revised 3 December 2026 (V3.1, visual refinement): B12 updated to the seven owner-named stages; B1–B6 locations updated after the engineering support consolidation; C3 updated; C8–C10 added (service deliverables, engagement models, hero copy); C6 extended (solution headlines and outcomes); D2 extended (payment processing restored); D4 rewritten with the three naming options; D7–D8 added (product showcases, sales and distribution diagram).

Revised 3 December 2026 (V3.2 addendum, Hire a Developer): section I added for the new `/hire-developers` page, its form and the homepage link changes.

Revised 3 December 2026 (V3.2, refinement and polish): D6 extended to the Merchandising demo CTA; D9 added (Products hero overview); section H added (logo, navigation labels and the standard calls to action). Product names are unchanged.

## A. Company facts

| # | Claim (public wording) | Location | Origin | Status |
|---|---|---|---|---|
| A1 | "Founded in 2019 and based in India" | About hero (`src/pages/About.tsx`) | Original site | Verify |
| A2 | Primary email `info@prifabit.com` (the original site also showed `contact@prifabit.com`) | `src/lib/site.ts`, footer, contact, forms | Original site | Verify |
| A3 | Phone +91 78800 97779; Indore office +91 731 2999008 (the original also showed +91 731 4995680) | `site.ts` | Original site | Verify |
| A4 | Corporate office, Indore; registered office, Nanded (addresses in `site.ts`) | Contact, About, footer, Organization JSON-LD | Original site | Verify |
| A5 | Dubai office: Office 1304, The One Tower, Barsha Heights | Contact, About | Original site | Verify that it is active |
| A6 | UK presence: "Coventry, United Kingdom" with +44 7799 517086. The street fragment was removed | Contact, About | Original site (incomplete) | Verify, and supply a full address or remove |
| A7 | LinkedIn `linkedin.com/company/prifab-it-solutions` | Footer, JSON-LD `sameAs` | Old seed data | Verify that the URL resolves |
| A8 | Office hours "Monday to Friday, 10:00 to 19:00 IST" | Contact | Original site | Verify |
| A9 | Blog author "Dr. Shaikh Husen" on the 13 built-in articles | Was: Blog, BlogPosting JSON-LD. The articles are no longer published; they are kept unbundled in `content/legacy-blog/` | Original site | **Removed.** Re-publish an article only with owner approval of the content, date and byline. Add the author to `APPROVED_AUTHORS` in `src/lib/blog.ts` only with written permission |

## B. Delivery and commercial promises

| # | Claim | Location | Status |
|---|---|---|---|
| B1 | Clients can interview shortlisted engineers before they start | Engineering support (`/staff-augmentation`), dedicated teams page | Verify. Standard practice, but must be true for every engagement |
| B2 | "Technical screening by PriFab before profiles reach you" | Staff augmentation | Verify |
| B3 | "Agreed overlap with your core business hours" | Staff augmentation | Verify |
| B4 | Dedicated team may include QA and a delivery lead | Dedicated teams service, staff augmentation | Verify that PriFab can staff these roles |
| B5 | Project-based delivery, with PriFab responsible for planning, engineering and testing. The repositioned homepage leads with this | Home (hero, services, delivery approach), Services, Solutions, custom software service | Verify capacity for fixed-scope delivery. **Higher priority now that it leads the site** |
| B6 | "Monthly review from PriFab" / "regular check-ins" | Staff augmentation, dedicated teams service | Verify |
| B7 | Scope, roles and notice terms agreed in writing before work starts | Home (Why PriFab, delivery approach), About, services | Verify against the standard contract |
| B8 | Reply-time promises ("within one business day") | Removed from 5 places | Removed. Reinstate only if PriFab commits to it |
| B9 | Replacement of engineers who are not a fit | Removed | Removed |
| B10 | Engineers dedicated exclusively to one client | Removed | Removed |
| B11 | Onboarding within the first week | Removed | Removed |
| B12 | Seven delivery stages, named in the V3.1 brief: Requirement Discovery, Solution Planning, UI/UX and Architecture, Development, Quality Assurance, Deployment, Maintenance and Continuous Improvement. Each has a one-line description written for the site (for example "Iterative delivery, with working software demonstrated at regular intervals") | Home ("From requirements to long-term support") | Verify that the descriptions match how PriFab delivers. No certifications or guarantees are stated |
| B13 | "Why PriFab" statements: services and products under one roof; experience inside larger teams (count of sectors computed from case studies); written engagements; flexible models | Home | Verify. No figures other than the computed sector count |

## C. Services, roles and technologies

| # | Claim | Location | Status |
|---|---|---|---|
| C1 | Roles offered: React/Next.js, React Native, Node.js/NestJS, full stack, Angular, Python/Django, PHP/Laravel, Android/iOS, DevOps, QA, UI/UX | Staff augmentation | Verify that each can be staffed now |
| C2 | Technologies marked as offered but not in a case study (Next.js, Angular, Vue, Flutter, NestJS, Django, PHP/Laravel, .NET, MySQL, MongoDB, Redis, Azure, Docker, Kubernetes, ML, computer vision, data annotation) | Technologies, Home | Verify |
| C3 | Service pages: Cloud and Application Modernisation (now a principal service, as the V3.1 brief lists it "if genuinely supported"); data engineering and annotation (under AI and Data Solutions); digital transformation (under Custom Software); Project and Workstream Delivery (formerly "IT Outsourcing", under Engineering Support) | `src/data/services.ts`, Services | Verify that each is actively offered. **Cloud and Application Modernisation: confirm it is genuinely supported, or remove it from the principal list** |
| C4 | Industries pages: wording beyond the case study evidence | `src/pages/Industries.tsx`, Home industries list | Verify |
| C5 | New service pages: UI/UX and Product Engineering; Application Maintenance and Support | `src/data/services.ts`, Home, nav | Verify that both are actively offered. Wording is general and makes no client claims |
| C6 | Solutions page: seven solution areas (automation, enterprise and workflow, SaaS and platforms, sales and distribution, HR, data and AI, education), each with a problem headline and two "What should change" lines | `src/data/solutions.ts`, `/solutions`, Home | Verify each area is one PriFab wants to sell. The "What should change" lines are aims, not measured results |
| C8 | "Typical deliverables" and technology chips on each of the 10 principal service cards | `src/data/services.ts` (`deliverables`, `technologies`), Services | Verify. Written in V3.1 from the existing service descriptions; technologies not in a case study are covered by C2 |
| C9 | Engineering Support and Flexible Engagements as one service with three models: individual engineering support, project or workstream delivery, long-term dedicated development teams | Services, `/staff-augmentation`, Home, contact form | Verify that all three models are offered today |
| C10 | Homepage hero copy: H1 "Custom software and digital solutions for growing businesses", the lede, and the four slide headlines and bodies | `src/pages/Home.tsx` | Verify. Adapted from the H1 suggested in the V3.1 brief; no figures or client claims |
| C7 | IT services positioning: "An IT services and software company"; outsourcing presented as one complementary offering | Home, About, Services, meta descriptions | Owner decision. Confirms the commercial priority set in the V3 brief |

## D. Products

| # | Claim | Location | Status |
|---|---|---|---|
| D1 | Six PriFab products (VanSales, Merchandising Solution, HRMS, Admission and Fees, CRM, Billing) exist and can be demonstrated | `src/data/products.ts`, Products, Home, Solutions | Verify |
| D2 | Feature lists for each product (messaging-bot inventory queries, GPS tracking, biometric attendance, multi-currency and others). V3.1 restored "Payment processing" for VanSales from the original site ("Automated payment processing"); the original "40% sales efficiency" claim is still not used | Products, Solutions | Verify each feature |
| D3 | "Each can be configured for your organisation" | Products hero, Home | Verify |
| D4 | **Product name: VanSales, Elite VanSales or VanSales AI.** The site uses "VanSales" (kept as instructed in V3.1). The original site source calls it "VanSales AI" ("AI-Powered Mobile Sales Management"); the V3 brief calls it "Elite VanSales". "Merchandising Solution" is also unconfirmed as the final name. The live page could not be fetched from the build environment (proxy blocks the domain) | Products, Home, Solutions, footer, contact form, `src/data/products.ts` (one `name` field) | **Owner decision, open.** Choose one of the three names. A rename is a one-line data change plus the CTA labels that include the name |
| D5 | Target customer and "what it changes" lines for each product (for example "Distributors, wholesalers and FMCG companies with field and van sales teams") | `src/data/products.ts` | Verify. Written in V3 as plain restatements of the listed features; no metrics |
| D7 | Product showcases: the problem statements, "Who it is for" lists, grouped capabilities and five-step "How it works" workflows for VanSales and the Merchandising Solution, and the two illustrative interface previews (labelled "Illustrative interface, not a product screenshot") | `src/data/products.ts` (`showcase`), `src/components/products/*`, Products | Verify. Each step restates a listed feature. **Replace the previews with approved real screenshots when PriFab supplies them** |
| D8 | Solutions diagram "How the two products fit together" (field sales with VanSales, head office view from sales analytics and the performance dashboard, stores with the Merchandising Solution) | `src/pages/Solutions.tsx` | Verify that this is how the products are used together; it claims no integration beyond the listed features |
| D6 | Product demo CTAs ("Request a VanSales demo", and since V3.2 "Request a Merchandising demo" in the Products menu, Products hero and Products closing band) imply a demo can be arranged | Products, Home, Solutions, header menu | Verify a demo environment exists for each product |
| D9 | Products hero overview (V3.2): a schematic of VanSales (a route list) and the Merchandising Solution (a shelf check), with the other four products named underneath. Captioned "Illustrative overview, not product screenshots" and hidden from screen readers | `ProductFamilyVisual` in `src/components/products/ProductPreviews.tsx`, Products | Verify. Shows only listed capabilities. Replace with approved real screenshots when supplied |

## E. Case studies

All 13 are anonymised. Publication approval is tracked in `CASE_STUDY_ATTRIBUTION_STATUS.md`. Real names are held only in the confidential register outside the repository.

## F. Legal

| # | Item | Status |
|---|---|---|
| F1 | Privacy Policy (draft, governing law India, mentions Supabase and GA4) | Legal |
| F2 | Terms and Conditions (draft) | Legal |
| F3 | Describing contractors or former staff as "PriFab engineers" in case studies | Legal / Verify |
| F4 | Cookie consent for GA4 for UK and EU visitors (GA4 loads when `VITE_GA_MEASUREMENT_ID` is set; there is no consent banner) | Legal. Needed before launch if the site targets the UK or EU |

## G. Blog and insights

| # | Item | Status |
|---|---|---|
| G1 | The 13 built-in legacy articles (dated 2023–24, generic, one author) are not published. Source kept in `content/legacy-blog/` with stock image URLs removed | Owner decision: approve, rewrite or discard each |
| G2 | Three example posts seeded in Supabase with fictional authors (Sarah Johnson, Michael Chen, Dr. Emily Davis) | Hidden by the site. Owner decision on the cleanup SQL in `SECURITY_REMEDIATION_REPORT.md` section 6 |
| G3 | Approved bylines: none. Posts are attributed to "PriFab IT Solutions" in the page and JSON-LD | Owner decision: add names to `APPROVED_AUTHORS` only with written permission |
| G4 | The homepage Insights section appears only when at least one approved post is published | No action. Informational |

## H. Branding, navigation and calls to action (V3.2)

| # | Item | Location | Status |
|---|---|---|---|
| H1 | **Logo.** The header, footer and admin sign-in now show a text wordmark ("PriFab IT Solutions") instead of the previous 237 × 66 px PNG, as the V3.2 brief asks for a placeholder until the official high-resolution logo is supplied. The previous PNG is kept and can be restored in one line | `src/config/brand.ts`, `docs/LOGO.md` | **Owner decision, open.** Supply the official SVG (and a dark-background version if needed), or approve restoring the previous PNG until then |
| H2 | **"Book a consultation"** is the header button and the default closing call to action. It opens the contact form with the new first option "A consultation about my requirements" (stored as `consultation`). The site does not say the consultation is free or give a duration | Header, footer, mobile menu, closing bands, `src/components/forms/ContactForm.tsx` | Verify that PriFab offers consultations and is happy with the wording |
| H3 | **"Request a Merchandising demo"** is used as the button label for the Merchandising Solution, because "Request a Merchandising Solution demo" is long on mobile. The product name itself is unchanged everywhere else | `src/data/products.ts` (`demoLabel`), Products, Solutions, header menu | **Owner decision, open.** Keep the short label or use the full product name |
| H4 | **Menu labels and groups** written for V3.2: "Build software", "Modernise and automate", "Support and extend", "Engineering support" (links to the existing engagement page), "Business management tools" (HRMS, Admission and Fees, CRM, Billing), "See a product in use", "How we deliver" (links to the homepage delivery stages), "Technology expertise" and "Insights" (the blog). Each links to an existing page or section; no page was added | `PRIMARY_NAV` in `src/lib/site.ts`, footer | Verify the labels |
| H5 | **Standard calls to action:** "Book a consultation", "Discuss a software project", "Request a VanSales demo", "Request a Merchandising demo" and "Contact PriFab" replace page-specific labels such as "Discuss your project" and "Start a conversation". Service cards use "Discuss this service" | `CTAS` in `src/lib/site.ts`, all pages | Verify the wording |

## I. Hire a Developer (V3.2 addendum)

Added at the owner's request (3 December 2026): a "Hire a Developer" service at `/hire-developers`, listed in the Services menu under "Support and extend". Content: `src/data/hireDevelopers.ts`, `src/pages/HireDevelopers.tsx`, `src/components/forms/HireDeveloperForm.tsx`. No guarantees, start-date promises, replacement promises or certifications are stated (B8–B11 stay removed).

| # | Claim | Location | Status |
|---|---|---|---|
| I1 | Three engagement options: Hire Individual Developers, Dedicated Development Teams, Project-Based Engagement, with "Best for" and "Who manages the work" for each | `/hire-developers` | Verify that PriFab can staff and run each option |
| I2 | "Mid-level and senior developers" working with React, Next.js, Node.js, NestJS, Angular, Vue.js, React Native, PHP, Laravel and PostgreSQL (the list from the owner brief), described as "the core technologies in PriFab's client work" | `/hire-developers` hero and Technologies section | Verify for each technology, especially Vue.js, PHP, Laravel and PostgreSQL |
| I3 | Process: requirements form, discovery call, technical screening by PriFab, shortlist of profiles, client interviews and decision, terms agreed in writing, codebase walkthrough, agreed time zone overlap, regular reviews on fit and progress | `/hire-developers` (process and "What to expect") | Verify. Restates B1, B2, B3, B6 and B7 |
| I4 | Dedicated teams include "QA and a delivery lead where the work needs them"; a delivery lead runs the team's day-to-day work | `/hire-developers` | Verify. Restates B4 |
| I5 | Project-based engagements: PriFab plans, builds and tests the work, reports against agreed milestones, and shows working software at regular intervals | `/hire-developers` | Verify. Restates B5 and B12 |
| I6 | The enquiry form collects engagement option, role, skills, number of developers, experience, duration, expected start date, budget (free text, in the visitor's currency), details, name, business email, company and phone. It is stored in the existing `contact_submissions` table with `service = "hire-developers"` and the answers in `message`. No table, column or policy was changed | Form; admin dashboard Enquiries tab | Verify that the team watching enquiries knows the new service value. Legal: confirm the privacy policy covers phone numbers and budget information |
| I7 | Structured data: `Service` "Hire a Developer" with an offer catalogue of the three options and `areaServed` India, UAE, UK, US and EU (the same markets as the engineering support page) | `/hire-developers` JSON-LD | Verify the markets |
| I8 | Homepage links changed: hero slide 4 primary button "Request engineers" (contact form) is now "Hire a developer" (`/hire-developers`); the third contact path card "Discuss engineering support" is now "Hire a developer". The engineering support page and the footer also link to the new page; the Services page shows it as a panel under "Support and extend" | Home, `/staff-augmentation`, footer, Services | Verify the wording |
| I9 | **Overlap with Engineering support.** `/staff-augmentation` and `/hire-developers` both describe engagement models. The new page is the hiring landing page (technologies, selection and a detailed enquiry form); the existing page is the overview of engineering support. Both are kept and cross-linked, with their own canonical URLs | Both pages | **Owner decision, open.** Keep both, or later merge one into the other with a redirect, to avoid two pages competing for the same searches |
