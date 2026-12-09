import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ButtonLink from '../ui/ButtonLink';
import SectionHeading from '../ui/SectionHeading';
import CaseStudyIndex from '../caseStudies/CaseStudyIndex';
import { ATTRIBUTION_LABELS, ATTRIBUTION_NOTE, getCaseStudy, type CaseStudy } from '../../data/caseStudies';
import { getService, type Service } from '../../data/services';
import { SOLUTIONS } from '../../data/solutions';

/*
 * Homepage sections with enough structure to live in their own components.
 * Each one has a different composition on purpose: a grouped service index,
 * a problem-led list and an editorial case study feature.
 */

// The same three groups as the Services menu (PRIMARY_NAV in src/lib/site.ts).
const SERVICE_GROUPS: { heading: string; slugs: string[] }[] = [
  {
    heading: 'Build software',
    slugs: ['custom-software-development', 'enterprise-application-development', 'web-application-development', 'mobile-app-development', 'ui-ux-product-engineering'],
  },
  { heading: 'Modernise and automate', slugs: ['ai-and-machine-learning', 'cloud-devops-modernisation'] },
  { heading: 'Support and extend', slugs: ['application-maintenance-support', 'staff-augmentation'] },
];

const servicesFor = (slugs: string[]) => slugs.map((s) => getService(s)).filter((s): s is Service => Boolean(s));

function ServiceGroup({ heading, services }: { heading: string; services: Service[] }) {
  return (
    <div>
      <h3 className="border-b border-ink-900 pb-3 text-[0.95rem] font-semibold text-ink-900">{heading}</h3>
      <ul>
        {services.map((service) => (
          <li key={service.slug} className="border-b border-line py-5">
            <Link to={service.href} className="group text-lg font-semibold leading-snug text-ink-900 hover:text-brand-700">
              {service.name}
              <ArrowRight aria-hidden="true" className="ml-2 inline h-4 w-4 align-[-2px] text-ink-400 group-hover:text-brand-700" />
            </Link>
            <p className="mt-2 max-w-[34rem] text-[0.95rem] leading-relaxed text-ink-600">{service.summary}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ServicesOverview() {
  const [build, ...rest] = SERVICE_GROUPS;
  return (
    <section className="section border-t border-line bg-white" aria-labelledby="services-h">
      <div className="shell">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            title={<span id="services-h">What we build and support</span>}
            intro="From a first version to long-term maintenance, for new products and for systems you already run."
          />
          <ButtonLink to="/services" variant="arrow" className="shrink-0">
            All services
          </ButtonLink>
        </div>
        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <ServiceGroup heading={build.heading} services={servicesFor(build.slugs)} />
          </div>
          <div className="space-y-12">
            {rest.map((g) => (
              <ServiceGroup key={g.heading} heading={g.heading} services={servicesFor(g.slugs)} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Education has its own product and page; the homepage lists the other six areas.
const HOME_SOLUTIONS = SOLUTIONS.filter((s) => s.id !== 'education');

export function SolutionsOverview() {
  return (
    <section className="section" aria-labelledby="solutions-h">
      <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <SectionHeading title={<span id="solutions-h">Business problems we solve</span>} intro="Start from the problem. We combine services and, where they fit, our own products." />
          <div className="mt-6">
            <ButtonLink to="/solutions" variant="arrow">
              All solutions
            </ButtonLink>
          </div>
        </div>
        <ul className="border-b border-line lg:col-span-8">
          {HOME_SOLUTIONS.map((s) => (
            <li key={s.id} className="grid gap-2 border-t border-line py-5 sm:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] sm:gap-8">
              <p className="text-lg leading-snug text-ink-800">{s.headline}</p>
              <h3 className="font-semibold leading-snug sm:pt-0.5">
                <Link to={`/solutions#${s.id}`} className="text-brand-700 hover:text-brand-800">
                  {s.name}
                  <ArrowRight aria-hidden="true" className="ml-1.5 inline h-4 w-4 align-[-2px]" />
                </Link>
              </h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const pick = (slugs: string[]) => slugs.map((s) => getCaseStudy(s)).filter((c): c is CaseStudy => Boolean(c));

export function CaseStudiesOverview() {
  const lead = getCaseStudy('enterprise-analytics-performance');
  const supporting = pick(['real-estate-property-platform', 'ai-shopping-platform', 'vehicle-insurance-platform']);
  if (!lead) return null;
  const facts: [string, string][] = [
    ['Context', lead.client],
    ['PriFab contribution', `${lead.role}. ${lead.contribution[1]}`],
    ['Technology', lead.stack.slice(0, 4).join(', ')],
  ];
  return (
    <section className="section border-t border-line bg-white" aria-labelledby="work-h">
      <div className="shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            title={<span id="work-h">Selected work by PriFab engineers</span>}
            intro="Each project describes what our engineers were responsible for, often inside a larger client or partner team."
          />
          <ButtonLink to="/case-studies" variant="arrow" track="home-work" className="shrink-0">
            View all case studies
          </ButtonLink>
        </div>

        {/* Lead study: the documented outcome carries the section, set as text */}
        <article className="mt-12 grid gap-10 border-t border-ink-900 pt-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="meta">
              {lead.industry} · {lead.solutionType}
            </p>
            <h3 className="mt-3 font-display text-display-sm text-ink-900">
              <Link to={`/case-studies/${lead.slug}`} className="hover:text-brand-700">
                {lead.title}
              </Link>
            </h3>
            <div className="mt-8 border-l-2 border-brand-500 pl-5">
              <p className="text-sm text-ink-500">Documented outcome</p>
              <p className="mt-2 text-xl leading-snug text-ink-900">{lead.results[0]}</p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <dl className="divide-y divide-line border-b border-line text-[0.95rem]">
              {facts.map(([k, v]) => (
                <div key={k} className="grid gap-1 py-4 first:pt-0 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6">
                  <dt className="font-medium text-ink-900">{k}</dt>
                  <dd className="leading-relaxed text-ink-600">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-ink-500">{ATTRIBUTION_LABELS[lead.attribution]}</p>
              <ButtonLink to={`/case-studies/${lead.slug}`} variant="arrow">
                Read the case study
              </ButtonLink>
            </div>
          </div>
        </article>

        <CaseStudyIndex studies={supporting} summary attribution className="mt-14" />
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-ink-500">{ATTRIBUTION_NOTE}</p>
      </div>
    </section>
  );
}
