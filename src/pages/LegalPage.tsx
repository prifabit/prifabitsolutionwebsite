import type { ReactNode } from 'react';
import Seo from '../components/Seo';
import Breadcrumbs from '../components/ui/Breadcrumbs';

export default function LegalPage({ title, path, description, updated, children }: { title: string; path: string; description: string; updated: string; children: ReactNode }) {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: title, href: path },
  ];
  return (
    <>
      <Seo title={title} description={description} path={path} breadcrumbs={crumbs} />
      <section className="border-b border-line bg-paper">
        <div className="shell max-w-3xl pb-12 pt-10 sm:pt-14">
          <Breadcrumbs items={crumbs} />
          <h1 className="font-display text-display-lg">{title}</h1>
          <p className="mt-4 text-sm text-ink-500">Last updated: {updated}</p>
        </div>
      </section>
      <div className="shell max-w-3xl py-14">
        <div className="article-body">{children}</div>
      </div>
    </>
  );
}
