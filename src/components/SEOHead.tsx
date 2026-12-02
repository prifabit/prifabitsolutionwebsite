import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

const SEOHead: React.FC = () => {
  const location = useLocation();
  
  const getPageData = () => {
    switch (location.pathname) {
      case '/':
        return {
          title: 'PriFab IT Solutions - AI-Powered Software Development & Staff Augmentation',
          description: 'Leading IT solutions company specializing in AI-powered software development, staff augmentation, and digital transformation. Expert developers for hire with 20+ years experience.',
          keywords: 'staff augmentation, software development, AI solutions, IT consulting, hire developers, digital transformation, custom software, mobile apps'
        };
      case '/staff-augmentation':
        return {
          title: 'Staff Augmentation Services - Hire Expert Developers | PriFab IT',
          description: 'Scale your development team with our expert staff augmentation services. Hire skilled developers, designers, and IT professionals on-demand. Flexible engagement models.',
          keywords: 'staff augmentation, hire developers, IT staffing, remote developers, software engineers, dedicated teams, project-based hiring'
        };
      case '/about':
        return {
          title: 'About PriFab IT Solutions - 20+ Years of IT Excellence',
          description: 'Learn about PriFab IT Solutions - a leading technology company with 20+ years of experience, 50+ successful projects, and expert team delivering innovative solutions.',
          keywords: 'about prifab, IT company, technology solutions, software development company, digital transformation experts'
        };
      case '/services':
        return {
          title: 'IT Services - Custom Software Development & Digital Solutions | PriFab',
          description: 'Comprehensive IT services including custom software development, digital transformation, staff augmentation, IT consulting, and digital marketing solutions.',
          keywords: 'IT services, custom software development, digital transformation, IT consulting, digital marketing, web development'
        };
      case '/products':
        return {
          title: 'AI-Powered Software Products - VanSales, HRMS, CRM | PriFab IT',
          description: 'Innovative AI-powered software products including VanSales with intelligent bots, Smart Admission Management, HRMS, CRM, and billing solutions.',
          keywords: 'AI software products, VanSales, HRMS, CRM, admission management, billing software, AI chatbots'
        };
      case '/industries':
        return {
          title: 'Industries We Serve - Healthcare, Finance, Education & More | PriFab',
          description: 'Specialized IT solutions for healthcare, financial services, education, manufacturing, retail, and government sectors with industry-specific expertise.',
          keywords: 'healthcare IT, fintech solutions, education technology, manufacturing software, retail solutions, government IT'
        };
      case '/technologies':
        return {
          title: 'Technology Stack - React, Node.js, AI/ML, Cloud Solutions | PriFab',
          description: 'Cutting-edge technology stack including React, Node.js, Python, AI/ML, cloud platforms, and modern frameworks for scalable software solutions.',
          keywords: 'technology stack, React, Node.js, Python, AI ML, cloud computing, modern frameworks, software technologies'
        };
      case '/careers':
        return {
          title: 'Careers at PriFab IT Solutions - Join Our Expert Team',
          description: 'Join PriFab IT Solutions and build your career with exciting opportunities in software development, AI/ML, DevOps, and technology consulting.',
          keywords: 'IT careers, software developer jobs, AI ML jobs, DevOps careers, technology jobs, remote work'
        };
      case '/blog':
        return {
          title: 'Tech Blog - Latest Insights on AI, Software Development | PriFab',
          description: 'Stay updated with latest technology trends, AI innovations, software development best practices, and digital transformation insights from our experts.',
          keywords: 'technology blog, AI insights, software development, digital transformation, tech trends, programming tutorials'
        };
      case '/contact':
        return {
          title: 'Contact PriFab IT Solutions - Get Free Consultation',
          description: 'Contact PriFab IT Solutions for free consultation on your IT projects. Located in Nanded & Indore. Expert team ready to transform your business.',
          keywords: 'contact prifab, IT consultation, software development quote, hire developers, IT support, Nanded Indore'
        };
      default:
        return {
          title: 'PriFab IT Solutions - AI-Powered Software Development & Staff Augmentation',
          description: 'Leading IT solutions company specializing in AI-powered software development, staff augmentation, and digital transformation services.',
          keywords: 'IT solutions, software development, staff augmentation, digital transformation, AI solutions'
        };
    }
  };

  const pageData = getPageData();
  const siteUrl = 'https://prifabit.com';
  const ogImage = `${siteUrl}/og-image.jpg`;

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{pageData.title}</title>
      <meta name="description" content={pageData.description} />
      <meta name="keywords" content={pageData.keywords} />
      <meta name="author" content="PriFab IT Solutions" />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={`${siteUrl}${location.pathname}`} />

      {/* Open Graph Meta Tags */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={pageData.title} />
      <meta property="og:description" content={pageData.description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={`${siteUrl}${location.pathname}`} />
      <meta property="og:site_name" content="PriFab IT Solutions" />

      {/* Twitter Card Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageData.title} />
      <meta name="twitter:description" content={pageData.description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:site" content="@prifabit" />

      {/* Mobile Meta Tags */}
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="theme-color" content="#3B82F6" />
      <meta name="mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="default" />

      {/* Favicon */}
      <link rel="icon" type="image/x-icon" href="/favicon.ico" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
      <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />

      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "PriFab IT Solutions",
          "url": siteUrl,
          "logo": `${siteUrl}/logo.png`,
          "description": "Leading IT solutions company specializing in AI-powered software development, staff augmentation, and digital transformation services.",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "G-01, Freedom Fighter Nagar, Near Water Tank",
            "addressLocality": "Nanded",
            "addressRegion": "Maharashtra",
            "postalCode": "431603",
            "addressCountry": "IN"
          },
          "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+91-78800-97779",
            "contactType": "customer service",
            "email": "info@prifabit.com"
          },
          "sameAs": [
            "https://linkedin.com/company/prifab-it-solutions",
            "https://twitter.com/prifabit",
            "https://facebook.com/prifabit"
          ]
        })}
      </script>
    </Helmet>
  );
};

export default SEOHead;