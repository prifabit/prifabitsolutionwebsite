import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { isValidEmail, submitEnquiry } from '../../lib/enquiries';
import { trackEvent } from '../../lib/analytics';
import { buildMailto } from '../../lib/mailto';
import { ErrorBanner, SuccessPanel, type SubmitState } from './FormStatus';
import { ATS_ENQUIRY } from '../../data/prifabAts';

const ATS_USER_OPTIONS = ['1 to 5', '6 to 15', '16 to 50', 'More than 50', 'Not sure yet'];
const ATS_PROCESS_OPTIONS = ['Spreadsheets and email', 'Another applicant tracking system', 'A system built in-house', 'A mix of tools', 'Something else'];

type Fields = {
  name: string;
  email: string;
  company: string;
  country: string;
  users: string;
  process: string;
  message: string;
  website: string; // honeypot
};

const EMPTY: Fields = { name: '', email: '', company: '', country: '', users: '', process: '', message: '', website: '' };

/**
 * PriFab ATS demo request. Uses the existing enquiry path (submitEnquiry →
 * Supabase contact_submissions, public INSERT under the existing RLS policy)
 * with service = "product-prifab-ats". Country, team size and current process
 * go into the message field, as the other structured forms do. No new table,
 * column, policy or third-party service, and no ATS sign-up or login.
 */
export default function AtsDemoForm() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [state, setState] = useState<SubmitState>('idle');
  // Second spam signal alongside the honeypot: forms completed faster than a person could type are dropped.
  const renderedAt = useRef(Date.now());

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFields((f) => ({ ...f, [name]: value }));
    if (errors[name as keyof Fields]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const validate = () => {
    const next: typeof errors = {};
    if (fields.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!isValidEmail(fields.email)) next.email = 'Please enter a valid business email.';
    if (fields.company.trim().length < 2) next.company = 'Please enter your company name.';
    if (fields.country.trim().length < 2) next.country = 'Please enter your country.';
    if (!fields.users) next.users = 'Please choose the number of recruitment users.';
    if (!fields.process) next.process = 'Please choose the closest option.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const message = [
    'PriFab ATS demo request',
    `Country: ${fields.country.trim()}`,
    `Recruitment users: ${fields.users}`,
    `Current recruitment process: ${fields.process}`,
    '',
    'Message:',
    fields.message.trim() || 'None given',
  ].join('\n');

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (fields.website) return; // honeypot: silently ignore bots
    if (!validate()) {
      trackEvent('form_validation_error', { form: 'ats-demo' });
      return;
    }
    if (Date.now() - renderedAt.current < 2500) return; // completed faster than a person could type: ignore
    setState('submitting');
    const result = await submitEnquiry({
      name: fields.name,
      email: fields.email,
      company: fields.company,
      service: ATS_ENQUIRY,
      message,
    });
    if (result.ok) {
      setState('success');
      trackEvent('generate_lead', { form: 'ats-demo', service: ATS_ENQUIRY, users: fields.users });
    } else {
      setState('error');
      trackEvent('form_submit_error', { form: 'ats-demo' });
    }
  };

  if (state === 'success') {
    return (
      <SuccessPanel
        title="Thanks. We have your demo request."
        body="We will reply by email to arrange a walkthrough of PriFab ATS that fits your recruitment process."
        onReset={() => {
          setFields(EMPTY);
          renderedAt.current = Date.now();
          setState('idle');
        }}
      />
    );
  }

  const describedBy = (id: keyof Fields, hint?: boolean) => [errors[id] ? `ats-${id}-err` : '', hint ? `ats-${id}-hint` : ''].filter(Boolean).join(' ') || undefined;
  const req = <span className="text-red-700">*</span>;
  const err = (id: keyof Fields) =>
    errors[id] ? (
      <p id={`ats-${id}-err`} className="field-error">
        {errors[id]}
      </p>
    ) : null;

  const input = (id: keyof Fields, label: string, opts: { type?: string; autoComplete?: string } = {}) => (
    <div>
      <label htmlFor={`ats-${id}`} className="field-label">
        {label} {req}
      </label>
      <input
        id={`ats-${id}`}
        name={id}
        type={opts.type ?? 'text'}
        autoComplete={opts.autoComplete}
        maxLength={id === 'country' ? 100 : 200}
        className="field"
        value={fields[id]}
        onChange={onChange}
        aria-invalid={Boolean(errors[id])}
        aria-describedby={describedBy(id)}
        required
      />
      {err(id)}
    </div>
  );

  const select = (id: keyof Fields, label: string, options: string[]) => (
    <div>
      <label htmlFor={`ats-${id}`} className="field-label">
        {label} {req}
      </label>
      <select id={`ats-${id}`} name={id} className="field" value={fields[id]} onChange={onChange} aria-invalid={Boolean(errors[id])} aria-describedby={describedBy(id)} required>
        <option value="">Choose</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      {err(id)}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6" aria-label="Request a PriFab ATS demo">
      {state === 'error' && (
        <ErrorBanner
          mailtoHref={buildMailto(
            'PriFab ATS demo request',
            `Name: ${fields.name}\nEmail: ${fields.email}\nCompany: ${fields.company}\n\n${message}`,
          )}
        />
      )}
      <div className="grid gap-6 sm:grid-cols-2">
        {input('name', 'Name', { autoComplete: 'name' })}
        {input('email', 'Business email', { type: 'email', autoComplete: 'email' })}
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        {input('company', 'Company name', { autoComplete: 'organization' })}
        {input('country', 'Country', { autoComplete: 'country-name' })}
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        {select('users', 'Number of recruitment users', ATS_USER_OPTIONS)}
        {select('process', 'Current recruitment process', ATS_PROCESS_OPTIONS)}
      </div>
      <div>
        <label htmlFor="ats-message" className="field-label">
          Message <span className="font-normal text-ink-500">(optional)</span>
        </label>
        <textarea
          id="ats-message"
          name="message"
          rows={4}
          maxLength={3000}
          className="field resize-y"
          value={fields.message}
          onChange={onChange}
          aria-describedby="ats-message-hint"
        />
        <p id="ats-message-hint" className="field-hint">
          For example how you work with vendors and clients today, or what you would like to see in the demo.
        </p>
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="ats-website">Website</label>
        <input id="ats-website" name="website" tabIndex={-1} autoComplete="off" value={fields.website} onChange={onChange} />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-ink-500">
          No obligation. See our{' '}
          <Link to="/privacy-policy" className="underline underline-offset-2">
            privacy policy
          </Link>
          .
        </p>
        <button type="submit" className="btn-primary shrink-0" disabled={state === 'submitting'}>
          {state === 'submitting' ? 'Sending…' : 'Request a demo'}
        </button>
      </div>
    </form>
  );
}
