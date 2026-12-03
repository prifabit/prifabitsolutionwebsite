import LegalPage from './LegalPage';
import { CONTACT } from '../lib/site';

// NOTE: Draft for legal review before launch (see outstanding approvals).
export default function Terms() {
  return (
    <LegalPage
      title="Terms and Conditions"
      path="/terms"
      description="Terms and conditions for using the PriFab IT Solutions website, covering website content, intellectual property, liability and governing law."
      updated="December 2026"
    >
      <p>These terms apply to your use of prifabit.com. By using the site you agree to them. Engagements for services are governed by separate written agreements.</p>
      <h2>Website content</h2>
      <p>
        The content on this site is provided for general information about PriFab IT Solutions and its services. We aim to keep it accurate, but it does not form an offer or a contract. Case studies describe the contributions of PriFab-provided engineers within wider client or partner teams, as explained on the case studies page.
      </p>
      <h2>Intellectual property</h2>
      <p>Unless stated otherwise, the site design, text and graphics belong to PriFab IT Solutions. Third-party names and trademarks belong to their owners. You may not reproduce the content for commercial use without our permission.</p>
      <h2>Third-party links</h2>
      <p>The site may link to other websites. We are not responsible for their content or practices.</p>
      <h2>Liability</h2>
      <p>To the extent permitted by law, PriFab is not liable for losses arising from use of this website or reliance on its content.</p>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of India, unless a separate agreement says otherwise.</p>
      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent to <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
      </p>
    </LegalPage>
  );
}
