# Security remediation report

Date: 3 December 2026. Scope: the findings of the independent V2 audit, plus everything found while fixing them.

**Status: not applied to any database.** The Supabase migration has been run only against a local PGlite (Postgres 17) emulation. Nothing was deployed, and no live data was read or changed.

## 1. Findings: confirmed or corrected

| # | Audit finding | Verified in code? | Result |
|---|---|---|---|
| S1 | `hasAdminRole` returned `true` when the `is_admin()` RPC failed, so the dashboard rendered on errors | **Confirmed.** The earlier remediation log called this "falls back safely". That statement was wrong and has been corrected | Fixed |
| S2 | The auth state listener set "authenticated" for any session, which bypassed the role check | **Confirmed** | Fixed |
| S3 | `AdminLogin` `handleChange` called `onLogin(true)`, so typing after a failed login could unlock the dashboard | **Confirmed** | Fixed. The component was deleted |
| S4 | On `/admin/login`, an existing session was treated as admin | **Confirmed** | Fixed |
| S5 | Legacy permissive RLS policies (`authenticated` could manage content and read enquiries) | **Confirmed** in the two original migrations | Fixed in the migration (not applied) |
| S6 | Rate limiting could be raced, and trusted a spoofable IP header | **Confirmed** in the earlier draft: count-then-insert with no lock, and the left-most `X-Forwarded-For` entry | Fixed in the migration, with documented limits |
| S7 | **New, found by the QA run in this pass:** the rewritten role check could hang on "Verifying access…" for ever. A repeated auth event re-ran the effect and cancelled the in-flight check without starting a new one | Found by the automated test, reproduced, then fixed | Fixed. It fails closed (no dashboard), but locked out real admins |

## 2. Client-side admin access (`src/lib/adminAccess.ts`, `src/pages/Admin.tsx`)

- **One decision point.** `interpretRoleResponse` returns `admin` only for a strict `data === true`. `false` means denied. Any error, network failure, `null`, string or object means error.
- **States:**
  - Loading or checking → "Verifying access…".
  - No session → redirect to `/admin/login`.
  - Denied → "No admin access", with Sign out. No admin data is requested.
  - Error → "Could not verify access", with Try again and Sign out. The user is not signed out automatically.
- **Auth listener.** It only stores the session. It never calls Supabase (which avoids the supabase-js deadlock) and never grants access. The role check runs once per user and retry, and a result is applied only if it belongs to the latest check. A token refresh for the same user does not cause a re-check or a loop.
- **Login.** There is one implementation, `src/components/admin/AdminLoginForm.tsx`. Typing only clears the error. A successful sign-in navigates to `/admin`, which runs the role check. `/admin/login` with an existing session also goes to `/admin`, so the role check always decides.
- **The browser is not the security boundary.** RLS is. These changes stop the UI from showing the dashboard to the wrong person. The migration stops the wrong person from reading or changing data.

### Tests run (automated, `npm run qa`, Supabase auth and RPC mocked in the browser)

| Scenario | Result |
|---|---|
| Valid admin (`is_admin` = true) sees the dashboard | Pass |
| Signed-in non-admin (`false`) is denied | Pass |
| Sign out clears the stored session and returns to login | Pass |
| Unauthenticated visitor is redirected to login | Pass |
| RPC error (HTTP 500): error state, no dashboard, still signed in | Pass |
| Network failure (request aborted): same as above | Pass |
| Unexpected RPC value `null`: same | Pass |
| Unexpected RPC value `"true"` (string): same | Pass |
| Expired session with the refresh rejected: goes to login | Pass |
| `/admin/login` with an existing non-admin session: denied | Pass |
| Failed login, then typing: error clears, no access, no RPC call | Pass |
| Valid credentials for a non-admin: denied | Pass |
| Valid credentials for an admin: dashboard | Pass |

These are browser tests against mocked endpoints. They have **not** been run against a real Supabase project. Run the staging checks in section 5.

## 3. Database migration (`supabase/migrations/20261202120000_harden_admin_and_enquiries.sql`)

### What it does
1. **`admin_users` allow-list.**
   - RLS is enabled, with no policies.
   - `REVOKE ALL` from `anon` and `authenticated`.
   - RLS is deliberately *not* FORCEd. FORCE would make the SECURITY DEFINER `is_admin()` return false for everyone.
2. **`is_admin()`** is SECURITY DEFINER, `SET search_path = public, pg_temp`, and checks `auth.uid()` against the allow-list. Only EXECUTE is granted.
3. **Every existing policy is dropped** on `blog_posts`, `job_postings`, `clients`, `social_media` and `contact_submissions`, by a loop over `pg_policies`. This catches policies with unexpected names too. Then it recreates:
   - Public read: published posts, active jobs, clients and social links.
   - Admin `FOR ALL` on content tables.
   - `"Public submits enquiries"` `WITH CHECK (status = 'new')`.
   - Admin read, update and delete on enquiries. Nobody else can read them.
4. **Constraints** on enquiries: name 1–200, email format, company ≤200, phone ≤50, service ≤100, message 10–5000. They are added `NOT VALID` inside a `pg_constraint` existence check, so existing rows are kept and re-running is safe.
5. **`BEFORE INSERT` guard trigger** (SECURITY DEFINER, not callable by clients). It:
   - takes `pg_advisory_xact_lock`
   - forces `id`, `status = 'new'`, `created_at`, a trimmed name and a lowercased email
   - records `source_ip`
   - enforces 3 per email per hour, 5 per IP per 10 minutes and 30 per minute in total, raising `rate_limited_*`
6. Indexes for the rate-limit queries.
7. **Deletes the placeholder admin row** by its exact known hash.

### Verified locally (`npm run test:db`, PGlite with emulated Supabase roles): 30/30 pass
The tests cover:
- the "before" vulnerability reproduced
- applies cleanly twice
- no legacy policies remain
- `is_admin` for anon, a non-admin and an admin
- anon and non-admins cannot read enquiries
- the admin reads the 2 preserved pre-existing rows, including one that violates the new constraints
- non-admins cannot insert or update posts or delete jobs; the admin can
- unpublished posts are hidden from anon
- `admin_users` cannot be read or written by clients
- server fields are forced
- a spoofed left-most XFF is ignored and `cf-connecting-ip` is preferred
- invalid email and short or long messages are rejected
- the email and IP limits trigger
- the placeholder admin row is removed

### Limits of that verification (be precise)
- **Not concurrent.** PGlite has one connection. The advisory lock is correct by analysis: each statement in the plpgsql function takes a fresh snapshot after the lock is acquired. It has not been tested under parallel load. Test on staging (section 5, step 7).
- **The emulated roles are not Supabase.** Grants, `auth.uid()` and request headers were emulated.
- **IP trust depends on the hosting path.** `cf-connecting-ip` is trustworthy only if every request comes through Cloudflare. The right-most `X-Forwarded-For` entry is trustworthy only if Supabase's own proxy appends it, which is the documented behaviour. Confirm on staging what `request.headers` contains. If neither header is reliable, the per-IP limit is weak, and the email and global limits still apply.
- **Database rate limits are a backstop, not spam protection.** A determined sender can vary emails and IPs. The global limit then protects the inbox, at the cost of blocking real users during an attack.

### Recommendation: Turnstile plus an Edge Function
1. Add Cloudflare Turnstile to both forms. PriFab needs to create a free site key.
2. Post forms to a Supabase Edge Function that:
   - verifies the Turnstile token with Cloudflare
   - applies per-IP limits using the platform-provided client IP
   - inserts with the service role
3. Then revoke anon `INSERT` on `contact_submissions`. Keep the trigger as defence in depth.

This needs a site key and secret from PriFab, and has not been built.

## 4. Other security items
- Blog HTML is sanitised with DOMPurify. The automated test confirms a `<script>` in post content does not execute.
- The public blog no longer reads `localStorage` or bundled fallback content. Its query filters `published = true` on the server, and seeded example rows are filtered on the client as well. Tested.
- CSP is report-only (`.htaccess`, `netlify.toml`). Enforce it after reviewing reports.
- `npm audit` still reports advisories after `npm ci`, mainly react-router 6 (fixed in v7, a major upgrade) and Vite 5 dev-server issues (development only). These are not fixed in this pass.

## 5. Staging-first rollout (owner or developer; do not run on production first)
1. **Create or clone a staging Supabase project.** Restore a recent production backup if possible, so the existing rows and policies match.
2. **Disable public sign-ups.** Go to Authentication → Providers → Email and turn off "Allow new users to sign up". Do this on production as well before the production apply. Otherwise anyone can create an account, although after the migration that account gets no admin rights.
3. **Prepare admin IDs.** Under Authentication → Users, note the UUID of each real administrator. Remove any unknown accounts after checking with the owner.
4. **Back up first.** `pg_dump` the schema and the `public` data, or take a dashboard backup.
5. **Apply.** Paste the migration into the SQL editor, or run `supabase db push` against staging. Then add admins:
   `INSERT INTO public.admin_users (user_id, note) VALUES ('<uuid>', 'Name, role') ON CONFLICT DO NOTHING;`
6. **Verify policies** with the commented verification query at the end of the migration. Expect only the policies listed in section 3, and `relrowsecurity = true` on all six tables.
7. **Permission tests** (use the staging URL and anon key in a local `.env.local`):
   - Signed out: `/blog` loads, `/admin` redirects to login, and a REST `select` on `contact_submissions` returns `[]` or 401.
   - Non-admin account: `/admin` shows "No admin access", and inserting into `blog_posts` returns 401/403.
   - Admin account: the dashboard loads, enquiries are listed, and creating and unpublishing a post works.
8. **Enquiry tests:**
   - Submit the contact form and the hiring form once each, and check the rows: status `new`, lowercased email, `source_ip` filled.
   - Submit 4 times from one email within an hour; the 4th fails with the form's error message.
   - Send about 10 parallel inserts, for example with `curl` and `xargs -P 10`. Confirm no more than the limit are stored. This is the concurrency test PGlite could not run.
   - Inspect `request.headers` to confirm which IP header is present.
9. **Rollback**, if anything fails: `supabase/rollback/20261202120000_harden_admin_and_enquiries.down.sql`.
   - Section A removes the guard trigger and constraints.
   - Section B (commented out) restores the original insecure policies. Use it only as a last resort.
   - Restoring the backup from step 4 is the cleanest rollback.
10. **Production** only after steps 1–8 pass on staging **and the owner approves in writing**. Repeat steps 2–8.

## 6. Database cleanup recommendation (needs owner approval; not executed)
The first migration seeded three example posts with fictional authors (Sarah Johnson, Michael Chen, Dr. Emily Davis). The site already hides them. To remove them from the data as well, **unpublish rather than delete** so nothing is lost:

```sql
-- Run on staging first. Requires owner approval before production.
UPDATE public.blog_posts
   SET published = false
 WHERE slug IN ('digital-transformation-guide-2024','ai-powered-vansales-revolution','smart-admission-ai-chatbots')
    OR author IN ('Sarah Johnson','Michael Chen','Dr. Emily Davis');
```

Also review `clients` and `social_media` rows for stock logos or placeholder links. Their content was not inspected, because no live data was accessed.
