import type { Metadata } from 'next';
import { LegalPageTemplate } from '@/components/templates/LegalPageTemplate';
import { ROUTES } from '@/config/routes';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: 'Cookie usage disclosure for MagnumKare HealthTech Agency Pvt. Ltd.',
  alternates: {
    canonical: ROUTES.cookiePolicy,
  },
};

export default function CookiePolicyPage() {
  return (
    <LegalPageTemplate
      title="Cookie Policy"
      description="Structured legal route explaining essential browser storage and cookie preferences."
      sections={[
        {
          heading: '1. Essential Functionality',
          body: 'Essential cookies or local storage keys may be used solely to preserve interface state such as theme preferences and navigation usability.',
        },
        {
          heading: '2. Managing Preferences',
          body: 'Visitors can clear or restrict browser cookies at any time through their browser privacy settings.',
        },
      ]}
    />
  );
}
