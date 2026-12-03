/*
  Rollback for 20261202120000_harden_admin_and_enquiries.sql
  Kept OUTSIDE supabase/migrations so it is never applied automatically.

  Prefer PARTIAL rollback. Section A removes only the enquiry throttling and
  constraints (the part most likely to cause a false rejection) and keeps the
  admin-only policies. Section B restores the ORIGINAL, INSECURE policies and
  should be used only to unblock an emergency, with public sign-ups disabled.
*/

-- A. Remove enquiry guard and constraints (keeps admin-only access) ---------
BEGIN;
DROP TRIGGER IF EXISTS contact_submissions_guard ON public.contact_submissions;
DROP FUNCTION IF EXISTS public.contact_submissions_guard();
ALTER TABLE public.contact_submissions
  DROP CONSTRAINT IF EXISTS contact_name_len,
  DROP CONSTRAINT IF EXISTS contact_email_fmt,
  DROP CONSTRAINT IF EXISTS contact_company_len,
  DROP CONSTRAINT IF EXISTS contact_phone_len,
  DROP CONSTRAINT IF EXISTS contact_service_len,
  DROP CONSTRAINT IF EXISTS contact_message_len;
COMMIT;

-- B. EMERGENCY ONLY: restore the original any-authenticated-user model -------
-- BEGIN;
-- CREATE OR REPLACE FUNCTION public.is_admin() RETURNS boolean LANGUAGE sql SECURITY DEFINER
--   AS $$ SELECT auth.uid() IS NOT NULL; $$;
-- DROP POLICY IF EXISTS "Admins manage blog posts" ON public.blog_posts;
-- CREATE POLICY "Authenticated users can manage blog posts" ON public.blog_posts FOR ALL TO authenticated USING (true);
-- ... (repeat for job_postings, clients, social_media; restore
-- "Authenticated users can read contact submissions" and
-- "Anyone can insert contact submissions" WITH CHECK (true))
-- COMMIT;
-- public.admin_users and the source_ip column can be left in place; they are harmless.
