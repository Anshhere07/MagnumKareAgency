export type BusinessDivision = 'marketing' | 'technology';

export interface NavLinkItem {
  label: string;
  href: string;
  description?: string;
}

export interface MegaMenuServiceItem {
  title: string;
  slug: string;
  href: string;
  description: string;
  division: BusinessDivision;
  iconName: string;
}

export interface MegaMenuConfig {
  division: BusinessDivision;
  label: string;
  overviewHref: string;
  overviewTitle: string;
  overviewDescription: string;
  items: MegaMenuServiceItem[];
}

export interface ServiceRegistryItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  division: BusinessDivision;
  href: string;
  iconName: string;
  targetAudience: readonly string[];
}

export interface PortfolioMetric {
  label: string;
  value: string;
}

export interface PortfolioProject {
  id: string;
  slug: string;
  name: string;
  category: string;
  kind: 'case-study' | 'concept-project';
  description: string;
  services: string[];
  metrics: PortfolioMetric[];
  color?: string;
  websiteUrl?: string;
  instagramUrl?: string;
  imageUrl?: string;
  isComingSoon?: boolean;
}

export interface LegalPageMeta {
  title: string;
  slug: string;
  description: string;
  effectiveDatePlaceholder: string;
}
