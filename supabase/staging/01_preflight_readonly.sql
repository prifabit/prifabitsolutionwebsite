-- PriFab V3.2.3 staging validation, step 1: READ-ONLY inventory.
-- Run in the Supabase SQL editor of the STAGING project before applying
-- supabase/migrations/20261202120000_harden_admin_and_enquiries.sql.
-- Changes nothing. Save the output: it is the "before" record for rollback.

-- 1. Which project is this? Compare with the staging project ref before going on.
SELECT current_database() AS database, now() AS checked_at, version();

-- 2. RLS on the protected tables.
SELECT c.relname AS table_name, c.relrowsecurity AS rls_enabled, c.relforcerowsecurity AS rls_forced
  FROM pg_class c
 WHERE c.relnamespace = 'public'::regnamespace
   AND c.relname IN ('admins','admin_users','blog_posts','job_postings','clients','social_media','contact_submissions')
 ORDER BY 1;

-- 3. Every policy on those tables (keep this output for rollback).
SELECT tablename, policyname, roles::text, cmd, qual, with_check
  FROM pg_policies
 WHERE schemaname = 'public'
 ORDER BY tablename, policyname;

-- 4. Current is_admin() definition (before: true for ANY signed-in user).
SELECT p.proname, p.prosecdef AS security_definer, p.proconfig, pg_get_functiondef(p.oid) AS definition
  FROM pg_proc p
 WHERE p.pronamespace = 'public'::regnamespace AND p.proname IN ('is_admin','contact_submissions_guard');

-- 5. Table privileges for the API roles.
SELECT table_name, grantee, string_agg(privilege_type, ', ' ORDER BY privilege_type) AS privileges
  FROM information_schema.role_table_grants
 WHERE table_schema = 'public' AND grantee IN ('anon','authenticated')
 GROUP BY 1, 2 ORDER BY 1, 2;

-- 6. Existing enquiries that would fail the new constraints (kept: constraints are NOT VALID).
SELECT count(*) FILTER (WHERE char_length(btrim(message)) NOT BETWEEN 10 AND 5000) AS message_out_of_range,
       count(*) FILTER (WHERE email !~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]{2,}$') AS email_bad_format,
       count(*) AS total_rows
  FROM public.contact_submissions;

-- 7. Auth users (to choose the admin allow-list; compare with the owner's list).
SELECT id, email, created_at, last_sign_in_at FROM auth.users ORDER BY created_at;
