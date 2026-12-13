import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { isValidEmail, submitEnquiry } from '../../lib/enquiries';
import { trackEvent } from '../../lib/analytics';
import { buildMailto } from '../../lib/mailto';
import { ErrorBanner, SuccessPanel, type SubmitState } from './FormStatus';
import {
  ENGAGEMENT_OPTIONS,
  HIRE_DURATION,
  HIRE_EXPERIENCE,
  HIRE_HEADCOUNT,
  HIRE_ROLES,
  HIRE_TECHNOLOGIES,
  type EngagementId,
} from '../../data/hireDevelopers';

const ENGAGEMENTS = [...ENGAGEMENT_OPTIONS.map((o) => o.formValue), 'Not sure yet'];

type Fields = {
  engagement: string;
  role: string;
  otherSkills: string;
  headcount: string;
  experience: string;
  duration: string;
  startDate: string;
  budget: string;
  details: string;
  name: string;
  email: string;
  company: string;
  country: string;
  phone: string;
  website: string; // honeypot
};
type ErrorKey = keyof Fields | 'skills';

const EMPTY: Fields = {
  engagement: '',
  role: '',
  otherSkills: '',
  headcount: '',
  experience: '',
  duration: '',
  startDate: '',
  budget: '',
  details: '',
  name: '',
  email: '',
  company: '',
  country: '',
  phone: '',
  website: '',
};

const engagementValue = (id?: EngagementId) => ENGAGEMENT_OPTIONS.find((o) => o.id === id)?.formValue ?? '';

/**
 * Hire a Developer enquiry form. Uses the existing enquiry path
 * (submitEnquiry → Supabase contact_submissions, anon INSERT under the
 * existing RLS policy) with service = "hire-developers". The structured
 * answers go into the message field, as the staff augmentation form does.
 * No new table, column or policy.
 */
export default function HireDeveloperForm({ engagement }: { engagement?: EngagementId }) {
  const [fields, setFields] = useState<Fields>({ ...EMPTY, engagement: engagementValue(engagement) });
  const [skills, setSkills] = useState<string[]>([]);
  const [errors, setErrors] = useState<Partial<Record<ErrorKey, string>>>({});
  const [state, setState] = useState<SubmitState>('idle');
  // Second spam signal alongside the honeypot: forms completed faster than a person could type are dropped.
  const renderedAt = useRef(Date.now());

  // An engagement option chosen on the page (or in the link) preselects the field.
  useEffect(() => {
    if (engagement) setFields((f) => ({ ...f, engagement: engagementValue(engagement) }));
  }, [engagement]);

  const clearError = (key: ErrorKey) => {
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFields((f) => ({ ...f, [name]: value }));
    clearError(name as keyof Fields);
    if (name === 'otherSkills') clearError('skills');
  };

  const toggleSkill = (skill: string) => {
    setSkills((s) => (s.includes(skill) ? s.filter((x) => x !== skill) : [...s, skill]));
    clearError('skills');
  };

  const validate = () => {
    const next: typeof errors = {};
    if (!fields.engagement) next.engagement = 'Please choose an engagement option, or “Not sure yet”.';
    if (!fields.role) next.role = 'Please choose a role.';
    if (skills.length === 0 && fields.otherSkills.trim().length < 2) next.skills = 'Please choose at least one skill, or list the skills you need.';
    if (!fields.headcount) next.headcount = 'Please choose a number.';
    if (!fields.experience) next.experience = 'Please choose an experience level.';
    if (!fields.duration) next.duration = 'Please choose a duration.';
    if (fields.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!isValidEmail(fields.email)) next.email = 'Please enter a valid business email.';
    if (fields.company.trim().length < 2) next.company = 'Please enter your company name.';
    if (fields.country.trim().length < 2) next.country = 'Please enter your country.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const skillList = [...skills, ...(fields.otherSkills.trim() ? [fields.otherSkills.trim()] : [])].join(', ');
  const message = [
    `Country: ${fields.country.trim()}`,
    `Engagement option: ${fields.engagement}`,
    `Role: ${fields.role}`,
    `Skills: ${skillList}`,
    `Number of developers: ${fields.headcount}`,
    `Experience: ${fields.experience}`,
    `Duration: ${fields.duration}`,
    `Expected start date: ${fields.startDate || 'Not given'}`,
    `Budget: ${fields.budget.trim() || 'Not given'}`,
    '',
    'Additional details:',
    fields.details.trim() || 'None given',
  ].join('\n');

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (fields.website) return; // honeypot: silently ignore bots
    if (!validate()) {
      trackEvent('form_validation_error', { form: 'hire-developers' });
      return;
    }
    if (Date.now() - renderedAt.current < 2500) return; // completed faster than a person could type: ignore
    setState('submitting');
    const result = await submitEnquiry({
      name: fields.name,
      email: fields.email,
      company: fields.company,
      phone: fields.phone,
      service: 'hire-developers',
      message,
    });
    if (result.ok) {
      setState('success');
      trackEvent('generate_lead', { form: 'hire-developers', engagement: fields.engagement, role: fields.role, headcount: fields.headcount });
    } else {
      setState('error');
      trackEvent('form_submit_error', { form: 'hire-developers' });
    }
  };

  if (state === 'success') {
    return (
      <SuccessPanel
        title="Thanks. We have your hiring request."
        body="We will review it and reply by email, usually with a few questions about the role, and confirm what we can offer."
        onReset={() => {
          setFields(EMPTY);
          setSkills([]);
          renderedAt.current = Date.now();
          setState('idle');
        }}
      />
    );
  }

  const describedBy = (id: ErrorKey, hint?: boolean) => [errors[id] ? `hd-${id}-err` : '', hint ? `hd-${id}-hint` : ''].filter(Boolean).join(' ') || undefined;
  const req = <span className="text-red-700">*</span>;
  const err = (id: ErrorKey) =>
    errors[id] ? (
      <p id={`hd-${id}-err`} className="field-error">
        {errors[id]}
      </p>
    ) : null;

  const select = (id: keyof Fields, label: string, options: string[]) => (
    <div>
      <label htmlFor={`hd-${id}`} className="field-label">
        {label} {req}
      </label>
      <select id={`hd-${id}`} name={id} className="field" value={fields[id]} onChange={onChange} aria-invalid={Boolean(errors[id])} aria-describedby={describedBy(id)} required>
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

  const input = (id: keyof Fields, label: string, opts: { type?: string; autoComplete?: string; required?: boolean; hint?: string; maxLength?: number } = {}) => (
    <div>
      <label htmlFor={`hd-${id}`} className="field-label">
        {label} {opts.required ? req : <span className="font-normal text-ink-500">(optional)</span>}
      </label>
      <input
        id={`hd-${id}`}
        name={id}
        type={opts.type ?? 'text'}
        autoComplete={opts.autoComplete}
        maxLength={opts.maxLength ?? 200}
        className="field"
        value={fields[id]}
        onChange={onChange}
        aria-invalid={Boolean(errors[id])}
        aria-describedby={describedBy(id, Boolean(opts.hint))}
        required={opts.required}
      />
      {opts.hint && (
        <p id={`hd-${id}-hint`} className="field-hint">
          {opts.hint}
        </p>
      )}
      {err(id)}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-8" aria-label="Hire a developer enquiry">
      {state === 'error' && (
        <ErrorBanner
          mailtoHref={buildMailto(
            `Hire a developer: ${fields.role || 'enquiry'}`,
            `Name: ${fields.name}\nEmail: ${fields.email}\nCompany: ${fields.company}\nPhone: ${fields.phone}\n\n${message}`,
          )}
        />
      )}

      <fieldset className="space-y-6">
        <legend className="text-lg font-semibold text-ink-900">The role</legend>
        <div className="grid gap-6 sm:grid-cols-2">
          {select('engagement', 'Engagement option', ENGAGEMENTS)}
          {select('role', 'Role', HIRE_ROLES)}
        </div>

        <fieldset aria-describedby={describedBy('skills')}>
          <legend className="field-label">Skills needed {req}</legend>
          <div className="mt-1 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-3 md:grid-cols-5">
            {HIRE_TECHNOLOGIES.map((t) => (
              <label key={t} className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded border border-line px-3 py-2 text-[0.95rem] text-ink-800 has-[:checked]:border-ink-900 has-[:checked]:bg-paper">
                <input type="checkbox" name="skills" value={t} checked={skills.includes(t)} onChange={() => toggleSkill(t)} className="h-4 w-4 accent-ink-900" />
                {t}
              </label>
            ))}
          </div>
          <div className="mt-4">
            <label htmlFor="hd-otherSkills" className="field-label">
              Other skills <span className="font-normal text-ink-500">(optional)</span>
            </label>
            <input id="hd-otherSkills" name="otherSkills" maxLength={300} className="field" value={fields.otherSkills} onChange={onChange} aria-describedby="hd-otherSkills-hint" />
            <p id="hd-otherSkills-hint" className="field-hint">
              For example TypeScript, AWS, MySQL or a specific library.
            </p>
          </div>
          {err('skills')}
        </fieldset>

        <div className="grid gap-6 sm:grid-cols-3">
          {select('headcount', 'Number of developers', HIRE_HEADCOUNT)}
          {select('experience', 'Experience', HIRE_EXPERIENCE)}
          {select('duration', 'Duration', HIRE_DURATION)}
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {input('startDate', 'Expected start date', { type: 'date', hint: 'An approximate date is fine.', maxLength: 10 })}
          {input('budget', 'Budget', { hint: 'For example a monthly budget per developer, or a total for a project, in your currency.', maxLength: 100 })}
        </div>
        <div>
          <label htmlFor="hd-details" className="field-label">
            Anything else we should know <span className="font-normal text-ink-500">(optional)</span>
          </label>
          <textarea
            id="hd-details"
            name="details"
            rows={4}
            maxLength={3000}
            className="field resize-y"
            value={fields.details}
            onChange={onChange}
            placeholder="The product, your team, time zone, interview process or anything else that helps."
          />
        </div>
      </fieldset>

      <div className="border-t border-line pt-8">
        <fieldset className="space-y-6">
        <legend className="text-lg font-semibold text-ink-900">Your contact details</legend>
        <div className="grid gap-6 sm:grid-cols-2">
          {input('name', 'Name', { autoComplete: 'name', required: true })}
          {input('email', 'Business email', { type: 'email', autoComplete: 'email', required: true })}
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {input('company', 'Company', { autoComplete: 'organization', required: true })}
          {input('country', 'Country', { autoComplete: 'country-name', required: true, maxLength: 100 })}
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {input('phone', 'Phone', { type: 'tel', autoComplete: 'tel', maxLength: 50 })}
        </div>
        </fieldset>
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="hd-website">Website</label>
        <input id="hd-website" name="website" tabIndex={-1} autoComplete="off" value={fields.website} onChange={onChange} />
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
          {state === 'submitting' ? 'Sending…' : 'Send hiring request'}
        </button>
      </div>
    </form>
  );
}
