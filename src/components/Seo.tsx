import { Helmet } from 'react-helmet-async';
import { COMPANY_NAME, SITE_URL, isPreLaunchHost } from '../lib/site';

export interface Crumb {
  label: string;
  href: string;
}

interface SeoProps {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article';
  noindex?: boolean;
  breadcrumbs?: Crumb[];
  jsonLd?: Record<string, unknown>[];
  /** Article pages: Open Graph article times and section. */
  article?: { publishedTime: string; modifiedTime?: string; section?: string };
}

const DEFAULT_IMAGE = '/og-image.jpg';

/**
 * Per-page metadata: title, description, canonical, Open Graph, Twitter and
 * optional JSON-LD. Every public route renders exactly one <Seo />.
 */
export default function Seo({
  title,
  description,
  path,
  image = DEFAULT_IMAGE,
  type = 'website',
  noindex = false,
  breadcrumbs,
  jsonLd = [],
  article,
}: SeoProps) {
  const url = `${SITE_URL}${path === '/' ? '/' : path.replace(/\/$/, '')}`;
  const imageUrl = image.startsWith('http') ? image : `${SITE_URL}${image}`;
  const fullTitle = title.includes('PriFab') ? title : `${title} | PriFab IT Solutions`;
  // Browser only: the build-time homepage render has no window (production host assumed).
  const hideHost = typeof window !== 'undefined' && isPreLaunchHost(window.location.hostname);
  const robots = noindex || hideHost ? 'noindex, nofollow' : 'index, follow';

  const schemas = [...jsonLd];
  if (breadcrumbs && breadcrumbs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.label,
        item: `${SITE_URL}${crumb.href}`,
      })),
    });
  }

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={robots} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={COMPANY_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={imageUrl} />
      {/* Size is known only for the default image; article images vary. */}
      {image === DEFAULT_IMAGE && <meta property="og:image:width" content="1200" />}
      {image === DEFAULT_IMAGE && <meta property="og:image:height" content="630" />}
      {article && <meta property="article:published_time" content={article.publishedTime} />}
      {article?.modifiedTime && <meta property="article:modified_time" content={article.modifiedTime} />}
      {article?.section && <meta property="article:section" content={article.section} />}
      <meta property="og:locale" content="en_GB" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />

      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}
