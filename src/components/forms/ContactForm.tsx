import { useState, type ChangeEvent, type FormEvent, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Send } from 'lucide-react';
import { isValidEmail, submitEnquiry } from '../../lib/enquiries';
import { trackEvent } from '../../lib/analytics';
import { ErrorBanner, SuccessPanel, type SubmitState } from './FormStatus';
import { buildMailto } from '../../lib/mailto';

const SERVICE_OPTIONS = [
  { value: 'consultation', label: 'A consultation about my requirements' },
  { value: 'ai-engineering', label: 'AI engineering (assistants, agents, automation)' },
  { value: 'staff-augmentation', label: 'Staff augmentation: developers for my team' },
  { value: 'software-engineering', label: 'Software engineering: a complete project' },
  { value: 'data-services', label: 'Data services: annotation and AI training data' },
  { value: 'custom-software-development', label: 'Custom software development' },
  { value: 'web-application-development', label: 'Web application development' },
  { value: 'mobile-app-development', label: 'Mobile application development' },
  { value: 'enterprise-application-development', label: 'Enterprise application or workflow system' },
  { value: 'ecommerce-development', label: 'E-commerce development' },
  { value: 'ui-ux-product-engineering', label: 'UI/UX and product engineering' },
  { value: 'cloud-devops-modernisation', label: 'Cloud or application modernisation' },
  { value: 'application-maintenance-support', label: 'Maintenance and support for an existing application' },
  { value: 'product-vansales', label: 'VanSales demo' },
  { value: 'product-merchandising', label: 'Merchandising solution demo' },
  { value: 'product-prifab-ats', label: 'PriFab ATS demo' },
  { value: 'products', label: 'Another PriFab product (HRMS, CRM, billing, admissions)' },
  { value: 'it-outsourcing', label: 'A project or workstream delivered by PriFab' },
  { value: 'dedicated-development-teams', label: 'A long-term dedicated development team' },
  { value: 'digital-transformation', label: 'Digitising a business process' },
  { value: 'other', label: 'Something else' },
];

type Fields = { name: string; email: string; company: string; phone: string; service: string; message: string; website: string };
const EMPTY: Fields = { name: '', email: '', company: '', phone: '', service: '', message: '', website: '' };

export default function ContactForm({ defaultService: requested = '' }: { defaultService?: string }) {
  const defaultService = SERVICE_OPTIONS.some((o) => o.value === requested) ? requested : '';
  const [fields, setFields] = useState<Fields>({ ...EMPTY, service: defaultService });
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
    if (!isValidEmail(fields.email)) next.email = 'Please enter a valid email address.';
    if (!fields.service) next.service = 'Please choose the closest option.';
    if (fields.message.trim().length < 10) next.message = 'Please tell us a little about what you need (at least 10 characters).';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const serviceLabel = SERVICE_OPTIONS.find((o) => o.value === fields.service)?.label ?? fields.service;

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (fields.website) return; // honeypot: silently ignore bots
    if (!validate()) {
      trackEvent('form_validation_error', { form: 'contact' });
      return;
    }
    if (Date.now() - renderedAt.current < 2500) return; // completed faster than a person could type: ignore
    setState('submitting');
    const result = await submitEnquiry({
      name: fields.name,
      email: fields.email,
      company: fields.company,
      phone: fields.phone,
      service: fields.service,
      message: fields.message,
    });
    if (result.ok) {
      setState('success');
      trackEvent('generate_lead', { form: 'contact', service: fields.service });
    } else {
      setState('error');
      trackEvent('form_submit_error', { form: 'contact' });
    }
  };

  if (state === 'success') {
    return (
      <SuccessPanel
        title="Thank you. Your enquiry has been received."
        body="A member of our team will reply by email. If your request is urgent, call or message us on WhatsApp."
        onReset={() => {
          setFields({ ...EMPTY, service: defaultService });
          setState('idle');
        }}
      />
    );
  }

  const mailto = buildMailto(
    `Website enquiry: ${serviceLabel || 'General'}`,
    `Name: ${fields.name}\nEmail: ${fields.email}\nCompany: ${fields.company}\nPhone: ${fields.phone}\nInterest: ${serviceLabel}\n\n${fields.message}`,
  );

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6" aria-describedby="contact-form-note">
      {state === 'error' && <ErrorBanner mailtoHref={mailto} />}
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="field-label">
            Name <span className="text-red-700">*</span>
          </label>
          <input id="cf-name" name="name" autoComplete="name" maxLength={200} className="field" value={fields.name} onChange={onChange} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'cf-name-err' : undefined} required />
          {errors.name && <p id="cf-name-err" className="field-error">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="cf-email" className="field-label">
            Business email <span className="text-red-700">*</span>
          </label>
          <input id="cf-email" name="email" type="email" autoComplete="email" maxLength={200} className="field" value={fields.email} onChange={onChange} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'cf-email-err' : undefined} required />
          {errors.email && <p id="cf-email-err" className="field-error">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="cf-company" className="field-label">Company</label>
          <input id="cf-company" name="company" autoComplete="organization" maxLength={200} className="field" value={fields.company} onChange={onChange} />
        </div>
        <div>
          <label htmlFor="cf-phone" className="field-label">Phone</label>
          <input id="cf-phone" name="phone" type="tel" autoComplete="tel" maxLength={50} className="field" value={fields.phone} onChange={onChange} />
        </div>
      </div>
      <div>
        <label htmlFor="cf-service" className="field-label">
          What can we help with? <span className="text-red-700">*</span>
        </label>
        <select id="cf-service" name="service" className="field" value={fields.service} onChange={onChange} aria-invalid={Boolean(errors.service)} aria-describedby={errors.service ? 'cf-service-err' : undefined} required>
          <option value="">Choose an option</option>
          {SERVICE_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        {errors.service && <p id="cf-service-err" className="field-error">{errors.service}</p>}
      </div>
      <div>
        <label htmlFor="cf-message" className="field-label">
          Project details <span className="text-red-700">*</span>
        </label>
        <textarea id="cf-message" name="message" rows={6} maxLength={5000} className="field resize-y" value={fields.message} onChange={onChange} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'cf-message-err' : 'cf-message-hint'} placeholder="What are you building, what stage is it at, and where do you need help?" required />
        {errors.message ? <p id="cf-message-err" className="field-error">{errors.message}</p> : <p id="cf-message-hint" className="field-hint">Timelines and budget range are helpful if you have them.</p>}
      </div>
      {/* Honeypot field, hidden from people */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" name="website" tabIndex={-1} autoComplete="off" value={fields.website} onChange={onChange} />
      </div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="contact-form-note" className="text-sm text-ink-500">
          We use your details only to respond to this enquiry. See our <Link to="/privacy-policy" className="underline underline-offset-2">privacy policy</Link>.
        </p>
        <button type="submit" className="btn-primary shrink-0" disabled={state === 'submitting'}>
          <Send aria-hidden="true" className="h-4 w-4" />
          {state === 'submitting' ? 'Sending…' : 'Send enquiry'}
        </button>
      </div>
    </form>
  );
}
