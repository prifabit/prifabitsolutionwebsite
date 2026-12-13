import { Navigate, useLocation } from 'react-router-dom';

/**
 * Client-side redirect for a moved page, keeping the query string and hash
 * (e.g. /staff-augmentation#hire). The server answers the same paths with a
 * 301 (public/.htaccess and public/_redirects); this covers in-app links and
 * hosts without those rules.
 */
export default function RedirectTo({ to }: { to: string }) {
  const { search, hash } = useLocation();
  return <Navigate to={`${to}${search}${hash}`} replace />;
}
