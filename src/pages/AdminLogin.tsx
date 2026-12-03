import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLoginForm from '../components/admin/AdminLoginForm';
import { getSession } from '../lib/supabase';

/**
 * /admin/login. An existing session only means "signed in", not "admin":
 * we hand over to /admin, which performs the is_admin() check and shows a
 * denied or error state when the role is not confirmed.
 */
export default function AdminLogin() {
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    getSession()
      .then((session) => {
        if (active && session) navigate('/admin', { replace: true });
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [navigate]);

  return <AdminLoginForm onSignedIn={() => navigate('/admin', { replace: true })} />;
}
