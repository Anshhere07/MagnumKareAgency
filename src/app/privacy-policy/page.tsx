import type { Metadata } from 'next';
import { LegalPageTemplate } from '@/components/templates/LegalPageTemplate';
import { ROUTES } from '@/config/routes';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy framework for MagnumKare HealthTech Agency Pvt. Ltd.',
  alternates: {
    canonical: ROUTES.privacyPolicy,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageTemplate
      title="Privacy Policy"
      description="Structured legal route for MagnumKare HealthTech Agency Pvt. Ltd. privacy practices and data handling disclosures."
      sections={[
        {
          heading: '1. Scope & Entity',
          body: 'This Privacy Policy applies to visitors and healthcare organizations interacting with websites and applications operated by MagnumKare HealthTech Agency Pvt. Ltd.',
        },
        {
          heading: '2. Information Collected',
          body: 'Inquiry details voluntarily submitted through official contact channels (such as name, organization name, email address, and phone number) are used strictly to respond to consultation requests.',
        },
        {
          heading: '3. Data Inquiries',
          body: 'Requests regarding access, correction, or deletion of submitted contact information can be sent directly to our verified contact email listed below.',
        },
      ]}
    />
  );
}
