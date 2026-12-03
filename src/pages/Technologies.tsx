import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import CtaBand from '../components/ui/CtaBand';
import { TECH_GROUPS } from '../data/technologies';

export default function Technologies() {
  return (
    <>
      <Seo
        title="Technology Expertise: React, React Native, Node.js, Python, AWS"
        description="The technologies PriFab engineers work with, grouped by capability: front end, mobile, backend, data, cloud and DevOps, AI and quality engineering."
        path="/technologies"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Technologies', href: '/technologies' },
        ]}
      />
      <PageHero
        eyebrow="Technologies"
        title="Technology, organised by what it is used for."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Technologies', href: '/technologies' },
        ]}
        lede={
          <p>
            We group technologies by engineering capability rather than showing a wall of logos. Items marked with a filled dot appear in the work described in our case studies. The rest are part of our service offering and are available on request.
          </p>
        }
      />

      <section className="section">
        <div className="shell">
          <div className="mb-10 flex flex-wrap gap-6 text-sm text-ink-600">
            <span className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-brand-500" /> Used in documented projects
            </span>
            <span className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="h-2 w-2 rounded-full border border-ink-400" /> Also offered
            </span>
          </div>
          {TECH_GROUPS.map((g) => (
            <section key={g.key} id={g.key} aria-labelledby={`${g.key}-h`} className="grid scroll-mt-28 gap-6 border-t border-ink-900/15 py-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <h2 id={`${g.key}-h`} className="font-display text-display-sm">
                  {g.title}
                </h2>
                <p className="mt-3 leading-relaxed text-ink-600">{g.description}</p>
              </div>
              <ul className="grid content-start gap-x-8 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
                {g.items.map((t) => (
                  <li key={t.name} className="flex items-center gap-3 border-b border-line py-3 text-ink-800">
                    <span aria-hidden="true" className={`h-2 w-2 shrink-0 rounded-full ${t.documented ? 'bg-brand-500' : 'border border-ink-400'}`} />
                    {t.name}
                    <span className="sr-only">{t.documented ? '(used in documented projects)' : '(also offered)'}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>

      <CtaBand
        location="technologies"
        title="Need a specific skill set?"
        body="Tell us the stack and seniority you need. We will tell you honestly whether we can staff it well."
        primary={{ label: 'Ask about a skill set', to: '/contact?service=staff-augmentation' }}
        secondary={{ label: 'Discuss a software project', to: '/contact?service=custom-software-development' }}
      />
    </>
  );
}
