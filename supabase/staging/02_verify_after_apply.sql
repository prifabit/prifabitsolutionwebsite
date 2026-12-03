-- PriFab V3.2.3 staging validation, step 3: READ-ONLY verification after the
-- hardening migration has been applied to STAGING and the admins added.
-- Every query should return the "expect" result written above it.

-- Expect 7 rows, all rls_enabled = true. admin_users: rls_forced = false (deliberate).
SELECT c.relname, c.relrowsecurity AS rls_enabled, c.relforcerowsecurity AS rls_forced
  FROM pg_class c
 WHERE c.relnamespace = 'public'::regnamespace
   AND c.relname IN ('admins','admin_users','blog_posts','job_postings','clients','social_media','contact_submissions')
 ORDER BY 1;

-- Expect exactly these 13 policies (plus "Admins can read own data" on admins):
--   blog_posts: Admins manage blog posts, Public reads published blog posts
--   clients: Admins manage clients, Public reads active clients
--   contact_submissions: Admins delete enquiries, Admins read enquiries, Admins update enquiries, Public submits enquiries
--   job_postings: Admins manage job postings, Public reads active job postings
--   social_media: Admins manage social links, Public reads active social links
SELECT tablename, policyname, roles::text, cmd, qual, with_check
  FROM pg_policies WHERE schemaname = 'public' ORDER BY 1, 2;

-- Expect 0 rows: no policy other than INSERT that is simply "true".
SELECT tablename, policyname, cmd FROM pg_policies
 WHERE schemaname = 'public' AND cmd <> 'INSERT' AND qual = 'true'
   AND tablename IN ('blog_posts','job_postings','clients','social_media','contact_submissions');

-- Expect 2 rows, both security_definer = true with search_path=public, pg_temp.
SELECT proname, prosecdef AS security_definer, proconfig
  FROM pg_proc WHERE pronamespace = 'public'::regnamespace AND proname IN ('is_admin','contact_submissions_guard');

-- Expect: anon and authenticated have EXECUTE on is_admin only; nobody but the owner on the guard.
SELECT p.proname, r.rolname, has_function_privilege(r.rolname, p.oid, 'EXECUTE') AS can_execute
  FROM pg_proc p CROSS JOIN (VALUES ('anon'), ('authenticated')) AS r(rolname)
 WHERE p.pronamespace = 'public'::regnamespace AND p.proname IN ('is_admin','contact_submissions_guard')
 ORDER BY 1, 2;

-- Expect: no privileges for anon or authenticated on admin_users.
SELECT grantee, privilege_type FROM information_schema.role_table_grants
 WHERE table_schema = 'public' AND table_name = 'admin_users' AND grantee IN ('anon','authenticated');

-- Expect one row per real administrator, and nothing else.
SELECT a.user_id, u.email, a.note, a.created_at FROM public.admin_users a JOIN auth.users u ON u.id = a.user_id;

-- Expect the trigger to exist and be enabled ('O').
SELECT tgname, tgenabled FROM pg_trigger WHERE tgrelid = 'public.contact_submissions'::regclass AND NOT tgisinternal;

-- Expect 6 constraints, convalidated = false (NOT VALID: new rows only).
SELECT conname, convalidated FROM pg_constraint
 WHERE conrelid = 'public.contact_submissions'::regclass AND conname LIKE 'contact_%' ORDER BY 1;

-- Expect 0: the placeholder admin row is gone.
SELECT count(*) AS placeholder_rows FROM public.admins WHERE username = 'admin';
