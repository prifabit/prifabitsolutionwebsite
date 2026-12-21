// Photography used across the site. Every photo is a real photograph from
// Unsplash (https://unsplash.com/license: free for commercial use, no
// permission needed), downloaded once, resized and served from public/images
// as AVIF and WebP. No AI-generated imagery is used. The two data-annotation
// images carry bounding-box labels drawn by PriFab on the stock photo to
// illustrate the service; they are labelled as illustrations where shown.
// Sources are listed in docs/IMAGE_CREDITS.md.

export interface Photo {
  /** File stem in public/images, e.g. "hero-ai" → /images/hero-ai-1024.webp */
  name: string;
  widths: number[];
  alt: string;
  /** Intrinsic aspect ratio (width / height). All photos are cropped to 3:2. */
  ratio?: number;
  /** Unsplash photo id, for the credits file. */
  unsplash: string;
}

const HERO = [640, 1024, 1600, 2200];
const WIDE = [640, 1024, 1600];
const CARD = [480, 800];

export const PHOTOS = {
  heroAi: { name: 'hero-ai', widths: HERO, unsplash: '1573164713988-8665fc963095', alt: 'An engineer with a laptop in a corridor beside a glass-walled server room.' },
  heroStaff: { name: 'hero-staff', widths: HERO, unsplash: '1531482615713-2afd69097998', alt: 'Developers reviewing code together at a laptop in a shared office.' },
  heroSoftware: { name: 'hero-software', widths: HERO, unsplash: '1563986768609-322da13575f3', alt: 'A person using a web application on a laptop while checking a mobile app on a phone.' },
  heroData: { name: 'hero-data', widths: HERO, unsplash: '1506521781263-d8422e82f27a', alt: 'Aerial photo of a car park with each vehicle outlined by a labelled bounding box, as in image annotation for computer vision.' },
  featureAi: { name: 'feature-ai', widths: WIDE, unsplash: '1580894894513-541e068a3e2b', alt: 'Overhead view of a desk with a laptop and two monitors showing an application in development.' },
  featureStaff: { name: 'feature-staff', widths: WIDE, unsplash: '1522071820081-009f0129c71c', alt: 'A team of developers working on laptops around a shared table.' },
  featureData: { name: 'feature-data', widths: WIDE, unsplash: '1449824913935-59a10b8d2000', alt: 'A city street with cars and pedestrians outlined by labelled bounding boxes, as in image annotation for computer vision.' },
  why: { name: 'why', widths: WIDE, unsplash: '1551434678-e076c223a692', alt: 'Two developers working at their monitors in a bright office.' },
  cta: { name: 'cta', widths: WIDE, unsplash: '1606857521015-7f9fcf423740', alt: '' },
  cardAi: { name: 'card-ai', widths: CARD, unsplash: '1531297484001-80022131f5a1', alt: '' },
  cardStaff: { name: 'card-staff', widths: CARD, unsplash: '1552664730-d307ca884978', alt: '' },
  cardSoftware: { name: 'card-software', widths: CARD, unsplash: '1517694712202-14dd9538aa97', alt: '' },
  cardData: { name: 'card-data', widths: CARD, unsplash: '1551288049-bebda4e38f71', alt: '' },
  indAutomotive: { name: 'ind-automotive', widths: CARD, unsplash: '1503376780353-7e6692767b70', alt: '' },
  indRealEstate: { name: 'ind-real-estate', widths: CARD, unsplash: '1512453979798-5ea266f8880c', alt: '' },
  indEcommerce: { name: 'ind-ecommerce', widths: CARD, unsplash: '1556742049-0cfed4f6a45d', alt: '' },
  indInsurance: { name: 'ind-insurance', widths: CARD, unsplash: '1554224155-6726b3ff858f', alt: '' },
  indFinance: { name: 'ind-finance', widths: CARD, unsplash: '1611974789855-9c2a0a7236a3', alt: '' },
  indHealthcare: { name: 'ind-healthcare', widths: CARD, unsplash: '1576091160550-2173dba999ef', alt: '' },
  indFood: { name: 'ind-food', widths: CARD, unsplash: '1526367790999-0150786686a2', alt: '' },
  indMedia: { name: 'ind-media', widths: CARD, unsplash: '1489599849927-2ee91cede3ba', alt: '' },
  indDistribution: { name: 'ind-distribution', widths: CARD, unsplash: '1586528116311-ad8dd3c8310d', alt: '' },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof PHOTOS;
