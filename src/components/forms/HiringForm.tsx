import { useState, type ChangeEvent, type FormEvent, useRef } from 'react';
import { Link } from 'react-router-dom';
import { isValidEmail, submitEnquiry } from '../../lib/enquiries';
import { trackEvent } from '../../lib/analytics';
import { ErrorBanner, SuccessPanel, type SubmitState } from './FormStatus';
import { buildMailto } from '../../lib/mailto';

const TECH_OPTIONS = [
  'React / Next.js',
  'React Native',
  'Node.js / NestJS',
  'Full stack (React + Node.js)',
  'Angular',
  'Python / Django',
  'PHP / Laravel',
  'Android / iOS',
  'DevOps',
  'QA / test automation',
  'UI/UX design',
  'Other',
];

const HEADCOUNT = ['1', '2–3', '4–6', '7 or more', 'Not sure yet'];
const DURATION = ['Less than 3 months', '3–6 months', '6–12 months', '12 months or longer', 'Not sure yet'];

type Fields = { name: string; email: string; company: string; technology: string; headcount: string; duration: string; requirements: string; website: string };
const EMPTY: Fields = { name: '', email: '', company: '', technology: '', headcount: '', duration: '', requirements: '', website: '' };

/** Staff augmentation enquiry form. Stored in Supabase contact_submissions with service = "staff-augmentation". */
export default function HiringForm() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  // Second spam signal alongside the honeypot: forms completed faster than a person could type are dropped.
  const renderedAt = useRef(Date.now());
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [state, setState] = useState<SubmitState>('idle');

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
    if (!fields.technology) next.technology = 'Please choose a technology.';
    if (!fields.headcount) next.headcount = 'Please choose a number.';
    if (!fields.duration) next.duration = 'Please choose a duration.';
    if (fields.requirements.trim().length < 10) next.requirements = 'Please describe the role or project briefly (at least 10 characters).';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const message = [
    `Required technology: ${fields.technology}`,
    `Number of developers: ${fields.headcount}`,
    `Engagement duration: ${fields.duration}`,
    '',
    'Project requirements:',
    fields.requirements.trim(),
  ].join('\n');

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (fields.website) return; // honeypot: silently ignore bots
    if (!validate()) {
      trackEvent('form_validation_error', { form: 'hiring' });
      return;
    }
    if (Date.now() - renderedAt.current < 2500) return; // completed faster than a person could type: ignore
    setState('submitting');
    const result = await submitEnquiry({
      name: fields.name,
      email: fields.email,
      company: fields.company,
      service: 'staff-augmentation',
      message,
    });
    if (result.ok) {
      setState('success');
      trackEvent('generate_lead', { form: 'hiring', technology: fields.technology, headcount: fields.headcount });
    } else {
      setState('error');
      trackEvent('form_submit_error', { form: 'hiring' });
    }
  };

  if (state === 'success') {
    return (
      <SuccessPanel
        title="Thanks. We have your request."
        body="We will review the role and reply by email, usually with a few questions and an outline of suitable profiles."
        onReset={() => {
          setFields(EMPTY);
          setState('idle');
        }}
      />
    );
  }

  const select = (id: keyof Fields, label: string, options: string[]) => (
    <div>
      <label htmlFor={`hf-${id}`} className="field-label">
        {label} <span className="text-red-700">*</span>
      </label>
      <select id={`hf-${id}`} name={id} className="field" value={fields[id]} onChange={onChange} aria-invalid={Boolean(errors[id])} aria-describedby={errors[id] ? `hf-${id}-err` : undefined} required>
        <option value="">Choose</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      {errors[id] && <p id={`hf-${id}-err`} className="field-error">{errors[id]}</p>}
    </div>
  );

  const input = (id: keyof Fields, label: string, type = 'text', autoComplete?: string) => (
    <div>
      <label htmlFor={`hf-${id}`} className="field-label">
        {label} <span className="text-red-700">*</span>
      </label>
      <input id={`hf-${id}`} name={id} type={type} autoComplete={autoComplete} maxLength={200} className="field" value={fields[id]} onChange={onChange} aria-invalid={Boolean(errors[id])} aria-describedby={errors[id] ? `hf-${id}-err` : undefined} required />
      {errors[id] && <p id={`hf-${id}-err`} className="field-error">{errors[id]}</p>}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      {state === 'error' && <ErrorBanner mailtoHref={buildMailto(`Hiring enquiry: ${fields.technology}`, `Name: ${fields.name}\nEmail: ${fields.email}\nCompany: ${fields.company}\n\n${message}`)} />}
      <div className="grid gap-6 sm:grid-cols-2">
        {input('name', 'Name', 'text', 'name')}
        {input('email', 'Business email', 'email', 'email')}
      </div>
      {input('company', 'Company', 'text', 'organization')}
      <div className="grid gap-6 sm:grid-cols-3">
        {select('technology', 'Required technology', TECH_OPTIONS)}
        {select('headcount', 'Number of developers', HEADCOUNT)}
        {select('duration', 'Engagement duration', DURATION)}
      </div>
      <div>
        <label htmlFor="hf-requirements" className="field-label">
          Project requirements <span className="text-red-700">*</span>
        </label>
        <textarea id="hf-requirements" name="requirements" rows={5} maxLength={4800} className="field resize-y" value={fields.requirements} onChange={onChange} aria-invalid={Boolean(errors.requirements)} aria-describedby={errors.requirements ? 'hf-requirements-err' : undefined} placeholder="Seniority, key skills, time zone overlap, start date and anything else we should know." required />
        {errors.requirements && <p id="hf-requirements-err" className="field-error">{errors.requirements}</p>}
      </div>
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="hf-website">Website</label>
        <input id="hf-website" name="website" tabIndex={-1} autoComplete="off" value={fields.website} onChange={onChange} />
      </div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-ink-500">
          No obligation. See our <Link to="/privacy-policy" className="underline underline-offset-2">privacy policy</Link>.
        </p>
        <button type="submit" className="btn-primary shrink-0" disabled={state === 'submitting'}>
          {state === 'submitting' ? 'Sending…' : 'Request developer profiles'}
        </button>
      </div>
    </form>
  );
}
