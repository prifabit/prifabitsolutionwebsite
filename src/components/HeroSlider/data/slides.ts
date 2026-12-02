import type { HeroSlide } from '../types';

export const heroSlides: HeroSlide[] = [
  {
    id: 'staff-augmentation',
    title: 'Scale Your Team with Expert Developers',
    subtitle: 'Staff Augmentation Services',
    description: 'Access top-tier IT professionals on-demand. Scale quickly, reduce costs by 60%, and accelerate project delivery with our pre-vetted experts.',
    image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1920&h=720',
    imageAlt: 'Professional development team working on laptops',
    primaryCTA: {
      text: 'Hire Developers',
      href: '/staff-augmentation',
      trackingLabel: 'Hero - Staff Augmentation'
    },
    secondaryCTA: {
      text: 'View Services',
      href: '/services',
      trackingLabel: 'Hero - View Services'
    },
    gradient: 'bg-gradient-to-r from-green-900/80 via-green-800/60 to-transparent',
    textPosition: 'left'
  },
  {
    id: 'ai-solutions',
    title: 'AI-Powered Business Solutions',
    subtitle: 'Intelligent Automation',
    description: 'Transform your business with revolutionary AI-powered products including VanSales, Smart Admission Management, and automated business processes.',
    image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1920&h=720',
    imageAlt: 'AI and machine learning visualization with data analytics',
    primaryCTA: {
      text: 'Explore AI Products',
      href: '/products',
      trackingLabel: 'Hero - AI Products'
    },
    secondaryCTA: {
      text: 'Schedule Demo',
      href: '/contact',
      trackingLabel: 'Hero - AI Demo'
    },
    gradient: 'bg-gradient-to-r from-purple-900/80 via-purple-800/60 to-transparent',
    textPosition: 'left'
  },
  {
    id: 'custom-development',
    title: 'Custom Software Development',
    subtitle: 'Tailored Solutions',
    description: 'End-to-end custom software development services built to meet your specific business requirements and drive digital transformation.',
    image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1920&h=720',
    imageAlt: 'Software developers coding on multiple monitors',
    primaryCTA: {
      text: 'Start Your Project',
      href: '/contact',
      trackingLabel: 'Hero - Custom Development'
    },
    secondaryCTA: {
      text: 'View Portfolio',
      href: '/services#custom-development',
      trackingLabel: 'Hero - Development Portfolio'
    },
    gradient: 'bg-gradient-to-r from-blue-900/80 via-blue-800/60 to-transparent',
    textPosition: 'left'
  },
  {
    id: 'digital-transformation',
    title: 'Digital Transformation Excellence',
    subtitle: 'Modernize Your Business',
    description: 'Comprehensive digital transformation strategies to modernize your operations, enhance efficiency, and accelerate business growth.',
    image: 'https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=1920&h=720',
    imageAlt: 'Modern office with digital transformation technology',
    primaryCTA: {
      text: 'Transform Now',
      href: '/services#digital-transformation',
      trackingLabel: 'Hero - Digital Transformation'
    },
    secondaryCTA: {
      text: 'Learn More',
      href: '/about',
      trackingLabel: 'Hero - Learn More'
    },
    gradient: 'bg-gradient-to-r from-blue-900/80 via-blue-800/60 to-transparent',
    textPosition: 'left'
  },
  {
    id: 'it-consulting',
    title: 'Strategic IT Consulting',
    subtitle: 'Expert Guidance',
    description: 'Strategic technology guidance to optimize your IT infrastructure, improve security, and drive innovation across your organization.',
    image: 'https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=1920&h=720',
    imageAlt: 'IT consultants discussing strategy with business leaders',
    primaryCTA: {
      text: 'Get Consultation',
      href: '/contact',
      trackingLabel: 'Hero - IT Consulting'
    },
    secondaryCTA: {
      text: 'Our Expertise',
      href: '/services#it-consulting',
      trackingLabel: 'Hero - IT Expertise'
    },
    gradient: 'bg-gradient-to-r from-teal-900/80 via-teal-800/60 to-transparent',
    textPosition: 'left'
  }
];