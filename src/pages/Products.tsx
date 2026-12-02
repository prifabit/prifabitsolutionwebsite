import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import ButtonLink from '../components/ui/ButtonLink';
import CtaBand from '../components/ui/CtaBand';

// PriFab's own software products. Feature lists are carried over from the
// previous site; unverified performance claims (e.g. "40% efficiency") were removed.
const PRODUCTS = [
  {
    id: 'vansales',
    name: 'VanSales',
    tagline: 'Mobile sales and distribution management',
    description: 'A mobile sales solution for distribution teams, with messaging-bot inventory queries, real-time stock visibility and sales analytics.',
    features: [
      'Inventory queries through messaging bots',
      'Real-time inventory tracking and alerts',
      'Route planning',
      'Customer relationship management',
      'Sales analytics and reporting',
      'Offline capability with cloud sync',
      'GPS tracking and geofencing',
    ],
    lead: true,
  },
  {
    id: 'merchandising',
    name: 'Merchandising Platform',
    tagline: 'Retail execution and visual merchandising',
    description: 'For retail chains and brands that need to check shelf compliance, manage planograms and run store tasks.',
    features: ['Planogram management', 'Visual compliance monitoring', 'Photo verification', 'Brand consistency tracking', 'Task management', 'Performance dashboard'],
    lead: true,
  },
  {
    id: 'hrms',
    name: 'HRMS',
    tagline: 'Human resource management',
    description: 'Employee lifecycle management covering onboarding, payroll, attendance, leave and performance.',
    features: ['Onboarding workflows', 'Payroll management', 'Biometric attendance integration', 'Performance evaluation', 'Leave management', 'Document portal', 'Compliance reporting'],
  },
  {
    id: 'admission-fees',
    name: 'Admission and Fees Management',
    tagline: 'Education institution management',
    description: 'Admissions, fee collection and student information for schools and colleges, with bot-based answers to common enquiries.',
    features: ['Online admission portal', 'Automated fee collection and reminders', 'Student information system', 'Parent communication', 'Examination management', 'Bot support for enquiries'],
  },
  {
    id: 'crm',
    name: 'CRM',
    tagline: 'Customer relationship management',
    description: 'Lead, pipeline and customer communication management for sales teams.',
    features: ['Lead management', 'Sales pipeline tracking', 'Customer communication hub', 'Task automation', 'Sales forecasting', 'Mobile access'],
  },
  {
    id: 'billing',
    name: 'Billing Software',
    tagline: 'Invoicing and billing',
    description: 'Invoicing, payment tracking and financial reporting with tax calculation and multi-currency support.',
    features: ['Invoice generation', 'Payment tracking', 'Customer management', 'Financial reporting', 'Multi-currency support', 'Tax calculation'],
  },
];

export default function Products() {
  const lead = PRODUCTS.filter((p) => p.lead);
  const rest = PRODUCTS.filter((p) => !p.lead);
  return (
    <>
      <Seo
        title="Software Products: VanSales, Merchandising, HRMS, CRM, Billing"
        description="PriFab's own business software: VanSales for field sales, a merchandising platform, HRMS, CRM, billing and admission and fees management for education."
        path="/products"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Products', href: '/products' },
        ]}
      />
      <PageHero
        eyebrow="Products"
        title="Business software we build and maintain ourselves."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Products', href: '/products' },
        ]}
        lede={<p>Alongside client work, PriFab develops its own products for field sales, retail execution, HR, customer management, billing and education. Each can be configured for your organisation.</p>}
      >
        <ButtonLink to="/contact?service=products" track="products-hero" arrow>
          Request a demo
        </ButtonLink>
      </PageHero>

      <section className="section">
        <div className="shell space-y-6">
          {lead.map((p, i) => (
            <article key={p.id} id={p.id} className={`grid scroll-mt-28 gap-0 lg:grid-cols-12 ${i % 2 ? 'bg-paper' : 'bg-ink-900 text-white'}`}>
              <div className="p-8 sm:p-12 lg:col-span-6">
                <p className={i % 2 ? 'eyebrow' : 'eyebrow-light'}>{p.tagline}</p>
                <h2 className={`mt-4 font-display text-display-md ${i % 2 ? '' : 'text-white'}`}>{p.name}</h2>
                <p className={`mt-5 text-lg leading-relaxed ${i % 2 ? 'text-ink-600' : 'text-ink-300'}`}>{p.description}</p>
                <div className="mt-8">
                  <ButtonLink to="/contact?service=products" variant={i % 2 ? 'primary' : 'brand'} track={`product-${p.id}`}>
                    Request a demo
                  </ButtonLink>
                </div>
              </div>
              <ul className={`grid content-center gap-x-8 p-8 sm:grid-cols-2 sm:p-12 lg:col-span-6 ${i % 2 ? 'border-line lg:border-l' : 'border-line-dark lg:border-l'}`}>
                {p.features.map((f) => (
                  <li key={f} className={`border-b py-3 text-[0.95rem] ${i % 2 ? 'border-line text-ink-700' : 'border-line-dark text-ink-300'}`}>
                    {f}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell">
          <h2 className="font-display text-display-md">Business management tools</h2>
          <div className="mt-12 grid gap-x-12 gap-y-14 md:grid-cols-2">
            {rest.map((p) => (
              <article key={p.id} id={p.id} className="scroll-mt-28 border-t-2 border-ink-900 pt-6">
                <p className="meta">{p.tagline}</p>
                <h3 className="mt-2 font-display text-display-sm">{p.name}</h3>
                <p className="mt-3 leading-relaxed text-ink-600">{p.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {p.features.map((f) => (
                    <li key={f} className="chip">
                      {f}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        location="products"
        title="Want to see a product in use?"
        body="Tell us which product you are interested in and how your team works today. We will arrange a walkthrough."
        primary={{ label: 'Request a demo', to: '/contact?service=products' }}
        secondary={{ label: 'Explore our capabilities', to: '/services' }}
      />
    </>
  );
}
