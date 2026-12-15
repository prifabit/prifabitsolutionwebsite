import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import CtaBand from '../components/ui/CtaBand';
import { CASE_STUDIES, type CaseFilter } from '../data/caseStudies';

interface Industry {
  id: string;
  filter?: CaseFilter;
  slugs?: string[];
  name: string;
  body: string;
  themes: string[];
}

// Every industry here is backed by documented case studies or by PriFab's own products.
const INDUSTRIES: Industry[] = [
  {
    id: 'real-estate',
    filter: 'real-estate',
    name: 'Real estate and PropTech',
    body: 'Owner and tenant apps that bring payments, documents, service requests and communication into one place. Our engineers have worked on a developer\'s property owner app and a multi-role rental platform.',
    themes: ['Property lifecycle management', 'Rent and service payments', 'Document management', 'Multi-role access'],
  },
  {
    id: 'ecommerce',
    filter: 'ecommerce',
    name: 'E-commerce and retail',
    body: 'High-traffic shopping apps, AI-enabled storefronts and conversational commerce. The work centres on catalogue performance, secure checkout and personalisation.',
    themes: ['Mobile shopping apps', 'Checkout and payments', 'AI recommendations', 'Agent-based purchasing'],
  },
  {
    id: 'financial-services',
    filter: 'financial-services',
    name: 'Financial services and insurance',
    body: 'Order management and live portfolio tracking for a trading platform, AI assistants for stock analysis and options research, internal trade dashboards for a pension fund, and serverless backend services for a vehicle insurance platform.',
    themes: ['Trading and portfolio platforms', 'AI-assisted market research', 'Policy and claims workflows', 'Serverless APIs'],
  },
  {
    id: 'automotive',
    filter: 'automotive',
    name: 'Automotive',
    body: 'Front-end leadership on an enterprise analytics platform for a global automotive manufacturer, where dashboard load time fell from about 40 seconds to about 5.',
    themes: ['Embedded analytics', 'Front-end performance', 'Legacy stabilisation'],
  },
  {
    id: 'healthcare',
    filter: 'healthcare',
    name: 'Healthcare',
    body: 'Appointment and patient record management with a mobile app and staff dashboard kept in sync, and an AI patient assistant whose answers cite verified medical documents.',
    themes: ['Appointment booking', 'Patient records', 'Document-grounded AI assistants', 'Access control for sensitive data'],
  },
  {
    id: 'media',
    filter: 'media',
    name: 'Media and entertainment',
    body: 'An Android streaming app with ExoPlayer, offline playback, caching and analytics.',
    themes: ['Video streaming', 'Offline playback', 'Caching', 'App stability'],
  },
  {
    id: 'food-hospitality',
    filter: 'food-hospitality',
    name: 'Food, hospitality and delivery',
    body: 'Food ordering with multiple delivery modes, live GPS order tracking and a membership-based dining rewards app.',
    themes: ['Ordering and payments', 'Live tracking', 'Memberships and offers', 'Push notifications'],
  },
  {
    id: 'transport',
    filter: 'transport',
    name: 'Transport and mobility',
    body: 'A passenger app for real-time bus tracking, with route maps, stops, estimated arrival times and push alerts.',
    themes: ['Real-time vehicle tracking', 'Routes and schedules', 'Arrival estimates', 'Passenger notifications'],
  },
  {
    id: 'distribution',
    name: 'Distribution and field sales',
    body: 'PriFab\'s own VanSales and merchandising products support field sales teams with mobile ordering, inventory visibility and retail execution.',
    themes: ['Van sales', 'Merchandising', 'Route and inventory management'],
  },
  {
    id: 'education',
    name: 'Education',
    body: 'PriFab\'s admission and fees management product helps institutions run admissions, fee collection and parent communication.',
    themes: ['Admissions', 'Fee management', 'Student information'],
  },
];

export default function Industries() {
  return (
    <>
      <Seo
        title="Industries: Real Estate, Retail, Financial Services and More"
        description="Software and engineering experience across distribution, retail, financial services, real estate, automotive, healthcare, education, media and transport."
        path="/industries"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Industries', href: '/industries' },
        ]}
      />
      <PageHero
        eyebrow="Industries"
        title="Sector experience you can check."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Industries', href: '/industries' },
        ]}
        lede={<p>We only list industries where we can point to documented project work or to software we build ourselves. Each sector links to the relevant case studies.</p>}
      />

      <section className="pb-section pt-8">
        <div className="shell">
          {INDUSTRIES.map((ind) => {
            const studies = ind.filter ? CASE_STUDIES.filter((c) => c.filters.includes(ind.filter!)) : [];
            return (
              <article key={ind.id} id={ind.id} className="grid scroll-mt-28 gap-6 border-b border-line py-12 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-4">
                  <h2 className="font-display text-display-sm">{ind.name}</h2>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-lg leading-relaxed text-ink-700">{ind.body}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {ind.themes.map((t) => (
                      <li key={t} className="chip">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="lg:col-span-3">
                  {studies.length > 0 ? (
                    <>
                      <p className="meta">Case studies</p>
                      <ul className="mt-3 space-y-2">
                        {studies.map((s) => (
                          <li key={s.slug}>
                            <Link to={`/case-studies/${s.slug}`} className="text-[0.95rem] text-ink-800 underline decoration-line underline-offset-4 hover:text-brand-700 hover:decoration-brand-500">
                              {s.shortTitle}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <>
                      <p className="meta">PriFab products</p>
                      <Link to="/products" className="mt-3 inline-block text-[0.95rem] text-ink-800 underline decoration-line underline-offset-4 hover:text-brand-700">
                        View products
                      </Link>
                    </>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <CtaBand location="industries" secondary={{ label: 'See case studies', to: '/case-studies' }} />
    </>
  );
}
