import { MetadataRoute } from 'next';
import { servicesData } from '@/data/services';
import { clientsData } from '@/data/clients';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.magnumkare.in';

  // Base and static routes
  const routes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/clients`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
  ];

  // Dynamic service routes
  const serviceRoutes: MetadataRoute.Sitemap = servicesData.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  // Dynamic client routes
  const clientRoutes: MetadataRoute.Sitemap = clientsData.map((client) => ({
    url: `${baseUrl}/clients/${client.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...routes, ...serviceRoutes, ...clientRoutes];
}
