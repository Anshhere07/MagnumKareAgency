import { MetadataRoute } from 'next';
import { servicesData } from '@/data/services';
import { clientsData } from '@/data/clients';
import {
  ROUTES,
  MARKETING_SLUGS,
  TECHNOLOGY_SLUGS,
  getMarketingServiceRoute,
  getTechnologyServiceRoute,
  getPortfolioProjectRoute,
} from '@/config/routes';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.magnumkare.in';

  const staticRoutes: MetadataRoute.Sitemap = [
    ROUTES.home,
    ROUTES.marketing,
    ROUTES.technology,
    ROUTES.portfolio,
    ROUTES.portfolioCaseStudies,
    ROUTES.portfolioConceptProjects,
    ROUTES.about,
    ROUTES.aboutTeam,
    ROUTES.contact,
    ROUTES.careers,
    ROUTES.privacyPolicy,
    ROUTES.termsAndConditions,
    ROUTES.cookiePolicy,
    '/services',
    '/clients',
  ].map((route) => ({
    url: `${baseUrl}${route === '/' ? '' : route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '/' ? 1.0 : 0.85,
  }));

  const marketingRoutes: MetadataRoute.Sitemap = MARKETING_SLUGS.map((slug) => ({
    url: `${baseUrl}${getMarketingServiceRoute(slug)}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const technologyRoutes: MetadataRoute.Sitemap = TECHNOLOGY_SLUGS.map((slug) => ({
    url: `${baseUrl}${getTechnologyServiceRoute(slug)}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const portfolioRoutes: MetadataRoute.Sitemap = clientsData.map((client) => ({
    url: `${baseUrl}${getPortfolioProjectRoute(client.slug)}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const legacyServiceRoutes: MetadataRoute.Sitemap = servicesData.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  const legacyClientRoutes: MetadataRoute.Sitemap = clientsData.map((client) => ({
    url: `${baseUrl}/clients/${client.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [
    ...staticRoutes,
    ...marketingRoutes,
    ...technologyRoutes,
    ...portfolioRoutes,
    ...legacyServiceRoutes,
    ...legacyClientRoutes,
  ];
}
