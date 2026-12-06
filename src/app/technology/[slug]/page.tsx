import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ServicePageTemplate } from '@/components/templates/ServicePageTemplate';
import { TECHNOLOGY_SLUGS } from '@/config/routes';
import {
  findTechnologyService,
  technologyServicesRegistry,
} from '@/config/services-registry';

export function generateStaticParams() {
  return TECHNOLOGY_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const service = findTechnologyService(slug);

  if (!service) {
    return { title: 'Service Not Found' };
  }

  return {
    title: `${service.title} | Healthcare Technology`,
    description: service.shortDescription,
    alternates: {
      canonical: service.href,
    },
  };
}

export default async function TechnologyServicePage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const service = findTechnologyService(slug);

  if (!service) {
    notFound();
  }

  const siblingServices = technologyServicesRegistry.filter(
    (item) => item.slug !== service.slug
  );

  return (
    <ServicePageTemplate service={service} siblingServices={siblingServices} />
  );
}
