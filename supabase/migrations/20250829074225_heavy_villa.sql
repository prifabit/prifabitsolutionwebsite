/*
  # Admin Authentication Setup

  1. Security
    - Enable RLS on auth.users (already enabled by Supabase)
    - Create admin role checking function
    - Set up proper authentication policies

  2. Notes
    - Admins will be regular Supabase users with email/password
    - Admin access is controlled by checking if user exists in auth.users
    - For production, consider adding an 'admins' table for role-based access
*/

-- Create a function to check if current user is admin
-- For now, any authenticated user can be admin
-- In production, you'd check against an admins table
CREATE OR REPLACE FUNCTION is_admin()
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
AS $$
  SELECT auth.uid() IS NOT NULL;
$$;

-- Grant execute permission to authenticated users
GRANT EXECUTE ON FUNCTION is_admin() TO authenticated;