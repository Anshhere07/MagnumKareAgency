import type { Metadata } from 'next';
import { LegalPageTemplate } from '@/components/templates/LegalPageTemplate';
import { ROUTES } from '@/config/routes';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms and conditions for MagnumKare HealthTech Agency Pvt. Ltd.',
  alternates: {
    canonical: ROUTES.termsAndConditions,
  },
};

export default function TermsAndConditionsPage() {
  return (
    <LegalPageTemplate
      title="Terms & Conditions"
      description="Structured legal route governing use of MagnumKare HealthTech Agency Pvt. Ltd. digital properties."
      sections={[
        {
          heading: '1. Acceptance of Terms',
          body: 'By accessing websites operated by MagnumKare HealthTech Agency Pvt. Ltd., you agree to use the site for lawful informational and business inquiry purposes.',
        },
        {
          heading: '2. Intellectual Property',
          body: 'Brand assets, software architectures, design systems, and written materials published on this site remain the property of MagnumKare HealthTech Agency Pvt. Ltd. or their respective client owners.',
        },
        {
          heading: '3. Service Agreements',
          body: 'Specific project scopes, deliverables, timelines, and service-level terms for healthcare marketing or software engagements are governed by executed written agreements.',
        },
      ]}
    />
  );
}
