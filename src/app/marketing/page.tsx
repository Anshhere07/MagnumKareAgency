import type { Metadata } from 'next';
import { DivisionHubTemplate } from '@/components/templates/DivisionHubTemplate';
import { marketingServicesRegistry } from '@/config/services-registry';
import { ROUTES } from '@/config/routes';

export const metadata: Metadata = {
  title: 'Healthcare Digital Marketing',
  description:
    'Healthcare digital marketing services including SEO, AEO & GEO, social media, graphic design, video production, Google Ads, Meta Ads, patient acquisition, and content marketing.',
  alternates: {
    canonical: ROUTES.marketing,
  },
};

export default function MarketingDivisionPage() {
  return (
    <DivisionHubTemplate
      division="marketing"
      eyebrow="Division 01 / Growth"
      title="Healthcare Digital"
      highlight="Marketing"
      description="Search, AI visibility, paid media, creative production, and patient acquisition architectures built specifically for healthcare organizations."
      services={marketingServicesRegistry}
      siblingDivisionLabel="Technology Division"
      siblingDivisionHref={ROUTES.technology}
    />
  );
}
