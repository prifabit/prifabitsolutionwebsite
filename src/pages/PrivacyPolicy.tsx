import { Link } from 'react-router-dom';
import LegalPage from './LegalPage';
import { CONTACT } from '../lib/site';

// NOTE: Draft for legal review before launch (see outstanding approvals).
export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy-policy"
      description="How PriFab IT Solutions collects, uses and protects personal information submitted through prifabit.com."
      updated="December 2026"
    >
      <p>
        This policy explains how PriFab IT Solutions ("PriFab", "we", "us") handles personal information collected through prifabit.com. If you have questions, contact us at <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
      </p>
      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Enquiry forms.</strong> When you use our contact, hiring or Hire a developer enquiry forms, we collect the details you enter: name, email address, company, phone number (optional), the service you are interested in and your message. For hiring enquiries this can include the role, skills, number of developers, experience level, duration, expected start date and budget you describe.
        </li>
        <li>
          <strong>Job applications.</strong> If you apply for a role by email, we receive the information in your email and CV.
        </li>
        <li>
          <strong>Usage data.</strong> Only if you allow analytics cookies, we use Google Analytics 4 to understand how the site is used, such as pages viewed and approximate location. Google Analytics does not run unless you allow it. See our <Link to="/cookie-policy">Cookie Policy</Link>.
        </li>
      </ul>
      <h2>How we use it</h2>
      <ul>
        <li>To respond to your enquiry and discuss a possible engagement.</li>
        <li>To assess job applications.</li>
        <li>To understand and improve how the website performs.</li>
      </ul>
      <p>We do not sell personal information, and we do not use enquiry details for unrelated marketing without your consent.</p>
      <h2>Where it is stored</h2>
      <p>
        Enquiry form submissions are stored in a database hosted by our service provider, Supabase, and are accessible only to authorised PriFab staff. If you allow analytics cookies, analytics data is processed by Google.
      </p>
      <h2>How long we keep it</h2>
      <p>We keep enquiry information for as long as needed to respond and to manage any resulting business relationship, and then delete or anonymise it.</p>
      <h2>Your rights</h2>
      <p>
        Depending on where you live, you may have the right to access, correct or delete your personal information, or to object to its use. To make a request, email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
      </p>
      <h2>Cookies</h2>
      <p>
        We use strictly necessary browser storage to remember your cookie choice, and analytics cookies only if you allow them. Our <Link to="/cookie-policy">Cookie Policy</Link> lists what is stored and explains how to change or withdraw your choice at any time using Cookie settings at the bottom of every page.
      </p>
      <h2>Changes</h2>
      <p>We may update this policy. The date at the top shows when it was last revised.</p>
    </LegalPage>
  );
}
