import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { Cta } from '@/components/sections/Cta';
import {
  SectionReveal,
  SlideFromLeft,
  SlideFromRight,
} from '@/components/animations/ScrollReveal';
import { ROUTES } from '@/config/routes';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: 'Team | About MagnumKare',
  description:
    'Leadership and operational hubs at MagnumKare HealthTech Agency Pvt. Ltd.',
  alternates: {
    canonical: ROUTES.aboutTeam,
  },
};

export default function TeamPage() {
  return (
    <main className="min-h-screen bg-[#08091B] text-white flex flex-col">
      <div className="flex-grow pt-24 sm:pt-28">
        <SectionContainer maxWidth="xl" padding="md">
          <SectionReveal y={20} duration={0.68} stagger={0.1}>
            <Link
              href={ROUTES.about}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A8AEC5] hover:text-white transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to About Us</span>
            </Link>

            <SectionHeading
              as="h1"
              eyebrow="About / Team"
              title="Leadership &"
              highlight="Operations"
              description="Structured team route for MagnumKare HealthTech Agency Pvt. Ltd. verified leadership profiles and regional teams."
              accentColor="purple"
            />
          </SectionReveal>
        </SectionContainer>

        <SectionContainer maxWidth="xl" surface="secondary" padding="md">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {siteConfig.offices.map((office, idx) => {
              const Wrapper = idx === 0 ? SlideFromLeft : SlideFromRight;
              return (
                <Wrapper
                  key={office.name}
                  distance={34}
                  duration={0.76}
                  delay={idx === 0 ? 0 : 0.12}
                  className="surface-glass rounded-2xl p-6 sm:p-8 space-y-2"
                >
                  <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#19E6C3]">
                    Operational Hub
                  </div>
                  <h2 className="text-xl font-bold text-white">{office.name}</h2>
                  <p className="text-sm text-[#A8AEC5]">
                    {office.addressLine1}, {office.addressLine2}
                  </p>
                </Wrapper>
              );
            })}
          </div>
        </SectionContainer>

        <Cta
          title="Connect With Our"
          highlight="Specialists"
          description="Reach out to our marketing and engineering contacts directly."
        />
      </div>
    </main>
  );
}
