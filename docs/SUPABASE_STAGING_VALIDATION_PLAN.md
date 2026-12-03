# Supabase staging validation plan (V3.2.3, reviewed for V3.2.4)

Date: 3 December 2026. Applies to `supabase/migrations/20261202120000_harden_admin_and_enquiries.sql`.

**V3.2.4 (3 December 2026): BLOCKED — OWNER INPUT REQUIRED.** The V3.2.4 release run was unattended and had no staging project, URL, keys or accounts, so no staging step was run and no production credentials were used. The migration, rollback and staging scripts are byte-for-byte unchanged from V3.2.3; their SHA-256 values are in `supabase/staging/MIGRATION-SHA256.txt`. V3.2.4 changes only the website router (React Router 7) and build settings, which do not touch the database. Section 4 now starts with a staging identity check, a checksum check and a backup check (steps 0 to 2).

**Status: prepared, not executed on staging or production.** No staging project, URL or keys were provided, and none were invented. Every result below marked "Local" comes from a database emulation on the build machine, not from Supabase. **Supabase security must not be called verified until section 4 has been run on a real staging project and every check passes.**

## 1. What has been verified so far, and where

| Area | Local emulation | Real staging | Production |
|---|---|---|---|
| Admin allow-list (`admin_users`) cannot be read or written by clients | Pass (PGlite, `npm run test:db`) | Not run | Not run |
| `is_admin()`: false for signed-out and non-admin users, true for an allow-listed admin | Pass (PGlite) | Not run | Not run |
| `is_admin()` and the insert guard are SECURITY DEFINER with a fixed `search_path` | Pass (PGlite) | Not run (query in `02_verify_after_apply.sql`) | Not run |
| RLS enabled on all 7 protected tables; no legacy permissive policy left | Pass (PGlite) | Not run | Not run |
| Public (anon) enquiry insert works; caller cannot set status, id, time or IP | Pass (PGlite) | Not run | Not run |
| Enquiry privacy: anon and non-admin read 0 rows, including their own submission | Pass (PGlite) | Not run | Not run |
| Anon and non-admin cannot update or delete enquiries | Pass (PGlite) | Not run | Not run |
| Admin can read, update and delete enquiries | Pass (PGlite) | Not run | Not run |
| Non-admin cannot create blog posts; unpublished posts hidden | Pass (PGlite) | Not run | Not run |
| Field validation (email format, message 10 to 5000 characters) | Pass (PGlite) | Not run | Not run |
| Rate limits, sequential (3 per email per hour, 5 per IP per 10 minutes) | Pass (PGlite) | Not run | Not run |
| Rate limits under concurrency (20 parallel requests) | Pass (local PostgreSQL 16, 20 real connections, `npm run test:db:concurrency`). The same test fails without the advisory lock (6 stored instead of 5), so it does detect the race | Not run | Not run |
| Global limit under concurrency (40 parallel, cap 30 per minute) | Pass (local PostgreSQL 16) | Not run | Not run |
| IP header trust: spoofed left-most `X-Forwarded-For` ignored | Pass (PGlite, headers emulated) | **Not run. This is the item emulation cannot answer**: it depends on what Supabase's proxy actually puts in `request.headers` | Not run |
| Website forms against a real database (contact, hiring, hire-developers) | Browser tests with Supabase mocked (`npm run qa`) | Not run | Not run (no test enquiries may be sent to production) |
| Admin dashboard against a real database | Browser tests with Supabase mocked | Not run | Not run |

Local evidence: `test-db.txt` (44/44), `test-db-concurrency.txt` (5/5) and `test-db-concurrency-without-lock.txt` (4/5, the deliberate negative control) in the V3.2.3 evidence folder.

**Why emulation is not enough.** The `anon` and `authenticated` roles, `auth.uid()`, the JWT claims and `request.headers` were all created by the test harness. Supabase's real grants, its API gateway and its Cloudflare edge were not involved.

## 2. Files for the operator

| File | What it does | Writes data? |
|---|---|---|
| `supabase/staging/01_preflight_readonly.sql` | Inventory before applying: RLS, policies, functions, grants, rows that would break the new constraints, auth users | No |
| `supabase/migrations/20261202120000_harden_admin_and_enquiries.sql` | The hardening migration | Yes (schema, policies, removes the placeholder admin row) |
| `supabase/staging/02_verify_after_apply.sql` | Checks the result: each query has its expected output written above it | No |
| `supabase/staging/rest-checks.mjs` | 27 checks through the public REST API as signed-out, non-admin and admin users, including rate limits, concurrency and IP header spoofing | Yes, staging test rows only, deleted as it goes |
| `supabase/staging/03_cleanup_test_rows.sql` | Removes any leftover test rows | Staging test rows only |
| `supabase/rollback/20261202120000_harden_admin_and_enquiries.down.sql` | Rollback (section A: guard and constraints; section B: last resort) | Yes |

`rest-checks.mjs` refuses to start unless `STAGING_CONFIRM=yes` is set and `SUPABASE_URL` does **not** contain `PRODUCTION_REF`. It uses only the anon key and two ordinary sign-ins, never the service-role key, and it writes no keys or passwords to its results file. Its guards were tested offline (missing variables, missing confirmation and a production URL all stop it with exit code 2). The checks themselves have **not** been run against any server.

## 3. Prerequisites (owner or developer)

1. A **separate** Supabase staging project. Ideally restore a recent production backup into it so existing rows and policies match production. Note its project ref and the production project ref.
2. Two staging accounts, created in the staging dashboard (Authentication → Users → Add user):
   - an **admin** account, to be added to `admin_users` in step 4.5
   - an ordinary **non-admin** account
3. Node 22 (the version V3.2.4 was tested on; Node 20 or later is the minimum), the repository checked out at the `release/v3.2.4` branch, and the Supabase CLI if you prefer `supabase db push` to the SQL editor.
4. Written owner approval to change the staging project.

Do not put staging keys or passwords in any committed file. Export them in your shell for the session only.

## 4. Steps (staging only)

0. **Prove this is staging, and that the files are the tested ones (V3.2.4).** Do not continue unless every item is true, and write each answer in section 7:
   - The staging project ref (the part before `.supabase.co`) is different from the production ref, and the project name shown in the dashboard header says staging.
   - `SUPABASE_URL` and the database connection string you are about to use both contain the staging ref and do not contain the production ref.
   - From the repository root, `sha256sum -c supabase/staging/MIGRATION-SHA256.txt` (on macOS, `shasum -a 256 -c supabase/staging/MIGRATION-SHA256.txt`) prints `OK` for all six files. If any line fails, stop: the file is not the one that was tested.
1. **Turn off public sign-ups on staging.** Authentication → Providers → Email → turn off "Allow new users to sign up". (Repeat on production before any production apply.)
2. **Back up.** Take a dashboard backup or `pg_dump` the schema and `public` data:
   ```bash
   pg_dump "$STAGING_DB_URL" --schema=public --file=staging-before-v324.sql
   ```
   Check the backup before going on: the file is not empty, and `grep -c 'CREATE TABLE' staging-before-v324.sql` shows the expected tables. Record its size and SHA-256 (`sha256sum staging-before-v324.sql`) in section 7. Keep it outside the repository.
3. **Preflight.** Run `supabase/staging/01_preflight_readonly.sql` in the staging SQL editor. Save the output. Check query 1 shows the staging project. If the constraint query lists rows, they are kept (the constraints are `NOT VALID`), but tell the owner.
4. **Apply the migration.**
   1. Open the SQL editor of the **staging** project and confirm the project name in the header.
   2. Paste the whole migration file and run it, or run `supabase link --project-ref <staging-ref>` followed by `supabase db push`.
   3. Run the migration a second time. It must succeed again (it is written to be re-runnable). Then run `02_verify_after_apply.sql` and keep the output: it must be the same after the first and second run (V3.2.4 idempotency check).
   4. Note the UUID of the admin test account (Authentication → Users).
   5. Add it to the allow-list:
      ```sql
      INSERT INTO public.admin_users (user_id, note) VALUES ('<admin-uuid>', 'Staging admin test account') ON CONFLICT DO NOTHING;
      ```
5. **Verify the schema.** Run `supabase/staging/02_verify_after_apply.sql`. Every result must match the expectation written above its query. Stop and roll back on any difference.
6. **Run the REST checks.**
   ```bash
   export SUPABASE_URL='https://<staging-ref>.supabase.co'
   export SUPABASE_ANON_KEY='<staging anon key>'
   export ADMIN_EMAIL='<staging admin account>'  ADMIN_PASSWORD='<password>'
   export USER_EMAIL='<staging non-admin account>' USER_PASSWORD='<password>'
   export PRODUCTION_REF='<production project ref>'
   export STAGING_CONFIRM=yes
   node supabase/staging/rest-checks.mjs
   ```
   Expect `27/27 passed` and exit code 0. Keep the JSON results file. It records the staging host, not keys.
   The checks are:
   - **A1–A9, signed out:** cannot read enquiries, `admin_users` or `admins`; `is_admin()` is false; unpublished posts are hidden; can submit; invalid email and too-short or too-long messages are rejected.
   - **B1–B7, non-admin:** `is_admin()` is false; cannot read, update or delete enquiries; cannot create posts; cannot read `admin_users`; can still submit.
   - **C1–C5, admin:** `is_admin()` is true; sees the test rows with status forced to `new`, a server-set time, a trimmed and lowercased email, and `source_ip` filled in; can update and delete.
   - **D1–D2, sequential rate limits:** the 4th request from one email is rejected; the 6th from one IP is rejected.
   - **E1–E2, concurrency:** 20 simultaneous requests from one email store exactly 3; 20 from one IP store exactly 5.
   - **F1–F2, IP header trust:** a client-supplied `X-Forwarded-For` or `CF-Connecting-IP` value is not recorded as the source IP.
7. **Confirm the recorded IP is real.** While step 6 runs, note your own public IP (for example from your router or any "what is my IP" page). The `source_ip` values printed by C3 should equal it. If they show a Supabase or Cloudflare internal address instead, the per-IP limit would treat every visitor as one person. Do not go to production; tell the developer (section 6).
8. **Website against staging.**
   1. Put the staging URL and anon key in a local, git-ignored `.env.local`.
   2. Run `npm run build` and `npx vite preview`.
   3. Submit the contact form, the careers application form and the Hire Developers form once each, using addresses ending in `@staging-test.invalid`. Each must show the success message.
   4. Submit the contact form a 4th time with the same address. It must show the error message and keep everything typed, with the email fallback link.
   5. Sign in at `/admin` as the non-admin account: expect "No admin access".
   6. Sign in as the admin account: the three enquiries appear under Enquiries with the right service values; change one status; delete them.
   7. Sign out, open `/blog`: published posts load.
9. **Clean up.** Run `supabase/staging/03_cleanup_test_rows.sql`. Expect 0 rows on its second run.
10. **Record the results** in section 7 below (date, operator, staging ref, `27/27`, screenshots of step 8). Update the table in section 1. Keep the evidence together: the outputs of steps 3, 4.3 and 5, the `rest-checks.mjs` JSON file, the step 8 screenshots and the backup checksum. Check that none of them contains a key, password or connection string before sharing them.

## 5. Rollback

- **Cleanest:** restore the backup from step 2.
- **Partial:** run section A of `supabase/rollback/20261202120000_harden_admin_and_enquiries.down.sql`. It removes the guard trigger and constraints.
- **Last resort:** section B of the same file restores the original permissive policies. This reopens the vulnerabilities and should only be used to restore service while a fix is prepared.

## 6. What to do if a check fails

| Failure | Meaning | Action |
|---|---|---|
| A1, B2, B3 or B4 | Enquiries are readable or changeable by the public | Stop. Roll back. Do not go to production |
| A2, A3 or B6 | Admin list or legacy hashes readable | Stop. Roll back |
| C1 false | Admin not in `admin_users`, or `is_admin()` cannot read it | Check step 4.5. Check that RLS on `admin_users` is not FORCEd |
| C3 or D2 fails because `source_ip` is empty | Supabase does not pass the expected headers to the database | Per-IP limiting is inactive. The email and global limits still apply. Build the Edge Function and Turnstile route (security report, section 3) before relying on per-IP limits |
| F1 or F2 fails | A visitor can choose their own recorded IP, so the per-IP limit can be bypassed | Same as above. The guard's header choice must change after inspecting the real headers |
| E1 or E2 stores too many | The lock is not working under real load | Stop. Roll back. Investigate before production |

## 7. Results record (fill in after the staging run)

| Item | Value |
|---|---|
| Date and time | Not run |
| Operator | Not run |
| Staging project ref | Not run |
| Staging ref differs from production ref; dashboard name says staging (step 0) | Not run |
| `MIGRATION-SHA256.txt`: all six files OK (step 0) | Not run (verified on the build machine only, 3 December 2026) |
| Backup taken, size and SHA-256 recorded (step 2) | Not run |
| Second run of the migration succeeded; verify output unchanged (step 4.3) | Not run |
| `02_verify_after_apply.sql`: all expectations met | Not run |
| `rest-checks.mjs` result | Not run |
| Recorded `source_ip` equals the operator's public IP | Not run |
| Website forms against staging (step 8) | Not run |
| Admin dashboard against staging (step 8) | Not run |
| Cleanup left 0 test rows | Not run |
| Owner approval for production apply | Not given |

## 8. Production (not part of V3.2.3 or V3.2.4)

Only after section 7 is complete with every check passing **and** the owner approves in writing:

1. Turn off public sign-ups on production.
2. Back up production.
3. Run `01_preflight_readonly.sql` on production.
4. Apply the migration and add the real administrators.
5. Run `02_verify_after_apply.sql`.

**Do not run `rest-checks.mjs` or any test submissions against production.** The script refuses a URL containing `PRODUCTION_REF`. After the production apply, a single real admin sign-in to the dashboard is the only check needed.
