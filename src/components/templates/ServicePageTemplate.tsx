import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { ServiceCard } from '@/components/cards/ServiceCard';
import { Cta } from '@/components/sections/Cta';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import {
  FadeIn,
  FadeUp,
  SlideFromLeft,
  SlideFromRight,
  StaggerContainer,
} from '@/components/animations/ScrollReveal';
import type { ServiceRegistryItem } from '@/types';
import { ROUTES } from '@/config/routes';

export interface ServicePageTemplateProps {
  service: ServiceRegistryItem;
  siblingServices: ServiceRegistryItem[];
}

export function ServicePageTemplate({
  service,
  siblingServices,
}: ServicePageTemplateProps) {
  const isMarketing = service.division === 'marketing';
  const divisionHref = isMarketing ? ROUTES.marketing : ROUTES.technology;
  const divisionLabel = isMarketing
    ? 'Healthcare Digital Marketing'
    : 'Healthcare Technology & Software';

  return (
    <main className="min-h-screen bg-[#08091B] text-white flex flex-col">
      <div className="flex-grow pt-24 sm:pt-28">
        <SectionContainer maxWidth="xl" padding="md">
          <FadeIn duration={0.55}>
            <Link
              href={divisionHref}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A8AEC5] hover:text-white transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to {divisionLabel}</span>
            </Link>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Unequal Split 8:4 — Larger primary content area */}
            <SlideFromLeft distance={38} duration={0.8} className="lg:col-span-8 space-y-6">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-[#10132B] text-[#19E6C3]">
                <ServiceIcon name={service.iconName} className="w-7 h-7" />
              </div>

              <SectionHeading
                as="h1"
                eyebrow={divisionLabel}
                title={service.title}
                description={service.shortDescription}
                accentColor={isMarketing ? 'purple' : 'cyan'}
              />
            </SlideFromLeft>

            {/* Unequal Split 8:4 — Smaller sidebar card */}
            <SlideFromRight
              distance={24}
              duration={0.64}
              delay={0.14}
              className="lg:col-span-4 surface-glass rounded-2xl p-6 space-y-4"
            >
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#19E6C3]">
                Who This Serves
              </div>
              <ul className="space-y-2 text-sm text-[#A8AEC5]">
                {service.targetAudience.map((audience) => (
                  <li key={audience} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#397BFF]" />
                    <span>{audience}</span>
                  </li>
                ))}
              </ul>
            </SlideFromRight>
          </div>
        </SectionContainer>

        <SectionContainer maxWidth="xl" surface="secondary" padding="md">
          <FadeUp y={22} duration={0.68} className="mb-8">
            <SectionHeading
              eyebrow="Same Division"
              title="Related Capabilities"
              accentColor={isMarketing ? 'purple' : 'cyan'}
            />
          </FadeUp>

          <StaggerContainer
            stagger={0.09}
            y={24}
            duration={0.62}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {siblingServices.slice(0, 3).map((sibling) => (
              <ServiceCard key={sibling.id} service={sibling} />
            ))}
          </StaggerContainer>
        </SectionContainer>

        <Cta
          title={`Plan Your ${service.title}`}
          highlight="Roadmap"
          description="Discuss requirements with our healthcare marketing and engineering specialists."
        />
      </div>
    </main>
  );
}
