import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ServicePageTemplate } from '@/components/templates/ServicePageTemplate';
import { MARKETING_SLUGS } from '@/config/routes';
import {
  findMarketingService,
  marketingServicesRegistry,
} from '@/config/services-registry';

export function generateStaticParams() {
  return MARKETING_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const service = findMarketingService(slug);

  if (!service) {
    return { title: 'Service Not Found' };
  }

  return {
    title: `${service.title} | Healthcare Digital Marketing`,
    description: service.shortDescription,
    alternates: {
      canonical: service.href,
    },
  };
}

export default async function MarketingServicePage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const service = findMarketingService(slug);

  if (!service) {
    notFound();
  }

  const siblingServices = marketingServicesRegistry.filter(
    (item) => item.slug !== service.slug
  );

  return (
    <ServicePageTemplate service={service} siblingServices={siblingServices} />
  );
}
