import { useSearchParams } from 'react-router-dom';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import Seo from '../components/Seo';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import ContactForm from '../components/forms/ContactForm';
import { CONTACT, OFFICES } from '../lib/site';
import { trackEvent } from '../lib/analytics';

export default function Contact() {
  const [params] = useSearchParams();
  const service = params.get('service') ?? '';

  return (
    <>
      <Seo
        title="Contact PriFab IT Solutions | Discuss Your Project"
        description="Discuss your project with PriFab: AI engineering, hiring developers, software, data annotation or a product demo. Based in India, working internationally."
        path="/contact"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Contact', href: '/contact' },
        ]}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            name: 'Contact PriFab IT Solutions',
            url: 'https://prifabit.com/contact',
          },
        ]}
      />

      <section className="border-b border-line bg-paper">
        <div className="shell grid gap-14 pb-16 pt-10 sm:pt-14 lg:grid-cols-12 lg:pb-24">
          <div className="lg:col-span-5">
            <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Contact', href: '/contact' }]} />
            <p className="eyebrow">Contact</p>
            <h1 className="mt-5 font-display text-display-lg text-balance">Discuss your project with our team.</h1>
            <p className="lede mt-6">
              Tell us about the AI solution, software or data work you need, the developers your team is looking for, or a product you would like to see. Every enquiry is read by someone who can discuss the technical detail.
            </p>

            <div className="mt-10 space-y-5">
              <a href={`mailto:${CONTACT.email}`} className="group flex items-start gap-4" onClick={() => trackEvent('contact_click', { method: 'email' })}>
                <Mail aria-hidden="true" className="mt-1 h-5 w-5 text-brand-700" />
                <span>
                  <span className="meta block">Email</span>
                  <span className="mt-1 block text-lg text-ink-900 group-hover:text-brand-700">{CONTACT.email}</span>
                </span>
              </a>
              <a href={CONTACT.phoneHref} className="group flex items-start gap-4" onClick={() => trackEvent('contact_click', { method: 'phone' })}>
                <Phone aria-hidden="true" className="mt-1 h-5 w-5 text-brand-700" />
                <span>
                  <span className="meta block">Phone</span>
                  <span className="mt-1 block text-lg text-ink-900 group-hover:text-brand-700">{CONTACT.phone}</span>
                </span>
              </a>
              <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-4" onClick={() => trackEvent('contact_click', { method: 'whatsapp' })}>
                <MessageCircle aria-hidden="true" className="mt-1 h-5 w-5 text-brand-700" />
                <span>
                  <span className="meta block">WhatsApp</span>
                  <span className="mt-1 block text-lg text-ink-900 group-hover:text-brand-700">Message us on WhatsApp</span>
                </span>
              </a>
              <p className="pl-9 text-sm text-ink-500">{CONTACT.hours}</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-line bg-white p-6 sm:p-10">
              <h2 className="font-display text-display-sm">Send us an enquiry</h2>
              <p className="mt-2 text-ink-600">Fields marked * are required.</p>
              <div className="mt-8">
                <ContactForm defaultService={service} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="offices-h">
        <div className="shell">
          <h2 id="offices-h" className="font-display text-display-md">
            Offices
          </h2>
          <ul className="mt-10 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
            {OFFICES.map((o) => (
              <li key={o.label} className="bg-white p-6 sm:p-7">
                <p className="meta">{o.label}</p>
                <p className="mt-3 text-lg font-medium text-ink-900">{o.city}</p>
                <address className="mt-3 not-italic leading-relaxed text-ink-600">{o.address}</address>
                {o.phone && o.phoneHref && (
                  <a href={o.phoneHref} className="mt-4 inline-block text-[0.95rem] text-brand-700 hover:underline">
                    {o.phone}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
