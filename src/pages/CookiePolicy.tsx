import { Link } from 'react-router-dom';
import LegalPage from './LegalPage';
import CookieSettingsLink from '../components/privacy/CookieSettingsLink';
import { COOKIE_CONSENT } from '../config/cookieConsent';
import { CONTACT } from '../lib/site';

// NOTE: Draft for legal review before launch (UK GDPR and PECR, EU GDPR and
// ePrivacy, India DPDP Act). Lists only the storage observed in the V3.2.2
// cookie audit (docs/COOKIE_AND_TRACKING_AUDIT.md). Google Analytics cookie
// names and lifetimes must be confirmed on staging, where Google's script can load.
export default function CookiePolicy() {
  const analyticsActive = COOKIE_CONSENT.categories.find((c) => c.id === 'analytics')?.active;
  const months = Math.round(COOKIE_CONSENT.maxAgeDays / 30.4);
  // Only storage observed in the V3.2.2 audit. Add an item here before adding new storage to the site.
  const necessary = [
    {
      name: COOKIE_CONSENT.storageKey,
      type: 'Local storage',
      purpose: 'Remembers your cookie choice: whether you accepted or rejected optional cookies, which categories you allowed, when you chose and which version of our cookie settings you saw. It contains no personal details.',
      duration: `Until you change your choice or clear your browser storage. We ask again after ${months} months, or sooner if our use of cookies changes.`,
    },
    {
      name: 'sb-…-auth-token',
      type: 'Local storage',
      purpose: 'Keeps authorised PriFab administrators signed in to the admin area (provided by our database host, Supabase). It is only created when an administrator signs in, never for other visitors.',
      duration: 'Until the administrator signs out.',
    },
  ];

  return (
    <LegalPage
      title="Cookie Policy"
      path="/cookie-policy"
      description="How prifabit.com uses cookies and browser storage, how we ask for consent to analytics, and how to change or withdraw your choice at any time."
      updated="December 2026"
    >
      <p>
        This policy explains how PriFab IT Solutions ("PriFab", "we", "us") uses cookies and similar technologies on prifabit.com, and how you can control them. It should be read with our <Link to="/privacy-policy">Privacy Policy</Link>.
      </p>

      <h2>What cookies and similar technologies are</h2>
      <p>
        Cookies are small text files that a website asks your browser to store. Similar technologies, such as your browser's local storage, let a website keep small pieces of information on your device in the same way. Some are needed for a website to work; others, such as analytics cookies, are optional.
      </p>

      <h2>Strictly necessary storage</h2>
      <p>These are needed for the website to work and to remember the choices you make. They do not require your consent and cannot be switched off in our cookie settings.</p>
      {/* A table from 640px; a list of the same items on narrow screens, so nothing has to scroll sideways. */}
      <div className="hidden sm:block">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="sr-only">Strictly necessary storage</caption>
          <thead>
            <tr className="border-b border-ink-900/20">
              <th scope="col" className="py-2 pr-4 font-semibold">Name</th>
              <th scope="col" className="py-2 pr-4 font-semibold">Type</th>
              <th scope="col" className="py-2 pr-4 font-semibold">Purpose</th>
              <th scope="col" className="py-2 font-semibold">How long</th>
            </tr>
          </thead>
          <tbody>
            {necessary.map((item) => (
              <tr key={item.name} className="border-b border-line align-top">
                <td className="py-3 pr-4 font-mono text-[0.8125rem]">{item.name}</td>
                <td className="py-3 pr-4">{item.type}</td>
                <td className="py-3 pr-4">{item.purpose}</td>
                <td className="py-3">{item.duration}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="!list-none divide-y divide-line border-y border-line !pl-0 text-sm !space-y-0 sm:hidden" aria-label="Strictly necessary storage">
        {necessary.map((item) => (
          <li key={item.name} className="py-4">
            <p className="font-mono text-[0.8125rem] font-semibold text-ink-900">{item.name}</p>
            <dl className="mt-2 space-y-2 text-ink-700">
              <div>
                <dt className="font-semibold text-ink-900">Type</dt>
                <dd>{item.type}</dd>
              </div>
              <div>
                <dt className="font-semibold text-ink-900">Purpose</dt>
                <dd>{item.purpose}</dd>
              </div>
              <div>
                <dt className="font-semibold text-ink-900">How long</dt>
                <dd>{item.duration}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
      <p>The admin area, used only by PriFab staff, also keeps working copies of admin data in local storage. Other visitors never have this data stored.</p>
      <p>The public pages of this website do not set any cookies of their own.</p>

      <h2>Analytics cookies (optional)</h2>
      {analyticsActive ? (
        <>
          <p>
            With your permission, we use Google Analytics 4, provided by Google, to understand website traffic and visitor behaviour, such as which pages are visited and how visitors arrive at the site. This helps us improve the website.
          </p>
          <ul>
            <li>Google Analytics is not loaded, and sends nothing, until you allow analytics cookies.</li>
            <li>When you allow it, Google Analytics sets first-party cookies on prifabit.com whose names begin with <code>_ga</code> (for example <code>_ga</code> and <code>_ga_</code> followed by an identifier). How long they last is set by Google; Google explains its cookies at <a href="https://policies.google.com/technologies/cookies" rel="noopener noreferrer" target="_blank" className="break-words">policies.google.com/technologies/cookies<span className="sr-only"> (opens in a new tab)</span></a>.</li>
            <li>We use Google Consent Mode. Advertising-related signals (ad storage, ad user data and ad personalisation) are always set to "denied", because we do not use Google Analytics for advertising.</li>
          </ul>
        </>
      ) : (
        <p>Analytics is not enabled on this website at present, so no analytics cookies are set. If we enable it, we will update this policy and ask for your consent first.</p>
      )}

      <h2>Marketing cookies</h2>
      <p>We do not use advertising, remarketing or marketing-tracking technologies on this website. If that changes, we will update this policy and ask for your consent before using them.</p>

      <h2>How we ask for consent</h2>
      <p>
        On your first visit, a banner at the bottom of the page explains our use of cookies and offers three choices: <strong>Accept all</strong>, <strong>Reject optional</strong> and <strong>Cookie settings</strong>. Optional cookies are off until you choose to allow them. Rejecting them is as easy as accepting them, and the website works fully either way. Closing or ignoring the banner is not treated as consent.
      </p>
      <p>We use the same opt-in approach for visitors in every country.</p>

      <h2>Changing your choice or withdrawing consent</h2>
      <p>
        You can review or change your choice at any time using <strong>Cookie settings</strong> at the bottom of every page, or with this button: <CookieSettingsLink className="font-medium text-brand-700 underline underline-offset-2">open cookie settings</CookieSettingsLink>.
      </p>
      <p>
        If you switch analytics off, we stop sending analytics data straight away and delete the Google Analytics cookies stored for this website. You can also delete cookies and local storage through your browser settings.
      </p>

      <h2>Contact</h2>
      <p>
        For questions about cookies or privacy, email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
      </p>

      <h2>Changes to this policy</h2>
      <p>We may update this policy when our use of cookies changes. The date at the top shows when it was last revised.</p>
    </LegalPage>
  );
}
