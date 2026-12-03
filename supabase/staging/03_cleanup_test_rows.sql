-- PriFab V3.2.3 staging validation: remove the rows created by
-- supabase/staging/rest-checks.mjs. STAGING ONLY. Every test row uses an
-- address ending in @staging-test.invalid and a message starting
-- "[STAGING TEST]", so nothing else can match.
SELECT count(*) AS test_rows FROM public.contact_submissions
 WHERE email LIKE '%@staging-test.invalid' AND message LIKE '[STAGING TEST]%';

DELETE FROM public.contact_submissions
 WHERE email LIKE '%@staging-test.invalid' AND message LIKE '[STAGING TEST]%';
