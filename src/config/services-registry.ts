import { ServiceRegistryItem } from '@/types';
import {
  MARKETING_SLUGS,
  TECHNOLOGY_SLUGS,
  MarketingSlug,
  TechnologySlug,
  getMarketingServiceRoute,
  getTechnologyServiceRoute,
} from './routes';

const HEALTHCARE_AUDIENCE = [
  'Hospitals',
  'Clinics',
  'Individual Doctors',
  'Diagnostic Centres',
  'Healthcare Businesses',
] as const;

export const marketingServicesRegistry: ServiceRegistryItem[] = [
  {
    id: 'mkt-seo',
    slug: 'seo',
    title: 'Healthcare SEO',
    shortDescription:
      'Technical and local search architecture tailored for hospitals, clinics, diagnostic centres, and medical specialists.',
    division: 'marketing',
    href: getMarketingServiceRoute('seo'),
    iconName: 'Search',
    targetAudience: HEALTHCARE_AUDIENCE,
  },
  {
    id: 'mkt-aeo-geo',
    slug: 'aeo-geo',
    title: 'AEO & GEO',
    shortDescription:
      'Answer Engine and Generative Engine Optimization structured for AI search citations and medical query discovery.',
    division: 'marketing',
    href: getMarketingServiceRoute('aeo-geo'),
    iconName: 'Sparkles',
    targetAudience: HEALTHCARE_AUDIENCE,
  },
  {
    id: 'mkt-smm',
    slug: 'social-media-marketing',
    title: 'Social Media Marketing',
    shortDescription:
      'Consistent, trust-centered social media management and community engagement for healthcare brands and doctors.',
    division: 'marketing',
    href: getMarketingServiceRoute('social-media-marketing'),
    iconName: 'Share2',
    targetAudience: HEALTHCARE_AUDIENCE,
  },
  {
    id: 'mkt-graphic-design',
    slug: 'graphic-design',
    title: 'Graphic Design',
    shortDescription:
      'Clinical brand identity systems, campaign creatives, and patient education visual collateral.',
    division: 'marketing',
    href: getMarketingServiceRoute('graphic-design'),
    iconName: 'Palette',
    targetAudience: HEALTHCARE_AUDIENCE,
  },
  {
    id: 'mkt-video',
    slug: 'video-production',
    title: 'Video Production',
    shortDescription:
      'Doctor introduction videos, clinic walkthroughs, and short-form patient education video production.',
    division: 'marketing',
    href: getMarketingServiceRoute('video-production'),
    iconName: 'Video',
    targetAudience: HEALTHCARE_AUDIENCE,
  },
  {
    id: 'mkt-google-ads',
    slug: 'google-ads',
    title: 'Google Ads',
    shortDescription:
      'High-intent search and local Google Maps campaigns structured around specialty consultations and diagnostics.',
    division: 'marketing',
    href: getMarketingServiceRoute('google-ads'),
    iconName: 'MousePointerClick',
    targetAudience: HEALTHCARE_AUDIENCE,
  },
  {
    id: 'mkt-meta-ads',
    slug: 'meta-ads',
    title: 'Meta Ads',
    shortDescription:
      'Targeted Instagram and Facebook awareness and appointment campaigns for regional healthcare providers.',
    division: 'marketing',
    href: getMarketingServiceRoute('meta-ads'),
    iconName: 'Target',
    targetAudience: HEALTHCARE_AUDIENCE,
  },
  {
    id: 'mkt-patient-acquisition',
    slug: 'patient-acquisition',
    title: 'Patient Acquisition',
    shortDescription:
      'End-to-end appointment funnels connecting local patient demand to clinic and hospital booking workflows.',
    division: 'marketing',
    href: getMarketingServiceRoute('patient-acquisition'),
    iconName: 'Users',
    targetAudience: HEALTHCARE_AUDIENCE,
  },
  {
    id: 'mkt-content',
    slug: 'content-marketing',
    title: 'Content Marketing',
    shortDescription:
      'Patient-friendly medical articles, specialty landing pages, and educational resources built for clarity.',
    division: 'marketing',
    href: getMarketingServiceRoute('content-marketing'),
    iconName: 'FileText',
    targetAudience: HEALTHCARE_AUDIENCE,
  },
];

export const technologyServicesRegistry: ServiceRegistryItem[] = [
  {
    id: 'tech-web-dev',
    slug: 'website-development',
    title: 'Website Development',
    shortDescription:
      'Fast, responsive, SEO-ready websites engineered for hospitals, clinics, diagnostic labs, and practitioners.',
    division: 'technology',
    href: getTechnologyServiceRoute('website-development'),
    iconName: 'Globe',
    targetAudience: HEALTHCARE_AUDIENCE,
  },
  {
    id: 'tech-web-apps',
    slug: 'web-applications',
    title: 'Web Applications',
    shortDescription:
      'Interactive browser-based portals, appointment scheduling platforms, and healthcare operations dashboards.',
    division: 'technology',
    href: getTechnologyServiceRoute('web-applications'),
    iconName: 'AppWindow',
    targetAudience: HEALTHCARE_AUDIENCE,
  },
  {
    id: 'tech-emr',
    slug: 'clinic-emr-ehr',
    title: 'Clinic EMR / EHR',
    shortDescription:
      'Electronic medical and health record workflows built for doctor consultations, prescriptions, and patient history.',
    division: 'technology',
    href: getTechnologyServiceRoute('clinic-emr-ehr'),
    iconName: 'Activity',
    targetAudience: HEALTHCARE_AUDIENCE,
  },
  {
    id: 'tech-pharmacy',
    slug: 'pharmacy-software',
    title: 'Pharmacy Software',
    shortDescription:
      'Counter-ready pharmacy billing, inventory management, and stock tracking software systems.',
    division: 'technology',
    href: getTechnologyServiceRoute('pharmacy-software'),
    iconName: 'Pill',
    targetAudience: HEALTHCARE_AUDIENCE,
  },
  {
    id: 'tech-erp',
    slug: 'hospital-erp',
    title: 'Hospital ERP',
    shortDescription:
      'Unified multi-department hospital management architectures connecting OPD/IPD, billing, labs, and staff.',
    division: 'technology',
    href: getTechnologyServiceRoute('hospital-erp'),
    iconName: 'Database',
    targetAudience: HEALTHCARE_AUDIENCE,
  },
  {
    id: 'tech-custom',
    slug: 'custom-software',
    title: 'Custom Software',
    shortDescription:
      'Bespoke software systems tailored to specialized clinical workflows, diagnostic reporting, and healthcare operations.',
    division: 'technology',
    href: getTechnologyServiceRoute('custom-software'),
    iconName: 'Code2',
    targetAudience: HEALTHCARE_AUDIENCE,
  },
  {
    id: 'tech-ai-chatbots',
    slug: 'ai-chatbots',
    title: 'AI Chatbots',
    shortDescription:
      'Automated patient inquiry assistants for appointment routing, clinic timings, and frequently asked questions.',
    division: 'technology',
    href: getTechnologyServiceRoute('ai-chatbots'),
    iconName: 'Bot',
    targetAudience: HEALTHCARE_AUDIENCE,
  },
  {
    id: 'tech-crm-portals',
    slug: 'crm-patient-portals',
    title: 'CRM & Patient Portals',
    shortDescription:
      'Centralized patient relationship management and self-service portals for records, reports, and follow-ups.',
    division: 'technology',
    href: getTechnologyServiceRoute('crm-patient-portals'),
    iconName: 'UserCheck',
    targetAudience: HEALTHCARE_AUDIENCE,
  },
  {
    id: 'tech-automation',
    slug: 'automation',
    title: 'Workflow Automation',
    shortDescription:
      'Connected appointment reminders, CRM sync, and operational triggers reducing manual administrative overhead.',
    division: 'technology',
    href: getTechnologyServiceRoute('automation'),
    iconName: 'Workflow',
    targetAudience: HEALTHCARE_AUDIENCE,
  },
];

export function findMarketingService(slug: string): ServiceRegistryItem | undefined {
  if (!MARKETING_SLUGS.includes(slug as MarketingSlug)) return undefined;
  return marketingServicesRegistry.find((item) => item.slug === slug);
}

export function findTechnologyService(slug: string): ServiceRegistryItem | undefined {
  if (!TECHNOLOGY_SLUGS.includes(slug as TechnologySlug)) return undefined;
  return technologyServicesRegistry.find((item) => item.slug === slug);
}
