import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { isValidEmail, submitEnquiry } from '../../lib/enquiries';
import { trackEvent } from '../../lib/analytics';
import { buildMailto } from '../../lib/mailto';
import { ErrorBanner, SuccessPanel, type SubmitState } from './FormStatus';

export interface EnquiryField {
  id: string;
  label: string;
  type: 'select' | 'text' | 'textarea' | 'date';
  options?: string[];
  required?: boolean;
  hint?: string;
  placeholder?: string;
  maxLength?: number;
  rows?: number;
  /** Takes the full row on wide screens (textareas always do). */
  wide?: boolean;
}

interface Props {
  /** Short id used for element ids, e.g. "ai". */
  formId: string;
  /** Form name in analytics events (defaults to formId). */
  trackAs?: string;
  /** Stored as contact_submissions.service (max 100 characters). */
  service: string;
  ariaLabel: string;
  projectLegend: string;
  fields: EnquiryField[];
  /** Ask for the visitor's country (required where the brief lists it). */
  country?: 'required' | 'optional';
  submitLabel: string;
  successTitle: string;
  successBody: string;
  mailSubject: string;
}

const CONTACT_FIELDS = ['name', 'email', 'company', 'country', 'phone', 'website'] as const;
type ContactKey = (typeof CONTACT_FIELDS)[number];

/**
 * Enquiry form for the service pillar pages (AI Engineering, Staff
 * Augmentation, Software Engineering, Data Services). It uses the existing
 * enquiry path: submitEnquiry → Supabase contact_submissions (public INSERT
 * under the existing RLS policy, length limits enforced by the database).
 * The project answers are written to the message field, one "Label: value"
 * line each, as the Hire a Developer form does. No table, column or policy
 * changes. Spam protection: honeypot field and a minimum completion time.
 */
export default function ServiceEnquiryForm({ formId, trackAs = formId, service, ariaLabel, projectLegend, fields, country, submitLabel, successTitle, successBody, mailSubject }: Props) {
  const empty = () => Object.fromEntries([...fields.map((f) => f.id), ...CONTACT_FIELDS].map((k) => [k, ''])) as Record<string, string>;
  const [values, setValues] = useState<Record<string, string>>(empty);
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [state, setState] = useState<SubmitState>('idle');
  const renderedAt = useRef(Date.now());

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const validate = () => {
    const next: Record<string, string> = {};
    for (const f of fields) {
      if (!f.required) continue;
      const v = values[f.id].trim();
      if (f.type === 'select' && !v) next[f.id] = 'Please choose an option.';
      else if (f.type === 'textarea' && v.length < 10) next[f.id] = 'Please add a short description (at least 10 characters).';
      else if (!v) next[f.id] = 'Please fill in this field.';
    }
    if (values.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!isValidEmail(values.email)) next.email = 'Please enter a valid business email.';
    if (values.company.trim().length < 2) next.company = 'Please enter your company name.';
    if (country === 'required' && values.country.trim().length < 2) next.country = 'Please enter your country.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const message = [
    ...(country ? [`Country: ${values.country.trim() || 'Not given'}`] : []),
    ...fields.filter((f) => f.type !== 'textarea').map((f) => `${f.label}: ${values[f.id].trim() || 'Not given'}`),
    ...fields
      .filter((f) => f.type === 'textarea')
      .flatMap((f) => ['', `${f.label}:`, values[f.id].trim() || 'None given']),
  ].join('\n');

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (values.website) return; // honeypot: silently ignore bots
    if (!validate()) {
      trackEvent('form_validation_error', { form: trackAs });
      return;
    }
    if (Date.now() - renderedAt.current < 2500) return; // completed faster than a person could type: ignore
    setState('submitting');
    const result = await submitEnquiry({ name: values.name, email: values.email, company: values.company, phone: values.phone, service, message });
    if (result.ok) {
      setState('success');
      trackEvent('generate_lead', { form: trackAs, service });
    } else {
      setState('error');
      trackEvent('form_submit_error', { form: trackAs });
    }
  };

  if (state === 'success') {
    return (
      <SuccessPanel
        title={successTitle}
        body={successBody}
        onReset={() => {
          setValues(empty());
          renderedAt.current = Date.now();
          setState('idle');
        }}
      />
    );
  }

  const fid = (id: string) => `${formId}-${id}`;
  const describedBy = (id: string, hint?: boolean) => [errors[id] ? `${fid(id)}-err` : '', hint ? `${fid(id)}-hint` : ''].filter(Boolean).join(' ') || undefined;
  const req = <span className="text-red-700">*</span>;
  const optional = <span className="font-normal text-ink-500">(optional)</span>;
  const err = (id: string) =>
    errors[id] ? (
      <p id={`${fid(id)}-err`} className="field-error">
        {errors[id]}
      </p>
    ) : null;

  const control = (f: EnquiryField) => {
    const common = {
      id: fid(f.id),
      name: f.id,
      value: values[f.id],
      onChange,
      className: f.type === 'textarea' ? 'field resize-y' : 'field',
      'aria-invalid': Boolean(errors[f.id]),
      'aria-describedby': describedBy(f.id, Boolean(f.hint)),
      required: f.required,
    };
    if (f.type === 'select')
      return (
        <select {...common}>
          <option value="">Choose</option>
          {f.options?.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      );
    if (f.type === 'textarea') return <textarea {...common} rows={f.rows ?? 4} maxLength={f.maxLength ?? 2000} placeholder={f.placeholder} />;
    return <input {...common} type={f.type} maxLength={f.type === 'date' ? 10 : (f.maxLength ?? 200)} placeholder={f.placeholder} />;
  };

  const contactInput = (id: ContactKey, label: string, opts: { type?: string; autoComplete?: string; required?: boolean; maxLength?: number }) => (
    <div>
      <label htmlFor={fid(id)} className="field-label">
        {label} {opts.required ? req : optional}
      </label>
      <input
        id={fid(id)}
        name={id}
        type={opts.type ?? 'text'}
        autoComplete={opts.autoComplete}
        maxLength={opts.maxLength ?? 200}
        className="field"
        value={values[id]}
        onChange={onChange}
        aria-invalid={Boolean(errors[id])}
        aria-describedby={describedBy(id)}
        required={opts.required}
      />
      {err(id)}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-8" aria-label={ariaLabel}>
      {state === 'error' && (
        <ErrorBanner
          mailtoHref={buildMailto(mailSubject, `Name: ${values.name}\nEmail: ${values.email}\nCompany: ${values.company}\nPhone: ${values.phone}\n\n${message}`)}
        />
      )}

      <fieldset className="space-y-6">
        <legend className="text-lg font-semibold text-ink-900">{projectLegend}</legend>
        <div className="grid gap-6 sm:grid-cols-2">
          {fields.map((f) => (
            <div key={f.id} className={f.type === 'textarea' || f.wide ? 'sm:col-span-2' : undefined}>
              <label htmlFor={fid(f.id)} className="field-label">
                {f.label} {f.required ? req : optional}
              </label>
              {control(f)}
              {f.hint && (
                <p id={`${fid(f.id)}-hint`} className="field-hint">
                  {f.hint}
                </p>
              )}
              {err(f.id)}
            </div>
          ))}
        </div>
      </fieldset>

      <div className="border-t border-line pt-8">
        <fieldset className="space-y-6">
          <legend className="text-lg font-semibold text-ink-900">Your contact details</legend>
          <div className="grid gap-6 sm:grid-cols-2">
            {contactInput('name', 'Name', { autoComplete: 'name', required: true })}
            {contactInput('email', 'Business email', { type: 'email', autoComplete: 'email', required: true })}
            {contactInput('company', 'Company', { autoComplete: 'organization', required: true })}
            {country ? contactInput('country', 'Country', { autoComplete: 'country-name', required: country === 'required', maxLength: 100 }) : contactInput('phone', 'Phone', { type: 'tel', autoComplete: 'tel', maxLength: 50 })}
          </div>
        </fieldset>
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={fid('website')}>Website</label>
        <input id={fid('website')} name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={onChange} />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-sm text-ink-500">
          No obligation. We use these details only to reply to your enquiry. See our{' '}
          <Link to="/privacy-policy" className="underline underline-offset-2">
            privacy policy
          </Link>
          .
        </p>
        <button type="submit" className="btn-primary shrink-0" disabled={state === 'submitting'}>
          {state === 'submitting' ? 'Sending…' : submitLabel}
        </button>
      </div>
    </form>
  );
}
