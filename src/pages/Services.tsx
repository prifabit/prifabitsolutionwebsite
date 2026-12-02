import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import ButtonLink from '../components/ui/ButtonLink';
import CtaBand from '../components/ui/CtaBand';
import { SERVICES, type Service } from '../data/services';

const groups: { key: Service['group']; title: string; intro: string }[] = [
  { key: 'talent', title: 'Engineering capacity', intro: 'Add engineers to your team, or hand over a defined workstream.' },
  { key: 'build', title: 'Software development', intro: 'Design, build and support web, mobile and enterprise applications.' },
  { key: 'specialist', title: 'Specialist capabilities', intro: 'AI, data, cloud and the modernisation work around them.' },
];

export default function Services() {
  return (
    <>
      <Seo
        title="Software Development and IT Staff Augmentation Services"
        description="Dedicated developers, dedicated teams, custom software, web and mobile applications, AI and machine learning, data engineering, cloud and DevOps, and IT outsourcing."
        path="/services"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
        ]}
      />
      <PageHero
        eyebrow="Services"
        title="Engineering capacity and software delivery, under one roof."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
        ]}
        lede={<p>Most clients start with one of two needs: experienced engineers to strengthen their team, or a partner to deliver a defined piece of software. We do both, and engagements often move from one to the other.</p>}
      >
        <ButtonLink to="/staff-augmentation" track="services-hero" arrow>
          Hire Dedicated Developers
        </ButtonLink>
        <ButtonLink to="/contact" variant="secondary">
          Request a Development Proposal
        </ButtonLink>
      </PageHero>

      {groups.map((g, gi) => (
        <section key={g.key} id={g.key} className={`section ${gi % 2 === 1 ? 'border-y border-line bg-paper' : ''}`}>
          <div className="shell grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs text-brand-700">0{gi + 1}</p>
              <h2 className="mt-3 font-display text-display-md">{g.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink-600">{g.intro}</p>
            </div>
            <ul className="lg:col-span-8">
              {SERVICES.filter((s) => s.group === g.key).map((s) => (
                <li key={s.slug} id={s.slug} className="scroll-mt-28 border-t border-ink-900/15 first:border-t-0">
                  <Link to={s.href} className="group grid gap-3 py-7 sm:grid-cols-[1fr_auto] sm:gap-8 first:pt-0">
                    <span>
                      <span className="block text-xl font-medium text-ink-900 group-hover:text-brand-700">{s.name}</span>
                      <span className="mt-2 block leading-relaxed text-ink-600">{s.summary}</span>
                    </span>
                    <ArrowRight aria-hidden="true" className="hidden h-5 w-5 self-center text-ink-400 transition-transform group-hover:translate-x-1 group-hover:text-brand-700 sm:block" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section className="section border-t border-line">
        <div className="shell grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="font-display text-display-sm">Software products</h2>
            <p className="mt-3 leading-relaxed text-ink-600">PriFab also builds its own business software, including field sales, HRMS, CRM and education management tools.</p>
            <div className="mt-5">
              <ButtonLink to="/products" variant="arrow">
                View products
              </ButtonLink>
            </div>
          </div>
          <div>
            <h2 className="font-display text-display-sm">Technology</h2>
            <p className="mt-3 leading-relaxed text-ink-600">See the languages, frameworks and platforms our engineers work with, grouped by capability.</p>
            <div className="mt-5">
              <ButtonLink to="/technologies" variant="arrow">
                Technology expertise
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <CtaBand location="services" primary={{ label: 'Book a Consultation', to: '/contact' }} secondary={{ label: 'Explore Our Work', to: '/case-studies' }} />
    </>
  );
}
