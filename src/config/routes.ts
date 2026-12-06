export const ROUTES = {
  home: '/',
  marketing: '/marketing',
  technology: '/technology',
  portfolio: '/portfolio',
  portfolioCaseStudies: '/portfolio/case-studies',
  portfolioConceptProjects: '/portfolio/concept-projects',
  about: '/about',
  aboutTeam: '/about/team',
  contact: '/contact',
  careers: '/careers',
  privacyPolicy: '/privacy-policy',
  termsAndConditions: '/terms-and-conditions',
  cookiePolicy: '/cookie-policy',
} as const;

export const MARKETING_SLUGS = [
  'seo',
  'aeo-geo',
  'social-media-marketing',
  'graphic-design',
  'video-production',
  'google-ads',
  'meta-ads',
  'patient-acquisition',
  'content-marketing',
] as const;

export const TECHNOLOGY_SLUGS = [
  'website-development',
  'web-applications',
  'clinic-emr-ehr',
  'pharmacy-software',
  'hospital-erp',
  'custom-software',
  'ai-chatbots',
  'crm-patient-portals',
  'automation',
] as const;

export type MarketingSlug = (typeof MARKETING_SLUGS)[number];
export type TechnologySlug = (typeof TECHNOLOGY_SLUGS)[number];

export function getMarketingServiceRoute(slug: MarketingSlug): string {
  return `/marketing/${slug}`;
}

export function getTechnologyServiceRoute(slug: TechnologySlug): string {
  return `/technology/${slug}`;
}

export function getPortfolioProjectRoute(slug: string): string {
  return `/portfolio/${slug}`;
}
