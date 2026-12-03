import { useEffect, useRef, useState } from 'react';
import { acceptAll, onOpenCookiePreferences, rejectOptional, saveConsent, useConsent, type ConsentChoices } from '../../lib/cookieConsent';
import CookieConsentBanner from './CookieConsentBanner';
import CookiePreferences from './CookiePreferences';

/**
 * Cookie consent UI: the first-visit banner and the preferences dialog.
 * Mounted once in the app layout. Renders nothing on the server or during
 * hydration (the stored choice is only known in the browser), so the
 * prerendered homepage is unchanged.
 */
export default function CookieConsent() {
  const consent = useConsent();
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [announce, setAnnounce] = useState('');
  const openerRef = useRef<HTMLElement | null>(null);

  // Remember what opened the dialog (footer link, banner button, policy page)
  // before the banner is swapped for the dialog.
  const openPrefs = () => {
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setPrefsOpen(true);
  };
  useEffect(() => onOpenCookiePreferences(openPrefs), []);

  // After the dialog or banner closes, put keyboard focus somewhere sensible:
  // the element that opened the dialog if it is still there, otherwise the
  // banner's own Cookie settings button (shown again when nothing was chosen),
  // otherwise the main content.
  const restoreFocus = (preferOpener: boolean) => {
    window.requestAnimationFrame(() => {
      const opener = openerRef.current;
      openerRef.current = null;
      if (preferOpener && opener && opener !== document.body && document.contains(opener)) {
        opener.focus();
        return;
      }
      const bannerButton = document.querySelector<HTMLElement>('#cookie-banner [aria-haspopup="dialog"]');
      if (bannerButton) {
        bannerButton.focus();
        return;
      }
      const active = document.activeElement;
      if (active && active !== document.body) return;
      const main = document.getElementById('main');
      if (!main) return;
      main.setAttribute('tabindex', '-1');
      main.focus({ preventScroll: true });
    });
  };

  const done = (message: string) => {
    restoreFocus(prefsOpen);
    setPrefsOpen(false);
    setAnnounce(message);
  };

  return (
    <>
      {consent.needsDecision && !prefsOpen && (
        <CookieConsentBanner
          onAcceptAll={() => {
            acceptAll();
            done('All cookies accepted.');
          }}
          onRejectOptional={() => {
            rejectOptional();
            done('Optional cookies rejected.');
          }}
          onOpenSettings={openPrefs}
        />
      )}
      {prefsOpen && (
        <CookiePreferences
          current={consent.record}
          onSave={(choices: ConsentChoices) => {
            saveConsent('custom', choices);
            done('Your cookie preferences have been saved.');
          }}
          onAcceptAll={() => {
            acceptAll();
            done('All cookies accepted.');
          }}
          onRejectOptional={() => {
            rejectOptional();
            done('Optional cookies rejected.');
          }}
          onClose={() => {
            restoreFocus(true);
            setPrefsOpen(false);
          }}
        />
      )}
      <p role="status" aria-live="polite" className="sr-only">
        {announce}
      </p>
    </>
  );
}
