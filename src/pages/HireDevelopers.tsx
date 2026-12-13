import { useSearchParams } from 'react-router-dom';
import Seo from '../components/Seo';
import { PHOTOS } from '../data/images';
import PageHero from '../components/ui/PageHero';
import ButtonLink from '../components/ui/ButtonLink';
import SectionHeading from '../components/ui/SectionHeading';
import HireDeveloperForm from '../components/forms/HireDeveloperForm';
import { ENGAGEMENT_OPTIONS, HIRE_APPROACH, HIRE_PROCESS, HIRE_TECH_GROUPS, HIRE_TECHNOLOGIES, type EngagementId, HIRE_ROLE_CARDS } from '../data/hireDevelopers';
import { CONTACT, CTAS, SITE_URL } from '../lib/site';

const PATH = '/hire-developers';
const isEngagement = (v: string | null): v is EngagementId => ENGAGEMENT_OPTIONS.some((o) => o.id === v);

/**
 * Hire a Developer: developer hiring and IT resource engagement. Part of the
 * Staff Augmentation journey (alongside /services/staff-augmentation), reached from
 * the Services menu under "Support and extend".
 */
const crumbs = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Staff Augmentation', href: '/services/staff-augmentation' },
  { label: 'Hire developers', href: PATH },
];

export default function HireDevelopers() {
  const [params] = useSearchParams();
  const requested = params.get('engagement');
  const engagement = isEngagement(requested) ? requested : undefined;

  // Engagement CTAs keep the choice in the URL (shareable) and always scroll
  // to the form, even when the hash is already #enquiry.
  const toEnquiry = () => window.setTimeout(() => document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0);

  return (
    <>
      <Seo
        title="Hire React, Node.js, Python and React Native Developers"
        description="Hire React developers, Node.js, Python, full-stack and React Native developers, or a dedicated development team, from PriFab in India."
        path={PATH}
        breadcrumbs={crumbs}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'Hire a Developer',
            serviceType: 'Software developer hiring and IT resource engagement',
            description: 'Individual developers, dedicated development teams and project-based engagement from PriFab IT Solutions.',
            provider: { '@type': 'Organization', name: 'PriFab IT Solutions', url: SITE_URL },
            areaServed: ['US', 'GB', 'AE', 'IN', 'EU'],
            url: `${SITE_URL}${PATH}`,
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: 'Engagement options',
              itemListElement: ENGAGEMENT_OPTIONS.map((o) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: o.name, description: o.summary } })),
            },
          },
        ]}
      />

      <PageHero
        photo={PHOTOS.featureStaff}
        pillar="staff-augmentation"
        eyebrow="Hire developers"
        title="Hire developers for your team or your next project"
        breadcrumbs={crumbs}
        lede={
          <p>
            Add developers to your team, set up a dedicated development team, or give PriFab a defined project to deliver. Tell us the role, skills and timing, and we will come back with questions and confirm what we can offer.
          </p>
        }
        aside={
          <div className="rounded border border-line bg-white p-6 shadow-panel sm:p-7">
            <p className="text-sm font-semibold text-ink-900">Technologies you can ask for</p>
            <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
              {HIRE_TECHNOLOGIES.map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-ink-600">Availability depends on the role, seniority and start date. We confirm it with you before anything is agreed.</p>
            <div className="mt-6 border-t border-line pt-5">
              <ButtonLink to="#technologies" variant="arrow">
                Technologies by type of work
              </ButtonLink>
            </div>
          </div>
        }
      >
        <ButtonLink to="#enquiry" track="hire-hero" arrow>
          Request developer profiles
        </ButtonLink>
        <ButtonLink to="#options" variant="secondary" track="hire-hero">
          Compare engagement options
        </ButtonLink>
      </PageHero>

      {/* Engagement options */}
      <section id="options" aria-labelledby="options-h" className="section scroll-mt-16">
        <div className="shell">
          <SectionHeading
            eyebrow="Engagement options"
            title={<span id="options-h">Three ways to work with PriFab developers</span>}
            intro="Roles, rates, working hours and notice periods are agreed in writing before work starts. You can move from one option to another as your needs change."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {ENGAGEMENT_OPTIONS.map((o) => (
              <article key={o.id} id={o.id} aria-labelledby={`${o.id}-h`} className="flex scroll-mt-24 flex-col rounded border border-line bg-white p-6 sm:p-7">
                <h3 id={`${o.id}-h`} className="text-xl font-semibold leading-snug text-ink-900">
                  {o.name}
                </h3>
                <p className="mt-3 leading-relaxed text-ink-600">{o.summary}</p>
                <dl className="mt-6 space-y-4 border-t border-line pt-5 text-[0.95rem]">
                  <div>
                    <dt className="text-sm font-semibold text-ink-900">Best for</dt>
                    <dd className="mt-1 leading-relaxed text-ink-600">{o.bestFor}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold text-ink-900">Who manages the work</dt>
                    <dd className="mt-1 leading-relaxed text-ink-600">{o.manages}</dd>
                  </div>
                </dl>
                {o.more && (
                  <div className="mt-5">
                    <ButtonLink to={o.more.to} variant="arrow">
                      {o.more.label}
                    </ButtonLink>
                  </div>
                )}
                <div className="mt-auto pt-6">
                  <span onClickCapture={toEnquiry}>
                    <ButtonLink to={`${PATH}?engagement=${o.id}#enquiry`} variant="secondary" track={`hire-option-${o.id}`}>
                      {o.cta}
                    </ButtonLink>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Hiring intent by technology */}
      <section id="roles" aria-labelledby="roles-h" className="section scroll-mt-16 border-t border-line">
        <div className="shell">
          <SectionHeading
            eyebrow="Hire by technology"
            title={<span id="roles-h">The developers clients most often ask us for</span>}
            intro="Each request is sourced and assessed for the role. Tell us the stack and seniority in the form below."
          />
          <ul className="mt-12 grid gap-px overflow-hidden rounded border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {HIRE_ROLE_CARDS.map((r) => (
              <li key={r.title} className="flex flex-col bg-white p-6">
                <h3 className="text-lg font-semibold text-ink-900">{r.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-600">{r.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Technologies */}
      <section id="technologies" aria-labelledby="technologies-h" className="section scroll-mt-16 border-y border-line bg-paper">
        <div className="shell">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Technologies"
              title={<span id="technologies-h">Technologies you can request</span>}
              intro="Tell us the technologies your product uses. After the discovery call we confirm whether we can provide developers with the experience you need, and when. If your stack is not listed, add it in the form."
            />
            <ButtonLink to="/technologies" variant="arrow" className="shrink-0 whitespace-nowrap">
              Full technology list
            </ButtonLink>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {HIRE_TECH_GROUPS.map((g) => (
              <div key={g.title} className="rounded border border-line bg-white p-6">
                <h3 className="text-lg font-semibold text-ink-900">{g.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-600">{g.work}</p>
                <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`${g.title} technologies`}>
                  {g.items.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" aria-labelledby="process-h" className="section scroll-mt-16 bg-ink-900 text-white">
        <div className="shell">
          <SectionHeading tone="light" eyebrow="Engagement process" title={<span id="process-h">How hiring works with PriFab</span>} />
          <ol className="mt-14 grid gap-px bg-line-dark sm:grid-cols-2 lg:grid-cols-3">
            {HIRE_PROCESS.map((p, i) => (
              <li key={p.title} className="bg-ink-900 p-7">
                <span className="text-sm font-semibold text-brand-300">Step {i + 1}</span>
                <h3 className="mt-3 text-lg font-semibold text-white">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-300">{p.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-3xl text-ink-300">Availability, start dates, rates and notice periods depend on the role and are agreed in writing for each engagement.</p>
        </div>
      </section>

      {/* Selection, onboarding, communication, delivery */}
      <section aria-labelledby="approach-h" className="section">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="What to expect"
              title={<span id="approach-h">Selection, onboarding and day-to-day work</span>}
              intro="How developers are chosen, how they start, and how the work is run once they do."
            />
          </div>
          <div className="grid gap-px overflow-hidden rounded border border-line bg-line sm:grid-cols-2 lg:col-span-8">
            {HIRE_APPROACH.map((a) => (
              <div key={a.title} className="bg-white p-6 sm:p-7">
                <h3 className="text-lg font-semibold text-ink-900">{a.title}</h3>
                <ul className="mt-4 space-y-2.5 text-[0.95rem] leading-relaxed text-ink-600">
                  {a.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5">
                      <span aria-hidden="true" className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-brand-600" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other routes */}
      <section aria-labelledby="alt-h" className="border-t border-line bg-paper">
        <div className="shell grid gap-6 py-12 md:grid-cols-12 md:items-center">
          <div className="md:col-span-7">
            <h2 id="alt-h" className="font-display text-display-sm">
              Not sure hiring is the right model?
            </h2>
            <p className="mt-3 leading-relaxed text-ink-600">
              If you would rather hand over a whole application, see Software Engineering. To understand how PriFab works as an engineering capacity partner, see Staff Augmentation, or contact us and we will talk it through.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-3 md:col-span-5 md:justify-end">
            <ButtonLink to="/services/software-engineering" variant="arrow">
              Software Engineering
            </ButtonLink>
            <ButtonLink to="/services/staff-augmentation" variant="arrow">
              Staff Augmentation
            </ButtonLink>
            <ButtonLink to={CTAS.consultation.href} variant="arrow" track="hire-alt">
              {CTAS.consultation.label}
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Enquiry form */}
      <section id="enquiry" className="section scroll-mt-16" aria-labelledby="enquiry-h">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Hiring enquiry</p>
            <h2 id="enquiry-h" className="mt-4 font-display text-display-md">
              Tell us who you need
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-600">Share the role and we will reply by email with questions, then confirm what we can offer.</p>
            <h3 className="mt-8 text-sm font-semibold text-ink-900">What happens next</h3>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-[0.95rem] text-ink-600 marker:text-ink-500">
              <li>We review your request.</li>
              <li>We reply by email to arrange a discovery call.</li>
              <li>Where we can match the role, we share profiles for you to interview.</li>
            </ol>
            <p className="mt-8 text-[0.95rem] text-ink-600">
              Prefer email? Write to{' '}
              <a href={`mailto:${CONTACT.email}?subject=Hire%20a%20developer`} className="text-brand-700 underline underline-offset-4">
                {CONTACT.email}
              </a>
              .
            </p>
          </div>
          <div className="lg:col-span-8">
            <HireDeveloperForm engagement={engagement} />
          </div>
        </div>
      </section>
    </>
  );
}
