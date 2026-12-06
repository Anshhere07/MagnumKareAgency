import type { Metadata } from 'next';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { Cta } from '@/components/sections/Cta';
import { FadeUp, SectionReveal } from '@/components/animations/ScrollReveal';
import { ROUTES } from '@/config/routes';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: 'Careers',
  description:
    'Career opportunities at MagnumKare HealthTech Agency Pvt. Ltd.',
  alternates: {
    canonical: ROUTES.careers,
  },
};

export default function CareersPage() {
  return (
    <main className="min-h-screen bg-[#08091B] text-white flex flex-col">
      <div className="flex-grow pt-24 sm:pt-28">
        <SectionContainer maxWidth="xl" padding="md">
          <FadeUp y={22} duration={0.68}>
            <SectionHeading
              as="h1"
              eyebrow="Careers"
              title="Build Healthcare"
              highlight="Digital Systems"
              description="Dedicated careers route for MagnumKare HealthTech Agency Pvt. Ltd. across marketing, creative, and software engineering."
              accentColor="purple"
            />
          </FadeUp>

          <SectionReveal y={20} delay={0.12} duration={0.65} className="mt-12 surface-glass rounded-2xl p-6 sm:p-10 space-y-4 max-w-3xl">
            <h2 className="text-xl font-bold text-white">Open Disciplines</h2>
            <p className="text-sm text-[#A8AEC5] leading-relaxed">
              Verified role listings will be published here once finalized. To express interest in joining our Shahjahanpur or Bengaluru teams, write to{' '}
              <a
                href={`mailto:${siteConfig.contacts[0].email}`}
                className="text-[#19E6C3] hover:underline"
              >
                {siteConfig.contacts[0].email}
              </a>
              .
            </p>
          </SectionReveal>
        </SectionContainer>

        <Cta
          title="Interested in"
          highlight="Collaborating?"
          description="Reach out via our Contact page to connect with the MagnumKare team."
        />
      </div>
    </main>
  );
}
