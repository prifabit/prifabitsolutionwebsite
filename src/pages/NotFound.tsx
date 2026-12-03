import { Link } from 'react-router-dom';
import Seo from '../components/Seo';

const NotFound = () => (
  <>
    <Seo title="Page not found" description="The page you are looking for could not be found. Try our services, solutions, products or case studies, or contact PriFab IT Solutions." path="/404" noindex />
    <section className="bg-paper">
      <div className="shell flex min-h-[65vh] flex-col justify-center py-20">
        <p className="text-sm text-brand-700">404</p>
        <h1 className="mt-4 max-w-2xl font-display text-display-lg text-balance">We could not find that page.</h1>
        <p className="lede mt-5 max-w-xl">It may have moved during our recent redesign. These links should get you where you need to go.</p>
        <ul className="mt-10 grid max-w-2xl gap-px bg-line sm:grid-cols-2">
          {[
            { to: '/', label: 'Home' },
            { to: '/solutions', label: 'Solutions' },
            { to: '/products', label: 'Products' },
            { to: '/services', label: 'Services' },
            { to: '/case-studies', label: 'Case studies' },
            { to: '/contact', label: 'Contact PriFab' },
          ].map((l) => (
            <li key={l.to} className="bg-paper">
              <Link to={l.to} className="block px-5 py-4 text-ink-900 hover:bg-white hover:text-brand-700">
                {l.label} →
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  </>
);

export default NotFound;
