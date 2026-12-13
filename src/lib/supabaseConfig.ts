/*
 * Whether this build was given Supabase settings. Reads only the build-time
 * variables; never imports supabase-js, so it is safe to use in the main
 * bundle. The values themselves are never displayed.
 */
export function isSupabaseConfigured(): boolean {
  const url = import.meta.env.VITE_SUPABASE_URL;
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
  if (typeof url !== 'string' || typeof key !== 'string' || !url.trim() || !key.trim()) return false;
  try {
    return new URL(url).protocol === 'https:';
  } catch {
    return false;
  }
}
