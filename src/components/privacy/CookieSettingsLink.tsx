import { openCookiePreferences } from '../../lib/cookieConsent';

/** Reopens the cookie preferences dialog from anywhere (footer, Cookie Policy page). */
export default function CookieSettingsLink({ className = '', children = 'Cookie settings' }: { className?: string; children?: React.ReactNode }) {
  return (
    <button type="button" onClick={openCookiePreferences} aria-haspopup="dialog" className={className}>
      {children}
    </button>
  );
}
