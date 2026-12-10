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

Revised 3 December 2026 (V3.2.2, Hire a Developer refinements and cookie consent): section J added; I2 and I3 wording changed on the site (original wording kept in J3 and J4 for the owner to restore if it is confirmed); F1 and F4 updated.

Revised 3 December 2026 (V3.2.3, controlled remediation): section K added (owner, developer and staging decisions from V3.2.3). No public claim, product name, service or page content was changed in V3.2.3.

Revised 3 December 2026 (V3.2.4, React Router 7, branch `release/v3.2.4`): K2 updated (implemented on the release branch, awaiting owner approval for staging). No public claim, product name, service or page content was changed in V3.2.4. The V3.2.4 owner input register is `release-evidence/V3.2.4/V3.2.4-OWNER-INPUT-REGISTER.md`.

Revised 3 December 2026 (V3.2, refinement and polish): D6 extended to the Merchandising demo CTA; D9 added (Products hero overview); section H added (logo, navigation labels and the standard calls to action). Product names are unchanged.

Revised 9 December 2026 (VanSales evidence pack): the VanSales copy now comes from PriFab's product evidence pack, compiled from the VanSales codebase. D2 updated (messaging-bot inventory queries and payment processing removed for VanSales: the pack found no messaging, payment gateway or SMS integration); D7 updated (VanSales preview replaced); D10 added (real VanSales screenshots).

Revised 10 December 2026 (Asset Management Platform evidence pack): a seventh product added with a full showcase on Products, a Products menu link and a footer link; D1 updated; D11 added.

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
| C10 | Homepage hero copy: H1 "Custom software and digital solutions for growing businesses", the lede, and the four hero service-area headlines and bodies (a carousel until PR 5, now a static list; copy unchanged) | `src/pages/Home.tsx` | Verify. Adapted from the H1 suggested in the V3.1 brief; no figures or client claims |
| C7 | IT services positioning: "An IT services and software company"; outsourcing presented as one complementary offering | Home, About, Services, meta descriptions | Owner decision. Confirms the commercial priority set in the V3 brief |
| C11 | **Homepage technology section (owner-approved wording, 10 December 2026).** The homepage lists only technologies marked `documented` (used in the case studies), across all seven groups including Quality engineering (23 items; the count is derived from `src/data/technologies.ts`, not hard-coded). Heading: "Technologies across our documented projects". Intro: "A selection of technologies used across the projects featured in our case studies. Explore our Technology page for the broader range of tools and platforms we work with." The full list, including the C2 items, is unchanged on `/technologies` | `src/pages/Home.tsx` | **Approved by owner** (PR 5). C2 items stay off the homepage until confirmed |
| C12 | **Company introduction product list (owner-approved, 10 December 2026).** Was "We also build and maintain our own products for field sales, retail execution, HR, billing and education." Now "We also build and maintain our own business software, including solutions for field sales, retail execution, asset management, HR, billing and education." | Home, company introduction | **Approved by owner** (PR 5) |

## D. Products

| # | Claim | Location | Status |
|---|---|---|---|
| D1 | Seven PriFab products (VanSales, Merchandising Solution, Asset Management Platform (added December 2026, D11), HRMS, Admission and Fees, CRM, Billing) exist and can be demonstrated | `src/data/products.ts`, Products, Home, Solutions | Verify |
| D2 | Feature lists for each product (VanSales: replaced in December 2026 by the evidence-pack list, see D10; others: GPS tracking, biometric attendance, multi-currency and others). V3.1 restored "Payment processing" for VanSales from the original site ("Automated payment processing"); the original "40% sales efficiency" claim is still not used | Products, Solutions | Verify each feature |
| D3 | "Each can be configured for your organisation" | Products hero, Home | Verify |
| D4 | **Product name: VanSales, Elite VanSales or VanSales AI.** The site uses "VanSales" (kept as instructed in V3.1). The original site source calls it "VanSales AI" ("AI-Powered Mobile Sales Management"); the V3 brief calls it "Elite VanSales". "Merchandising Solution" is also unconfirmed as the final name. The live page could not be fetched from the build environment (proxy blocks the domain) | Products, Home, Solutions, footer, contact form, `src/data/products.ts` (one `name` field) | **Owner decision, open.** Choose one of the three names. A rename is a one-line data change plus the CTA labels that include the name |
| D5 | Target customer and "what it changes" lines for each product (for example "Distributors, wholesalers and FMCG companies with field and van sales teams") | `src/data/products.ts` | Verify. Written in V3 as plain restatements of the listed features; no metrics |
| D7 | Product showcases: the problem statements, "Who it is for" lists, grouped capabilities and five-step "How it works" workflows for VanSales and the Merchandising Solution, and the two illustrative interface previews (labelled "Illustrative interface, not a product screenshot") | `src/data/products.ts` (`showcase`), `src/components/products/*`, Products | Verify. Each step restates a listed feature. **VanSales preview replaced with a real screenshot (D10).** Replace the Merchandising preview when PriFab supplies screenshots |
| D8 | Solutions diagram "How the two products fit together" (field sales with VanSales, head office view from sales analytics and the performance dashboard, stores with the Merchandising Solution) | `src/pages/Solutions.tsx` | Verify that this is how the products are used together; it claims no integration beyond the listed features |
| D6 | Product demo CTAs ("Request a VanSales demo", and since V3.2 "Request a Merchandising demo" in the Products menu, Products hero and Products closing band) imply a demo can be arranged | Products, Home, Solutions, header menu | Verify a demo environment exists for each product |
| D10 | VanSales real screenshots (December 2026): the back office Command Center dashboard, Van Stock Management and Company Settings, and three field app screens (home, orders, customers), supplied by PriFab in the VanSales evidence pack. All use demo data (Store A to D, ORD-DEMO, a `demo-distributor.example` login, +971 50 000 000x numbers). VanSales facts limited to features marked "Live" in the pack; partial or planned items are not claimed (live FTA e-invoicing, direct SAP/Dynamics/Oracle connectors, AI shelf analysis, Bluetooth printing, multi-company) | `src/data/products.ts` (VanSales `showcase.hero`, `showcase.screens`), `public/products/vansales/`, Products | Supplied by PriFab for website use. **Owner to confirm** the product name (D4), the market wording (the product is built for UAE VAT, TRN and Arabic invoices), and that the analytics and routes screens stay out (they showed an empty forecast chart labelled "Predictive AI" and an "Invalid Date") |
| D11 | Asset Management Platform (December 2026): showcase copy and four real screenshots (operations dashboard, asset register, Scan Center, device registry) from PriFab's evidence pack. All demo data (`admin@example.com`, TENANT_A, AST-DEMO and DEV-*-01 identifiers). Copy limited to features marked "Live"; not claimed: AI, notifications, ERP or accounting integrations, vehicle, procurement or software discovery modules, Excel or large background exports, other languages, a hosting model (SaaS or on-premise), certified scanner models. Software asset management is described as an optional module. CTA is "Ask about the Asset Management Platform" (general products enquiry), not a demo | `src/data/products.ts` (`asset-platform`), `public/products/asset-platform/`, Products, Products menu, footer, Products hero list | Supplied by PriFab for website use. **Owner to confirm** the product name (the app shows "AssetPlatform" and "Enterprise EAM"), the hosting model, and whether a demo can be offered. Screenshots come from a development build: every screen shows a "DEV" badge, and the allocation, asset detail, reports, software and administration screens were left out because they show raw IDs or internal engineering notes. Re-capture from a production build with seeded data for a cleaner set, plus mobile app screens |
| D9 | Products hero overview (V3.2): a schematic of VanSales (a route list) and the Merchandising Solution (a shelf check), with the other four products named underneath. Captioned "Illustrative overview, not product screenshots" and hidden from screen readers | `ProductFamilyVisual` in `src/components/products/ProductPreviews.tsx`, Products | Verify. Shows only listed capabilities. Replace with approved real screenshots when supplied |

## E. Case studies

All 13 are anonymised. Publication approval is tracked in `CASE_STUDY_ATTRIBUTION_STATUS.md`. Real names are held only in the confidential register outside the repository.

## F. Legal

| # | Item | Status |
|---|---|---|
| F1 | Privacy Policy (draft, governing law India, mentions Supabase and GA4). V3.2.2: GA4 described as consent-based, the "IP anonymisation is enabled" line removed (GA4 has no such setting), the out-of-date blog cache line removed, Hire a Developer form details added, link to the Cookie Policy | Legal (see J5) |
| F2 | Terms and Conditions (draft) | Legal |
| F3 | Describing contractors or former staff as "PriFab engineers" in case studies | Legal / Verify |
| F4 | Cookie consent for GA4 | **Implemented in V3.2.2** (opt-in banner, preferences, GA4 only after consent). Legal review still open: see J5–J10 |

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

## J. V3.2.2: Hire a Developer refinements, cookie consent and legal

Changed on 3 December 2026 for V3.2.2. On the Hire a Developer page, wording that promised developer availability was made conditional; each change is listed here with the original text, so the owner can restore it after confirming. The technologies, the categories and the three engagement options are unchanged. The cookie items cover the new consent banner, the Cookie Policy and the Privacy Policy changes. Details: `docs/COOKIE_AND_TRACKING_AUDIT.md`.

| # | Item | Location | Status |
|---|---|---|---|
| J1 | **Is GA4 used in production?** The banner appears only when `VITE_GA_MEASUREMENT_ID` is set for the build. The repository does not show whether production sets it, or which GA4 property it is | Hosting environment variables (Netlify / Hostinger build) | **Owner decision, open.** If GA4 is wanted, set the ID for staging first and run the staging checks in the audit, section 3 |
| J2 | **Technologies you can request (per technology).** The ten technologies stay on the page as technologies a client can ask for, not as a promise that developers are available. Evidence in PriFab's own case studies (`src/data/technologies.ts`, `documented` flag): **React** yes, **Node.js** yes, **React Native** yes, **PostgreSQL** yes. **Not documented in a case study:** **Next.js**, **Angular**, **Vue.js**, **NestJS**, **PHP**, **Laravel** | `/hire-developers` hero, Technologies section and form checkboxes | **Verify each one.** Remove any technology PriFab cannot staff, or confirm it. Vue.js, PHP and Laravel were already flagged in I2 |
| J3 | **Seniority and availability claims (changed).** Hero panel was "Mid-level and senior developers working with" and is now "Technologies you can ask for", plus the line "Availability depends on the role, seniority and start date. We confirm it with you before anything is agreed." The Technologies heading was "Developers for the stacks we work with", with the intro "These are the core technologies in PriFab's client work", and is now "Technologies you can request", with an intro saying availability is confirmed after the discovery call. The hero, the form intro and the success message said PriFab would come back with "suitable profiles"; they now say "confirm what we can offer". The form still offers the experience levels mid-level, senior, a mix, and not sure | `/hire-developers`, `HireDeveloperForm` | **Verify.** If PriFab can confirm mid-level and senior developers in these technologies, the original wording can be restored |
| J4 | **Selection step (changed).** Was "PriFab screens developers technically and shares a shortlist of profiles with relevant project experience". It is now "Where we can match the role, PriFab screens developers technically and shares profiles with relevant experience. If we cannot, we tell you." The "What happens next" list now says "Where we can match the role, we share profiles for you to interview." Technical screening by PriFab (I3, B-items) is still stated and still needs confirming | `/hire-developers` process and enquiry sections | **Verify** that PriFab screens developers technically before sharing profiles |
| J5 | **Legal review of the cookie and privacy drafts:** the Cookie Policy (new, `/cookie-policy`), the Privacy Policy changes and the banner wording, under **UK** GDPR and PECR, **EU** GDPR and the ePrivacy Directive, and **India's** DPDP Act 2023. Points to confirm: the opt-in model used for every visitor whatever their country; the consent record in localStorage classed as strictly necessary; a 12-month re-consent period; the wording of the categories; whether a record of consent is needed beyond the visitor's browser (nothing is sent to a server at present) | `src/pages/CookiePolicy.tsx`, `src/pages/PrivacyPolicy.tsx`, `src/config/cookieConsent.ts` | **Legal** |
| J6 | **GA4 cookie names and lifetimes.** The Cookie Policy says cookies beginning `_ga` are set by Google and links to Google's cookie page. It does not give exact names or durations, because Google's script could not be loaded in the test environment | Cookie Policy, Analytics section | **Verify on staging**, then add the exact names and expiry to the policy |
| J7 | **GA4 property settings** (Google's admin, not the code): data retention period, Google signals, ads personalisation and data sharing. The site keeps the advertising consent signals denied; the property should match | Google Analytics admin | **Owner** |
| J8 | **Google Analytics terms:** the data processing terms accepted in GA4, and the international transfer wording in the Privacy Policy | Google Analytics admin, Privacy Policy | **Legal** |
| J9 | **Supabase requests from public pages.** The blog, careers and enquiry forms call Supabase, which receives the visitor's IP address. No cookie or storage is set by these calls on public pages (observed). The Privacy Policy names Supabase | Privacy Policy | **Legal.** Confirm the processor wording and the transfer basis |
| J10 | **No compliance claim.** Neither the site nor the docs say the site is "compliant" with any law. Keep it that way until J5 is closed | All pages | Keep |
| J11 | **Search positioning of the two engagement pages.** `/staff-augmentation` now targets engineering capacity for the client's own team (title "Engineering Support and Staff Augmentation", new description, `serviceType` "IT staff augmentation and engineering capacity", menu note "Engineering capacity for your own team"). `/hire-developers` targets individual developers, dedicated teams and project-based engagement (new description, menu note "Developers, dedicated teams or a project"). Both pages stay separate, with their own canonicals; no redirect and no merge. The on-page headings and the three models on `/staff-augmentation` are unchanged, so the overlap in I9 remains | Both pages' `Seo` tags, `PRIMARY_NAV` notes | **Verify the wording.** I9 (keep both or merge later) is still an owner decision |
| J12 | **Engineering support page claim, not changed in V3.2.2:** the Roles intro says "Mid-level and senior engineers. Tell us the skills and seniority you need and we will share relevant profiles." This is the same kind of claim as J3, but it is on a page outside this release's scope | `/staff-augmentation` Roles section | **Verify.** Say if the J3 change should be applied here too |

## K. V3.2.3: remediation decisions and staging items

Added on 3 December 2026 for V3.2.3. None of these change public wording; they are decisions and checks that stand between V3.2.3 and production. Details: `docs/V3.2.3_REMEDIATION_REPORT.md`.

| # | Item | Location | Status |
|---|---|---|---|
| K1 | **GA4 enhanced measurement can double-count page views.** If "Page changes based on browser history events" is on in the GA4 web stream (it is on by default), GA4 may record its own page view on each navigation as well as the one the site sends | GA4 admin → Data streams → Enhanced measurement → Page views → advanced settings | **Owner.** Turn that option off, then confirm one page view per navigation on staging (cookie audit, section 9, step 3) |
| K2 | **React Router 7 upgrade.** `react-router` 6.30.6 had four advisories with no fix in version 6. **V3.2.4 implements the upgrade to 7.18.7 on `release/v3.2.4`** (from `fea0f25`, not from the older trial branch): one import change, `useTransitions={false}` to keep the V3.2.3 loading behaviour, and 11 new QA checks. Full QA 170/170; `npm audit --omit=dev` 0; screenshots pixel-identical; main bundle about 6 kB gzip larger. Not merged, pushed or deployed | `package.json`, `src/entry-server.tsx`, `src/App.tsx`, `release-evidence/V3.2.4/` | **Owner decision.** Approve V3.2.4 for staging (V3.2.4 owner register O-1), then for production only after the Supabase staging run (K3) |
| K3 | **Supabase staging run.** The hardening migration has only been tested on local emulations. Nothing was applied to staging or production | `docs/SUPABASE_STAGING_VALIDATION_PLAN.md` | **Owner and developer.** Provide a staging project, run the plan, record the results. **Production blocker** |
| K4 | **Which client IP Supabase passes to the database** (`cf-connecting-ip` or `x-forwarded-for`). The per-IP rate limit depends on it; it cannot be known without staging | Staging plan, steps 6 and 7 (checks C3, F1, F2) | **Developer, on staging** |
| K5 | **Spam protection beyond the honeypot and timing check.** Recommended: Cloudflare Turnstile plus a Supabase Edge Function (security report, section 3). Needs a site key and secret from PriFab | Forms, Supabase | **Owner decision** |
| K6 | **Admin dashboard scope.** The Enquiries tab lists the latest 200 enquiries, read-only. The database allows admins to update and delete them, but the dashboard has no controls for that, and older enquiries are not shown | `src/components/AdminDashboard.tsx` | **Owner decision.** Say if status changes, deletion or paging are needed (a separate change) |
| K7 | **Development-only advisories** in Vite 5 and esbuild (dev server, Windows editor launching). The fix is Vite 6 or later, a major upgrade of the build tool. They do not affect the built site | `package.json` (devDependencies) | **Developer, later.** Do not expose `vite` dev or preview servers to a network |
| K8 | **Form field limits (done, for information).** Contact and careers form fields now stop at the same lengths the database accepts (for example 5000 characters for a message). Before, longer text was cut off without warning when sent | Contact form, careers form | Done in V3.2.3. No wording changed |

