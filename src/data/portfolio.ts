import { clientsData } from './clients';
import type { PortfolioProject } from '@/types';

/**
 * Maps existing verified project entries from src/data/clients.ts into the
 * standardized PortfolioProject shape without duplicating or fabricating records.
 */
export const caseStudyProjects: PortfolioProject[] = clientsData.map((client) => ({
  id: client.id,
  slug: client.slug,
  name: client.name,
  category: client.category,
  kind: 'case-study',
  description: client.description,
  services: client.services,
  metrics: client.metrics,
  color: client.color,
  websiteUrl: client.websiteUrl,
  instagramUrl: client.instagramUrl,
  imageUrl: client.imageUrl,
  isComingSoon: client.isComingSoon,
}));

export const conceptProjects: PortfolioProject[] = [];

export const allPortfolioProjects: PortfolioProject[] = [
  ...caseStudyProjects,
  ...conceptProjects,
];

export function findPortfolioProject(slug: string): PortfolioProject | undefined {
  return allPortfolioProjects.find((project) => project.slug === slug);
}
