import React, { Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Header from './components/Header';
import Footer from './components/Footer';
import SEOHead from './components/SEOHead';
import { startAnalytics, trackPageView } from './lib/analytics';
import CookieConsent from './components/privacy/CookieConsent';
import RedirectTo from './components/RedirectTo';
import AdminRoute from './components/admin/AdminRoute';

// Route-level code splitting
const Home = React.lazy(() => import('./pages/Home'));
const About = React.lazy(() => import('./pages/About'));
const Services = React.lazy(() => import('./pages/Services'));
const ServiceDetail = React.lazy(() => import('./pages/ServiceDetail'));
const Products = React.lazy(() => import('./pages/Products'));
const PrifabAts = React.lazy(() => import('./pages/PrifabAts'));
const Solutions = React.lazy(() => import('./pages/Solutions'));
const Industries = React.lazy(() => import('./pages/Industries'));
const Technologies = React.lazy(() => import('./pages/Technologies'));
const CaseStudies = React.lazy(() => import('./pages/CaseStudies'));
const CaseStudyDetail = React.lazy(() => import('./pages/CaseStudyDetail'));
const Careers = React.lazy(() => import('./pages/Careers'));
const Blog = React.lazy(() => import('./pages/Blog'));
const BlogPost = React.lazy(() => import('./pages/BlogPost'));
const Contact = React.lazy(() => import('./pages/Contact'));
const Admin = React.lazy(() => import('./pages/Admin'));
const AdminLogin = React.lazy(() => import('./pages/AdminLogin'));
const AiEngineering = React.lazy(() => import('./pages/pillars/AiEngineering'));
const StaffAugmentation = React.lazy(() => import('./pages/pillars/StaffAugmentation'));
const SoftwareEngineering = React.lazy(() => import('./pages/pillars/SoftwareEngineering'));
const DataServices = React.lazy(() => import('./pages/pillars/DataServices'));
const HireDevelopers = React.lazy(() => import('./pages/HireDevelopers'));
const PrivacyPolicy = React.lazy(() => import('./pages/PrivacyPolicy'));
const CookiePolicy = React.lazy(() => import('./pages/CookiePolicy'));
const Terms = React.lazy(() => import('./pages/Terms'));
const NotFound = React.lazy(() => import('./pages/NotFound'));

// Browser only: the homepage is also rendered at build time (src/entry-server.tsx).
// Consent-aware: loads nothing from Google until the visitor allows analytics.
if (typeof window !== 'undefined') startAnalytics();

/** Page views and scroll restoration on navigation. */
const RouteEffects = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      // Wait for the lazily loaded page to render before scrolling to the anchor.
      const id = decodeURIComponent(location.hash.slice(1));
      let tries = 0;
      const timer = window.setInterval(() => {
        const el = document.getElementById(id);
        if (el || tries > 20) {
          window.clearInterval(timer);
          el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        tries += 1;
      }, 50);
      return () => window.clearInterval(timer);
    }
    window.scrollTo(0, 0);
    return undefined;
  }, [location.pathname, location.hash]);

  useEffect(() => {
    // Let Helmet update document.title first.
    const t = window.setTimeout(() => trackPageView(location.pathname + location.search, document.title), 0);
    return () => window.clearTimeout(t);
  }, [location.pathname, location.search]);

  return null;
};

const LoadingFallback = () => (
  <div className="flex min-h-screen items-center justify-center" role="status" aria-live="polite">
    <span className="sr-only">Loading</span>
    <div className="h-0.5 w-24 overflow-hidden bg-line">
      <div className="h-full w-1/3 animate-[rise_900ms_ease-in-out_infinite_alternate] bg-brand-500" />
    </div>
  </div>
);

/** Everything inside the router. Shared by the browser app and the build-time renderer. */
export function AppContent() {
  return (
    <>
        <RouteEffects />
        <div className="flex min-h-screen flex-col bg-white">
          <SEOHead />
          <Header />
          {/* Early in the DOM so keyboard users reach it soon; shown fixed at the bottom. */}
          <CookieConsent />
          <main id="main" className="flex-1 focus:outline-none">
            <Suspense fallback={<LoadingFallback />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                {/* The four service pillars, in the owner's order. Static paths outrank /services/:slug. */}
                <Route path="/services/ai-engineering" element={<AiEngineering />} />
                <Route path="/services/staff-augmentation" element={<StaffAugmentation />} />
                <Route path="/services/software-engineering" element={<SoftwareEngineering />} />
                <Route path="/services/data-services" element={<DataServices />} />
                <Route path="/services/:slug" element={<ServiceDetail />} />
                {/* Moved in the four-pillar repositioning (301s in public/.htaccess and _redirects). */}
                <Route path="/staff-augmentation" element={<RedirectTo to="/services/staff-augmentation" />} />
                <Route path="/insights" element={<RedirectTo to="/blog" />} />
                <Route path="/hire-developers" element={<HireDevelopers />} />
                <Route path="/solutions" element={<Solutions />} />
                <Route path="/products" element={<Products />} />
                <Route path="/products/prifab-ats" element={<PrifabAts />} />
                <Route path="/industries" element={<Industries />} />
                <Route path="/technologies" element={<Technologies />} />
                <Route path="/case-studies" element={<CaseStudies />} />
                <Route path="/case-studies/:slug" element={<CaseStudyDetail />} />
                <Route path="/careers" element={<Careers />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:slug" element={<BlogPost />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/cookie-policy" element={<CookiePolicy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/admin" element={<AdminRoute><Admin /></AdminRoute>} />
                <Route path="/admin/login" element={<AdminRoute><AdminLogin /></AdminRoute>} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
    </>
  );
}

function App() {
  return (
    <HelmetProvider>
      {/*
        React Router 7 wraps navigation updates in React.startTransition by
        default, which keeps the old page on screen with no loading indicator
        while the next page's code downloads. useTransitions={false} keeps the
        V3.2.3 (React Router 6) behaviour: the loading indicator replaces the
        page straight away. QA section 9 checks this.
      */}
      <Router useTransitions={false}>
        <AppContent />
      </Router>
    </HelmetProvider>
  );
}

export default App;
