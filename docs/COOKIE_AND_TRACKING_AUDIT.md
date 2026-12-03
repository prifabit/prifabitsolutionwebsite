# Cookie and tracking audit (V3.2.2, updated for V3.2.3)

Date: 3 December 2026. Covers the V3.2.2 code, with the V3.2.3 changes in section 9. **Nothing has been deployed.** This is a technical record, not legal advice; the legal review items are in section 8. **Legal review is still pending.** No claim of legal compliance is made.

## 1. What the site did before V3.2.2

V3.2.1 (`src/lib/analytics.ts` at commit `ec000ca`) loaded Google Analytics 4 at startup whenever `VITE_GA_MEASUREMENT_ID` was set:

- There was no consent step. gtag.js was requested, configured and sent page views on the first page load.
- It passed `anonymize_ip: true`. GA4 ignores this setting, because GA4 does not log or store IP addresses, so the Privacy Policy's line "IP anonymisation is enabled" described nothing.
- The Privacy Policy said cookies were used "only for analytics when Google Analytics is enabled, and local browser storage to cache blog content". The blog cache had already been removed in V3, so that part was also out of date.

Whether production sets `VITE_GA_MEASUREMENT_ID` cannot be seen from the repository: `.env.example` leaves it empty and `.env.local` (dummy values) does not set it. **Owner to confirm** (register J1).

## 2. What V3.2.2 does

| Part | File | Role |
|---|---|---|
| Configuration | `src/config/cookieConsent.ts` | The categories, storage key, consent version (1), 12-month expiry and the GA4 measurement ID. The only place to change them |
| Consent manager | `src/lib/cookieConsent.ts` | Reads, validates, saves and broadcasts the visitor's choice. No UI and no tracking code |
| Analytics | `src/lib/analytics.ts` | Loads GA4 only after consent, through react-ga4 imported on demand |
| UI | `src/components/privacy/` | `CookieConsentBanner`, `CookiePreferences` (dialog), `CookieSettingsLink` (footer and policy page), `CookieConsent` (container) |
| Policy | `src/pages/CookiePolicy.tsx`, `src/pages/PrivacyPolicy.tsx` | Draft text for legal review |

No dependency was added. A third-party consent platform (CMP) was not used: the site has one optional technology (GA4). A small, tested module avoids another external script that would itself run before consent, plus its cost, so the banner adds no network request. If PriFab later adds advertising tags or runs Google Ads in the EEA or UK, revisit this: Google requires a Google-certified CMP for some advertising uses.

### Categories

| Category | Shown as | Why |
|---|---|---|
| Strictly necessary | Always active, no control | The consent record itself, and the admin sign-in token (administrators only) |
| Analytics | Switch, **off by default** | Only when a GA4 measurement ID is configured for the build. Names Google Analytics 4 |
| Marketing | "Not used", no control | No advertising, remarketing or marketing technology exists on the site. Not activated for hypothetical future use |

If no measurement ID is configured, there is nothing optional to consent to: no banner is shown, and Cookie settings still opens the dialog, which then says analytics is not enabled.

### Google Analytics and Consent Mode

This is Consent Mode's **basic** implementation: Google's script is not loaded at all until the visitor allows analytics.

1. **At startup, before any Google code:** `gtag('consent', 'default', { analytics_storage, ad_storage, ad_user_data, ad_personalization: 'denied' })` is queued in `window.dataLayer`, and GA's opt-out flag `window['ga-disable-<ID>']` is set to `true`. Nothing is requested from Google.
2. **When analytics is allowed:** the flag is cleared and `gtag('consent', 'update', { analytics_storage: 'granted' })` is queued. Then react-ga4 is imported and loads `https://www.googletagmanager.com/gtag/js?id=<ID>`, queuing `js` and `config` with `send_page_view: false`. One page view is sent for the current page. The advertising signals are never updated, so they stay `denied`.
3. **On later route changes:** the router sends one page view per route. Page views are de-duplicated, so granting consent on a page and the router's own call for that page never count it twice. A second initialisation is impossible (one loader promise). *V3.2.3:* every consent decision now carries a sequence number, and a download of react-ga4 that finishes after a later decision is ignored (section 9).
4. **When analytics is refused:** nothing from Google is loaded on any page, now or on later visits.
5. **When analytics is withdrawn:** the opt-out flag is set, `gtag('consent', 'update', { analytics_storage: 'denied' })` is queued, `_ga`, `_ga_*`, `_gid` and `_gat*` cookies are deleted for the host and its parent domains, and every later page view or event is dropped before it reaches gtag. gtag.js already in memory stays loaded until the next page load (a script cannot be unloaded) but sends nothing; the next page load does not request it.

`trackEvent` and `trackCta` (the call-to-action and form events) do nothing without consent.

### Stored consent record

`localStorage['prifab-cookie-consent']`, for example:

```json
{"version":1,"decision":"accept_all","choices":{"analytics":true,"marketing":false},"timestamp":"2026-12-03T11:07:35.386Z"}
```

- **Fields:** decision (`accept_all`, `reject_optional` or `custom`), the categories allowed, the time of the choice and the configuration version. No identifier, IP address, user agent, profile or fingerprint, and nothing is sent to a server.
- **Discarded and asked again when:** the record is missing, is not valid JSON, has another version, has an unknown decision or non-boolean choices, has a missing or future timestamp, or is older than 12 months. Invalid records are deleted.
- **Material changes:** change `version` in the configuration (for example when a category is added) and every visitor is asked again.
- **What does not count as consent:** closing the dialog (Escape, close button or backdrop), or ignoring the banner and browsing.
- **Categories:** a stored "true" for a category that is not in use (for example marketing) has no effect.
- **Other tabs:** a choice made in one tab applies in other open tabs.

Using localStorage for this record does not itself need consent: it is strictly necessary to remember the visitor's choice. **Legal review to confirm** (register J5).

## 3. Storage and requests actually observed

These are the results of browser inspection on the local production build, made with the test ID `G-QATEST1234`. Supabase requests were answered locally with an error, so no real database was contacted.

Source files:
- `qa-output/cookie-audit.json`: the QA run, section 8
- `evidence/route-audit.json`: all 42 sitemap routes in each state

| State | localStorage | sessionStorage | Cookies | Requests to other hosts (all 42 routes) |
|---|---|---|---|---|
| First visit, no choice | none | none | **none** | Supabase (blog posts, job listings) only. **No Google request** |
| Reject optional | `prifab-cookie-consent` | none | **none** | Supabase only. **No Google request** |
| Accept all | `prifab-cookie-consent` | none | `_ga` (from the stand-in, see below) | Supabase; `www.googletagmanager.com` once per page load; `www.google-analytics.com/g/collect` for page views and CTA events |
| After withdrawal | `prifab-cookie-consent` | none | **none** (deleted) | No further collect request; gtag.js not requested on the next load |

**Admin area only, not visited by the public:**
- `sb-<project-ref>-auth-token` (localStorage): the Supabase sign-in session, written only when an administrator signs in
- `adminBlogPosts` and `adminClients` (localStorage): written by the dashboard

**The site sets no first-party cookie of its own.** The public pages load no font, image or script from a third party. Fonts are self-hosted.

### Limitation: Google's real script could not be loaded here

This environment's network proxy blocks `www.googletagmanager.com`, so the real gtag.js could not be fetched. The QA suite replaces it with a small stand-in that:
- follows the same `dataLayer` protocol
- honours Consent Mode and the opt-out flag
- sets a `_ga` cookie and sends one `/g/collect` request per page view or event

This proves when the site loads Google's script and what it tells it. It does **not** prove which cookies Google sets or how long they last. The `_ga` cookie above, with its 400-day lifetime, comes from the stand-in, not from Google.

**On staging, with the real measurement ID:**
1. Open the site in a clean browser profile with DevTools open: Network tab with "Preserve log" ticked, and the Application tab's Cookies and Local storage views.
2. **First visit:** confirm there is no request to `googletagmanager.com` or `google-analytics.com`, no cookie, and that `dataLayer` holds only the consent default.
3. **Accept all:** confirm one gtag.js request, `gcs=G101` (analytics granted, ads denied) on the `/g/collect` requests, and the `_ga` and `_ga_<container>` cookies. Record their exact names and expiry dates in the Cookie Policy.
4. **Withdraw in Cookie settings:** confirm the cookies are deleted, no further collect request is sent, and the next page load does not request gtag.js.
5. **Reject optional in a new profile:** confirm no Google request on any page.
6. **GA4 DebugView or Realtime:** confirm one page view per navigation and no duplicates.

## 4. Tests (QA section 8, 44 checks, plus 7 Hire checks)

All run in the full QA suite (`QA_GA_ID=G-QATEST1234`); see `FINAL_QA_REPORT.md`. Summary:

**First visit**
- Banner with the approved wording and a Cookie Policy link.
- Three buttons. Accept all and Reject optional are identical in colour, size, weight, height and width.
- Not a modal.
- Consent default is all denied; nothing else is queued.
- No Google request, no cookie, nothing stored.
- Browsing and clicking with the banner open stores and sends nothing.

**Accept all**
- Only the four fields are stored.
- The consent update comes before `js` and `config`, and ad signals are never granted.
- gtag.js loads once and sends one page view.
- `ad_storage` is denied on collect requests.
- The `_ga` cookie appears only after consent.
- Route changes send one page view each with no second initialisation.
- A CTA event is sent.

**Returning visitor**
- No banner, and one page view per load.

**Withdrawal**
- The footer reopens the dialog with the current choice.
- Saving sets the opt-out flag, sends the denied update and deletes cookies.
- Focus returns to the footer.
- Navigation and clicks then send nothing.
- The next load does not request gtag.js.

**Reject optional (mobile)**
- Stored, and nothing loads across pages and reloads.

**Custom choice**
- Necessary is always active, analytics is a switch that is off, and marketing is "Not used".
- The dialog has the three required buttons.
- Analytics can be enabled on its own while marketing and ad signals stay off.
- A tampered marketing grant is ignored.

**Keyboard and focus**
- The dialog opens with focus on its heading.
- Tab and Shift+Tab stay inside the dialog.
- The switch toggles with Space.
- Escape closes without saving and returns focus to the banner.
- The backdrop and the close button store nothing.
- The banner works from the keyboard and announces the choice.

**Stored records:** seven invalid, outdated, expired or tampered records are discarded and the visitor is asked again.

**Two tabs:** they stay in step.

**Layout**
- No overflow with the banner or the dialog at all 8 widths.
- The banner is at most 40% of the viewport height.
- The end of the footer is never hidden.
- The open mobile menu sits above the banner.

**Accessibility:** axe finds no violations with the banner (3 pages, 2 widths) or the dialog open.

**Footer and policy pages**
- Footer Cookie settings works on 10 page types and is present on every route at every width (section 1).
- The Cookie Policy content and its in-page button work.
- The Privacy Policy is corrected.

**Builds**
- The prerendered homepage has no banner and no Google code, and the main bundle does not contain the gtag loader.
- No-ID build (run separately with `QA_ONLY=consent` and no `QA_GA_ID`): no banner, no dataLayer and no request, and the dialog shows analytics as not used.

## 5. Performance (measured, local preview, test-ID build)

- **Main JavaScript bundle:** 222.7 kB (72.4 kB gzip), against 221.8 kB (72.3 kB gzip) in V3.2.1: +0.9 kB, +0.1 kB gzip. The consent manager and UI were added, and react-ga4 moved out of the main bundle into its own chunk (12.8 kB, 4.6 kB gzip), downloaded only after consent. In a build without a measurement ID that chunk is not emitted at all.
- **Prerendered homepage:** the banner is not in the HTML. It renders after hydration as a fixed element, so it does not delay first paint and is not the LCP element.

**Lighthouse, first visit (banner showing):**

| Page | Mobile (3 runs) | LCP | CLS | Desktop |
|---|---|---|---|---|
| Home | 99/100/100/100 in all 3 runs | 2.0 s in all 3 runs, the same as the V3.2 median | 0 | 100/100/100/100, LCP 0.4 s |
| `/hire-developers` | 96/100/100/100 in all 3 runs | 2.5 s, the same as V3.2.1 | 0.002 (V3.2.1: 0) | 100/100/100/100, LCP 0.6 s |
| `/cookie-policy` | 97/100/100/100 (1 run) | 2.3 s | 0.002 | not run |

The 0.002 CLS on `/hire-developers` comes from the banner's own text re-wrapping when the web font finishes loading. Lighthouse attributes it to `#cc-banner-text`, with "Web font loaded" as the cause. It is far below the 0.1 "good" threshold, and no page content moves.

## 6. Accessibility

**Banner**
- A labelled region (`aria-labelledby`, `aria-describedby`), not a modal, placed after the header in the DOM so keyboard users reach it early.
- Buttons are at least 44 px tall.
- Space is reserved under the page so it never hides the footer.

**Dialog**
- `role="dialog"`, `aria-modal="true"`, labelled and described.
- Focus moves to the heading and stays inside. Escape closes it, and focus returns to the opener: the footer link, the banner button or the policy page button.
- Page scroll is locked while it is open.
- The analytics control is a native checkbox with `role="switch"` and a visible label.

**Announcements:** choices are announced in a polite live region.

**Motion:** transitions are disabled under reduced motion. There is no entrance animation.

## 7. Change control

- **To add a category** (for example advertising): add it to `CATEGORIES` with `active: true` only when the technology really exists, raise `version`, add the technology's loader behind `hasConsent()`, and update the Cookie Policy and this audit.
- **Never call GA, gtag or react-ga4 directly.** Use `trackEvent`, `trackCta` and `trackPageView` from `src/lib/analytics.ts`, which check consent.
- **Do not set a cookie** from site code without adding it to the policy and, unless it is strictly necessary, putting it behind consent.

## 8. Open items for the owner and legal review

These are listed as J1–J12 in `CONTENT_VERIFICATION_REGISTER.md`. Summary:

1. **J1:** confirm whether production sets `VITE_GA_MEASUREMENT_ID`, and which GA4 property it is.
2. **J2–J4:** the Hire a Developer items: technologies, seniority and process claims.
3. **J5:** legal review of the Cookie Policy and Privacy Policy drafts under UK GDPR and PECR, EU GDPR and the ePrivacy Directive, and India's DPDP Act 2023. This covers the opt-in model for all visitors, the strictly necessary classification of the consent record, the 12-month re-consent period and the wording of the banner.
4. **J6:** confirm the GA4 cookie names and lifetimes on staging (section 3) and add them to the Cookie Policy.
5. **J7:** GA4 settings in Google's admin (not in the code): data retention period, Google signals off, and ads personalisation off. The site keeps the ad signals denied, but the property settings should match.
6. **J8:** the Google Analytics data processing terms accepted in the GA4 admin, and international transfer wording in the Privacy Policy.
7. **J9:** Supabase (the database host) receives the visitor's IP address when the blog, careers and enquiry forms call it. That is needed for the service, so no consent is involved. The Privacy Policy names Supabase; legal review should confirm the processor wording and the transfer basis.
8. **J10:** no claim of legal compliance is made anywhere on the site. Keep it that way until the review is complete.

## 9. V3.2.3 update

### Edge cases fixed

**A. Withdrawal while react-ga4 is still downloading.** In V3.2.2, if the visitor accepted analytics and then withdrew before the react-ga4 chunk had arrived (a slow connection, or a quick change of mind), the pending download could still initialise GA4 and send a page view after the withdrawal. V3.2.3 numbers each consent decision. When the download finishes, GA4 is initialised only if no later decision has been made and analytics is still allowed. So after a withdrawal during the download:
- GA4 is not initialised and the Google script is not added
- the opt-out flag stays on
- no page view or event is sent
- the pending download cannot override the later decision

**B. Re-consent on the same page.** After a withdrawal, allowing analytics again on the same page:
- resumes measurement
- counts the current page exactly once
- does not initialise GA4 a second time (the loaded library is reused)

Saving an unchanged choice does not add a page view.

### Tests added (QA section 8, deterministic)

The react-ga4 chunk is held back by the test until the test releases it, so "withdraw before the download finishes" happens every time rather than by chance. No real Google request is made: gtag.js is the QA stand-in. There are 11 new checks. They cover the brief's ten items, with 3 and 4, and 7 and 8, each checked together:

1. First visit loads neither react-ga4 nor gtag.js.
2. After Accept all, react-ga4 is requested and nothing is configured or sent while it downloads.
3. and 4. Withdrawing before it resolves stops initialisation: no Google script, the opt-out flag stays on and nothing is sent.
5. Withdrawing after load stops measurement.
6. Navigating while denied sends nothing.
7. and 8. Re-enabling on the same page sends exactly one page view, with no second initialisation.
9. After renewed consent, each route change sends exactly one page view.
10. The advertising signals stay denied throughout.

There are also three extra checks:
- allowing analytics after the cancelled start works
- saving an unchanged choice adds no page view
- accept, withdraw and accept again during the download initialises GA4 once and counts the page once

**Proof that the tests detect the bug:** the same test file was run against a V3.2.2 build. It scored 50 of 56. The 6 failures were:
- five consent edge checks (3 and 4, 6, 7 and 8, the unchanged-choice check, and 9)
- the path guard check, which is also new in V3.2.3 (see the remediation report, section 3)

On V3.2.2, withdrawing during the download still initialised GA4: `js` and `config` were queued after the withdrawal. Re-consent then sent no page view for the current page. On V3.2.3 the section scores 56 of 56. Evidence: `qa-consent-on-v322.txt`, `qa-consent-on-v322-failures.txt` and `qa-consent.txt`.

### Storage and requests (re-audited)

`scripts/route-storage-audit.mjs` (new, in the repository) repeats the V3.2.2 route audit on all 42 sitemap routes. It adds a fourth state: accepted, then withdrawn, then every route visited. Results (`route-audit.json` in the V3.2.3 evidence folder) match V3.2.2:
- **No choice:** nothing stored, no cookie, no Google request.
- **Reject:** only `prifab-cookie-consent` is stored; no cookie, no Google request.
- **Accept:** `prifab-cookie-consent` plus the stand-in's `_ga`; gtag.js and collect requests.
- **Accepted then withdrawn:** only `prifab-cookie-consent` is stored, **no cookie and no request to any Google host** on all 42 routes visited after the withdrawal. The same limitation applies: Google's real script cannot be loaded here, so cookie names and lifetimes from Google are not represented.

### GA4 enhanced measurement: possible duplicate page views (owner or staging action)

GA4 web data streams have "Enhanced measurement" switched on by default. One of its options, **"Page changes based on browser history events"**, makes gtag.js send its own page view whenever a single-page app changes the URL. This site already sends exactly one page view per route itself. If that option is on, GA4 may count each navigation twice.

**Action:** in GA4, go to Admin → Data streams → (the web stream) → Enhanced measurement → Page views → Show advanced settings. Turn off "Page changes based on browser history events". Then confirm in DebugView on staging that one navigation gives one page view. This is a GA4 property setting, not code, and it cannot be checked from this repository. Register item K1.

After withdrawal, the opt-out flag should also stop enhanced-measurement hits (scrolls, outbound clicks and similar). Confirm this on staging (step 7 below).

### Staging checklist for the real GA4 script (replaces section 3's list)

Use the real measurement ID on a staging deployment. Use a clean browser profile, DevTools open, Network "Preserve log" ticked. Write down what you observe. **Do not copy cookie names or lifetimes from documentation or from this audit into the Cookie Policy; use only what staging shows.**

1. **First visit.** Expect:
   - no request to `googletagmanager.com` or `google-analytics.com`
   - no cookie
   - `dataLayer` holds only the consent default (all four signals `denied`)
2. **Accept all.** Expect:
   - one `gtag/js` request
   - `/g/collect` requests carrying the consent state for analytics granted and ads denied (the `gcs` parameter; record the value seen)
   
   In Application → Cookies, record every cookie that appears: its exact name, domain, path and expiry date. These go into the Cookie Policy table (register J6).
3. **Navigate** to three pages. Expect exactly one `page_view` per navigation in the Network tab and in GA4 DebugView. If there are two, see the enhanced measurement action above.
4. **Withdraw while loading.** In a new profile, throttle the network to "Slow 3G", click Accept all and immediately open Cookie settings and switch analytics off. Expect:
   - no `gtag/js` request after the withdrawal, or if it was already in flight, no `/g/collect` request at all
   - no Google cookie
5. **Withdraw after load.** Expect:
   - the Google cookies recorded in step 2 are deleted
   - no further `/g/collect` requests while you browse
   - the next page load does not request `gtag/js`
6. **Re-consent on the same page.** Switch analytics back on without reloading. Expect exactly one `page_view` for the current page and no second `gtag/js` request.
7. **Enhanced measurement after withdrawal.** With analytics withdrawn, scroll to the bottom of a long page and click an outbound link (for example the LinkedIn link in the footer). Expect no `/g/collect` request.
8. **Reject optional** in a new profile. Expect no Google request on any page, including after reloads.
9. **Cookie lifetimes.** After step 2, check that the recorded expiry dates match what the Cookie Policy says. If GA4 settings (for example a changed cookie expiration in the data stream's tag settings) make them differ, update the policy, not the observation.

### Unchanged
- The banner, the preferences dialog and the categories (Strictly necessary, Analytics, Marketing "Not used") are unchanged in design and wording.
- The Cookie Policy and Privacy Policy text are unchanged. They are still drafts for legal review (J5).

