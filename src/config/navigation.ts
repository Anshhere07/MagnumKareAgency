import { MegaMenuConfig, NavLinkItem } from '@/types';
import { ROUTES } from './routes';
import { marketingServicesRegistry, technologyServicesRegistry } from './services-registry';

export const primaryNavLinks: NavLinkItem[] = [
  { label: 'Home', href: ROUTES.home },
  { label: 'Marketing', href: ROUTES.marketing },
  { label: 'Technology', href: ROUTES.technology },
  { label: 'Our Work', href: ROUTES.portfolio },
  { label: 'About Us', href: ROUTES.about },
  { label: 'Contact', href: ROUTES.contact },
];

export const marketingMegaMenu: MegaMenuConfig = {
  division: 'marketing',
  label: 'Marketing',
  overviewHref: ROUTES.marketing,
  overviewTitle: 'Healthcare Digital Marketing',
  overviewDescription:
    'Growth channels, search visibility, and creative production built for hospitals, clinics, doctors, and diagnostic centres.',
  items: marketingServicesRegistry.map((service) => ({
    title: service.title,
    slug: service.slug,
    href: service.href,
    description: service.shortDescription,
    division: 'marketing',
    iconName: service.iconName,
  })),
};

export const technologyMegaMenu: MegaMenuConfig = {
  division: 'technology',
  label: 'Technology',
  overviewHref: ROUTES.technology,
  overviewTitle: 'Healthcare Technology & Software',
  overviewDescription:
    'Websites, web applications, EMR/EHR, pharmacy OS, hospital ERP, AI chatbots, and workflow automation.',
  items: technologyServicesRegistry.map((service) => ({
    title: service.title,
    slug: service.slug,
    href: service.href,
    description: service.shortDescription,
    division: 'technology',
    iconName: service.iconName,
  })),
};

export const footerNavigation = {
  marketing: marketingServicesRegistry.slice(0, 6).map((s) => ({
    label: s.title,
    href: s.href,
  })),
  technology: technologyServicesRegistry.slice(0, 6).map((s) => ({
    label: s.title,
    href: s.href,
  })),
  company: [
    { label: 'Our Work', href: ROUTES.portfolio },
    { label: 'Case Studies', href: ROUTES.portfolioCaseStudies },
    { label: 'Concept Projects', href: ROUTES.portfolioConceptProjects },
    { label: 'About Us', href: ROUTES.about },
    { label: 'Our Team', href: ROUTES.aboutTeam },
    { label: 'Careers', href: ROUTES.careers },
    { label: 'Contact', href: ROUTES.contact },
  ],
  legal: [
    { label: 'Privacy Policy', href: ROUTES.privacyPolicy },
    { label: 'Terms & Conditions', href: ROUTES.termsAndConditions },
    { label: 'Cookie Policy', href: ROUTES.cookiePolicy },
  ],
} as const;
