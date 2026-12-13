// Homepage hero carousel: one slide per service pillar, in the owner's order.
// Headlines, supporting text and CTA labels are the owner's wording from the
// December 2026 visual redesign brief (register L14).
import { PHOTOS, type Photo } from './images';
import type { PillarId } from './pillars';

export interface HeroSlide {
  pillar: PillarId;
  label: string;
  headline: string;
  body: string;
  cta: { label: string; href: string };
  secondary: { label: string; href: string };
  photo: Photo;
  /** object-position for small screens, where the photo is cropped tall. */
  mobilePosition: string;
  /** Shown under the photo where it carries drawn annotations. */
  note?: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    pillar: 'ai-engineering',
    label: 'AI Engineering',
    headline: 'Build Intelligent Solutions. Transform What’s Possible.',
    body: 'Develop practical AI applications, intelligent assistants and automated workflows that help your business work smarter.',
    cta: { label: 'Explore AI Engineering', href: '/services/ai-engineering' },
    secondary: { label: 'Discuss an AI project', href: '/services/ai-engineering#enquiry' },
    photo: PHOTOS.heroAi,
    mobilePosition: '62% 50%',
  },
  {
    pillar: 'staff-augmentation',
    label: 'Staff Augmentation',
    headline: 'Scale Your Engineering Team. Accelerate Delivery.',
    body: 'Extend your capabilities with carefully screened developers and flexible engineering support aligned with your project requirements.',
    cta: { label: 'Hire Developers', href: '/hire-developers' },
    secondary: { label: 'How staff augmentation works', href: '/services/staff-augmentation' },
    photo: PHOTOS.heroStaff,
    mobilePosition: '70% 50%',
  },
  {
    pillar: 'software-engineering',
    label: 'Software Engineering',
    headline: 'Turn Your Ideas Into Powerful Software.',
    body: 'From web and mobile applications to enterprise platforms, build reliable software designed around your business.',
    cta: { label: 'Explore Software Engineering', href: '/services/software-engineering' },
    secondary: { label: 'Discuss your project', href: '/services/software-engineering#enquiry' },
    photo: PHOTOS.heroSoftware,
    mobilePosition: '60% 50%',
  },
  {
    pillar: 'data-services',
    label: 'Data Services',
    headline: 'Prepare Better Data. Power Better AI.',
    body: 'Structured, annotated and quality-checked data to support machine learning and intelligent applications.',
    cta: { label: 'Explore Data Services', href: '/services/data-services' },
    secondary: { label: 'Discuss a data project', href: '/services/data-services#enquiry' },
    photo: PHOTOS.heroData,
    mobilePosition: '75% 50%',
    note: 'Illustration: bounding-box labels drawn on a stock photo.',
  },
];
