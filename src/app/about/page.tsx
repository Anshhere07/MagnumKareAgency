import type { Metadata } from 'next';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { SecondaryButton } from '@/components/ui/SecondaryButton';
import { GradientButton } from '@/components/ui/GradientButton';
import { Cta } from '@/components/sections/Cta';
import {
  SectionReveal,
  SlideFromLeft,
  SlideFromRight,
} from '@/components/animations/ScrollReveal';
import { ROUTES } from '@/config/routes';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about MagnumKare HealthTech Agency Pvt. Ltd. and our dual focus on Healthcare Digital Marketing and Healthcare Technology.',
  alternates: {
    canonical: ROUTES.about,
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#08091B] text-white flex flex-col">
      <div className="flex-grow pt-24 sm:pt-28">
        <SectionContainer maxWidth="xl" padding="md">
          <SectionReveal y={22} duration={0.7} stagger={0.1} className="space-y-8">
            <SectionHeading
              as="h1"
              eyebrow="About MagnumKare"
              title="MagnumKare HealthTech"
              highlight="Agency Pvt. Ltd."
              description="Operating across two equal divisions—Healthcare Digital Marketing and Healthcare Technology & Software Development—serving hospitals, clinics, individual doctors, diagnostic centres, and healthcare businesses."
              accentColor="blue"
            />

            <div className="flex flex-wrap gap-4">
              <GradientButton href={ROUTES.aboutTeam} size="md">
                Meet the Team
              </GradientButton>
              <SecondaryButton href={ROUTES.careers} size="md">
                Careers at MagnumKare
              </SecondaryButton>
            </div>
          </SectionReveal>
        </SectionContainer>

        <SectionContainer maxWidth="xl" surface="secondary" padding="md">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {siteConfig.divisions.map((division, idx) => {
              const Wrapper = idx === 0 ? SlideFromLeft : SlideFromRight;
              return (
                <Wrapper
                  key={division.id}
                  distance={34}
                  duration={0.76}
                  delay={idx === 0 ? 0 : 0.12}
                  className="surface-glass rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-3">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#19E6C3]">
                      Core Division
                    </span>
                    <h2 className="text-2xl font-bold text-white">{division.name}</h2>
                    <p className="text-sm text-[#A8AEC5] leading-relaxed">
                      {division.description}
                    </p>
                  </div>
                  <div>
                    <SecondaryButton href={division.href} size="sm">
                      Explore Division
                    </SecondaryButton>
                  </div>
                </Wrapper>
              );
            })}
          </div>
        </SectionContainer>

        <Cta
          title="Work With"
          highlight="MagnumKare"
          description="Connect with our team in Shahjahanpur or Bengaluru to discuss healthcare marketing or software systems."
        />
      </div>
    </main>
  );
}
