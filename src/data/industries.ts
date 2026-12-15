// Industry showcase for the homepage. Only sectors backed by the published
// case studies or by PriFab's own products are listed; counts are computed
// from the case study data, never typed. Anchors match /industries.
import { CASE_STUDIES, type CaseFilter } from './caseStudies';
import { PHOTOS, type Photo } from './images';

export interface IndustryTile {
  id: string;
  name: string;
  line: string;
  photo: Photo;
  /** Case study filter, when the sector has published case studies. */
  filter?: CaseFilter;
  /** Evidence when there is no case study (PriFab's own products). */
  evidence?: string;
}

export const INDUSTRY_TILES: IndustryTile[] = [
  { id: 'automotive', name: 'Automotive', line: 'Enterprise analytics and front-end performance', photo: PHOTOS.indAutomotive, filter: 'automotive' },
  { id: 'real-estate', name: 'Real estate and PropTech', line: 'Owner, tenant and rental management apps', photo: PHOTOS.indRealEstate, filter: 'real-estate' },
  { id: 'ecommerce', name: 'E-commerce and retail', line: 'Shopping apps, AI storefronts and assistants', photo: PHOTOS.indEcommerce, filter: 'ecommerce' },
  { id: 'financial-services', name: 'Financial services and insurance', line: 'Trading platforms, AI research tools and insurance backends', photo: PHOTOS.indFinance, filter: 'financial-services' },
  { id: 'healthcare', name: 'Healthcare', line: 'Appointments, patient records and AI assistants', photo: PHOTOS.indHealthcare, filter: 'healthcare' },
  { id: 'media', name: 'Media and entertainment', line: 'Android video streaming', photo: PHOTOS.indMedia, filter: 'media' },
  { id: 'food-hospitality', name: 'Food, hospitality and delivery', line: 'Ordering, live tracking and memberships', photo: PHOTOS.indFood, filter: 'food-hospitality' },
  { id: 'distribution', name: 'Distribution and field sales', line: 'Van sales and merchandising', photo: PHOTOS.indDistribution, evidence: 'PriFab products' },
];

export function caseCount(filter?: CaseFilter) {
  return filter ? CASE_STUDIES.filter((c) => c.filters.includes(filter)).length : 0;
}

/** Photo for a case study card, by the study's industry label. */
export function industryPhoto(industry: string): Photo {
  const i = industry.toLowerCase();
  if (i.includes('automotive')) return PHOTOS.indAutomotive;
  if (i.includes('real estate')) return PHOTOS.indRealEstate;
  if (i.includes('insurance')) return PHOTOS.indInsurance;
  if (i.includes('financial')) return PHOTOS.indFinance;
  if (i.includes('health')) return PHOTOS.indHealthcare;
  if (i.includes('media')) return PHOTOS.indMedia;
  if (i.includes('food')) return PHOTOS.indFood;
  // No dedicated photos yet for these two sectors: use the neutral software and AI card photos.
  if (i.includes('transport')) return PHOTOS.cardSoftware;
  if (i.includes('enterprise software')) return PHOTOS.cardAi;
  return PHOTOS.indEcommerce;
}
