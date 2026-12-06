import type { Metadata } from 'next';
import { DivisionHubTemplate } from '@/components/templates/DivisionHubTemplate';
import { technologyServicesRegistry } from '@/config/services-registry';
import { ROUTES } from '@/config/routes';

export const metadata: Metadata = {
  title: 'Healthcare Technology & Software Development',
  description:
    'Healthcare software engineering including website development, web applications, clinic EMR/EHR, pharmacy software, hospital ERP, custom software, AI chatbots, CRM & patient portals, and workflow automation.',
  alternates: {
    canonical: ROUTES.technology,
  },
};

export default function TechnologyDivisionPage() {
  return (
    <DivisionHubTemplate
      division="technology"
      eyebrow="Division 02 / Engineering"
      title="Healthcare Technology &"
      highlight="Software Development"
      description="Custom web platforms, clinical EMR/EHR tools, pharmacy software, hospital ERP systems, AI chatbots, and workflow automation engineered for modern care delivery."
      services={technologyServicesRegistry}
      siblingDivisionLabel="Marketing Division"
      siblingDivisionHref={ROUTES.marketing}
    />
  );
}
