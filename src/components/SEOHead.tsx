import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { COMPANY_NAME, CONTACT, SITE_URL, SOCIAL } from '../lib/site';
import { BRAND } from '../config/brand';

/**
 * Site-wide head tags. Page-specific title, description, canonical and
 * Open Graph tags are rendered by <Seo /> inside each page.
 * Admin routes are always marked noindex.
 */
const SEOHead = () => {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/admin');

  const organisation = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: COMPANY_NAME,
    url: SITE_URL,
    logo: BRAND.schemaLogo,
    description:
      'India-based technology and engineering company providing AI engineering, IT staff augmentation, software engineering and data annotation services to clients in India and internationally, and building business software such as VanSales.',
    knowsAbout: ['AI engineering', 'RAG chatbot development', 'AI agent development', 'IT staff augmentation', 'Dedicated development teams', 'Custom software development', 'Web application development', 'Mobile app development', 'Data annotation'],
    email: CONTACT.email,
    telephone: '+91-78800-97779',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'G-01, Freedom Fighter Nagar, Near Water Tank',
      addressLocality: 'Nanded',
      addressRegion: 'Maharashtra',
      postalCode: '431603',
      addressCountry: 'IN',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: CONTACT.email,
        telephone: '+91-78800-97779',
        url: `${SITE_URL}/contact`,
        availableLanguage: ['English'],
      },
    ],
    // Add further verified profiles (for example Clutch or Crunchbase) to SOCIAL in src/lib/site.ts.
    sameAs: Object.values(SOCIAL),
  };

  return (
    <Helmet htmlAttributes={{ lang: 'en-GB' }}>
      <meta name="author" content={COMPANY_NAME} />
      <meta name="theme-color" content="#0F1E24" />
      {isAdmin && <meta name="robots" content="noindex, nofollow" />}
      {isAdmin && <title>Admin | PriFab IT Solutions</title>}
      <script type="application/ld+json">{JSON.stringify(organisation)}</script>
    </Helmet>
  );
};

export default SEOHead;
