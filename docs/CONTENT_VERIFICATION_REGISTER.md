# Content verification register

These are public claims that need the owner to confirm them before launch. Each one is still live in neutral wording, unless the Status column says otherwise. When an item is confirmed, record who confirmed it and the date, then update the source file.

Status values:
- **Verify:** the owner must confirm it.
- **Legal:** needs legal review.
- **Removed:** taken off the public site until it is confirmed.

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
| A9 | Blog author "Dr. Shaikh Husen" on built-in articles | Blog, BlogPosting JSON-LD | Original site | Verify the name and permission |

## B. Delivery and commercial promises

| # | Claim | Location | Status |
|---|---|---|---|
| B1 | Clients can interview shortlisted engineers before they start | Home (models, steps), staff augmentation, services | Verify. Standard practice, but must be true for every engagement |
| B2 | "Technical screening by PriFab before profiles reach you" | Staff augmentation | Verify |
| B3 | "Agreed overlap with your core business hours" | Staff augmentation | Verify |
| B4 | Dedicated team may include QA and a delivery lead | Home, dedicated teams service | Verify that PriFab can staff these roles |
| B5 | Project-based delivery, with PriFab responsible for planning, engineering and testing | Home, custom software service | Verify capacity for fixed-scope delivery |
| B6 | "Monthly review from PriFab" / "regular check-ins" | Staff augmentation, Home | Verify |
| B7 | Notice periods and allocation changes agreed in the contract | Home, About, services | Verify against the standard contract |
| B8 | Reply-time promises ("within one business day") | Removed from 5 places | Removed. Reinstate only if PriFab commits to it |
| B9 | Replacement of engineers who are not a fit | Removed | Removed |
| B10 | Engineers dedicated exclusively to one client | Removed | Removed |
| B11 | Onboarding within the first week | Removed | Removed |

## C. Services, roles and technologies

| # | Claim | Location | Status |
|---|---|---|---|
| C1 | Roles offered: React/Next.js, React Native, Node.js/NestJS, full stack, Angular, Python/Django, PHP/Laravel, Android/iOS, DevOps, QA, UI/UX | Staff augmentation | Verify that each can be staffed now |
| C2 | Technologies marked as offered but not in a case study (Next.js, Angular, Vue, Flutter, NestJS, Django, PHP/Laravel, .NET, MySQL, MongoDB, Redis, Azure, Docker, Kubernetes, ML, computer vision, data annotation) | Technologies, Home | Verify |
| C3 | Service pages: data engineering and annotation, digital transformation, cloud and DevOps modernisation, IT outsourcing | `src/data/services.ts` | Verify that they are actively offered. Not featured on the homepage |
| C4 | Industries pages: wording beyond the case study evidence | `src/pages/Industries.tsx` | Verify |

## D. Products

| # | Claim | Location | Status |
|---|---|---|---|
| D1 | Six PriFab products (VanSales, Merchandising Platform, HRMS, Admission and Fees, CRM, Billing) exist and can be demonstrated | `src/pages/Products.tsx` | Verify |
| D2 | Feature lists for each product (messaging-bot inventory queries, GPS tracking, biometric attendance, multi-currency and others) | Products | Verify each feature |
| D3 | "Each can be configured for your organisation" | Products hero | Verify |

## E. Case studies

All 13 are anonymised. Publication approval is tracked in `CASE_STUDY_ATTRIBUTION_STATUS.md`. Real names are held only in the confidential register outside the repository.

## F. Legal

| # | Item | Status |
|---|---|---|
| F1 | Privacy Policy (draft, governing law India, mentions Supabase and GA4) | Legal |
| F2 | Terms and Conditions (draft) | Legal |
| F3 | Describing contractors or former staff as "PriFab engineers" in case studies | Legal / Verify |
| F4 | Cookie consent for GA4 for UK and EU visitors (GA4 loads when `VITE_GA_MEASUREMENT_ID` is set; there is no consent banner) | Legal. Needed before launch if the site targets the UK or EU |
