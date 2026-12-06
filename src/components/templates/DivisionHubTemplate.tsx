import { SectionContainer } from '@/components/layout/SectionContainer';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { ServiceCard } from '@/components/cards/ServiceCard';
import { Cta } from '@/components/sections/Cta';
import { SecondaryButton } from '@/components/ui/SecondaryButton';
import {
  FadeUp,
  SectionReveal,
  StaggerContainer,
} from '@/components/animations/ScrollReveal';
import type { BusinessDivision, ServiceRegistryItem } from '@/types';
import { siteConfig } from '@/config/site';

export interface DivisionHubTemplateProps {
  division: BusinessDivision;
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  services: ServiceRegistryItem[];
  siblingDivisionLabel: string;
  siblingDivisionHref: string;
}

export function DivisionHubTemplate({
  division,
  eyebrow,
  title,
  highlight,
  description,
  services,
  siblingDivisionLabel,
  siblingDivisionHref,
}: DivisionHubTemplateProps) {
  const isMarketing = division === 'marketing';

  return (
    <main className="min-h-screen bg-[#08091B] text-white flex flex-col">
      <div className="flex-grow pt-24 sm:pt-28">
        <SectionContainer maxWidth="xl" padding="md">
          <SectionReveal y={22} duration={0.7} stagger={0.1} className="space-y-8">
            <SectionHeading
              as="h1"
              eyebrow={eyebrow}
              title={title}
              highlight={highlight}
              description={description}
              accentColor={isMarketing ? 'purple' : 'cyan'}
            />

            <div className="flex flex-wrap items-center gap-3">
              {siteConfig.targetCustomers.map((audience) => (
                <span
                  key={audience}
                  className="rounded-full border border-white/10 bg-[#10132B] px-3.5 py-1.5 text-xs font-medium text-[#A8AEC5]"
                >
                  {audience}
                </span>
              ))}
              <SecondaryButton href={siblingDivisionHref} size="sm" className="sm:ml-auto">
                Switch to {siblingDivisionLabel}
              </SecondaryButton>
            </div>
          </SectionReveal>
        </SectionContainer>

        <SectionContainer maxWidth="xl" surface="secondary" padding="md">
          <FadeUp y={22} duration={0.68} className="mb-10">
            <SectionHeading
              eyebrow="Division Capabilities"
              title="Approved Service Architecture"
              description="Select any capability below to view its dedicated service route."
              accentColor={isMarketing ? 'purple' : 'cyan'}
            />
          </FadeUp>

          <StaggerContainer
            stagger={0.07}
            y={24}
            duration={0.62}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </StaggerContainer>
        </SectionContainer>

        <Cta
          eyebrow={eyebrow}
          title="Built for Healthcare"
          highlight="Growth & Infrastructure"
          description="Connect with MagnumKare HealthTech Agency Pvt. Ltd. to scope your marketing or software requirements."
        />
      </div>
    </main>
  );
}
