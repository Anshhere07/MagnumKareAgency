import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { PortfolioCard } from '@/components/cards/PortfolioCard';
import { SecondaryButton } from '@/components/ui/SecondaryButton';
import { Cta } from '@/components/sections/Cta';
import {
  FadeUp,
  SectionReveal,
  StaggerContainer,
} from '@/components/animations/ScrollReveal';
import { conceptProjects } from '@/data/portfolio';
import { ROUTES } from '@/config/routes';

export const metadata: Metadata = {
  title: 'Concept Projects | Portfolio',
  description: 'Architectural concepts and R&D prototypes across HealthTech and patient experience.',
  alternates: {
    canonical: ROUTES.portfolioConceptProjects,
  },
};

export default function ConceptProjectsPage() {
  return (
    <main className="min-h-screen bg-[#08091B] text-white flex flex-col">
      <div className="flex-grow pt-24 sm:pt-28">
        <SectionContainer maxWidth="xl" padding="md">
          <SectionReveal y={20} duration={0.68} stagger={0.1}>
            <Link
              href={ROUTES.portfolio}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A8AEC5] hover:text-white transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Our Work</span>
            </Link>

            <SectionHeading
              as="h1"
              eyebrow="Portfolio / Concept Projects"
              title="Concept"
              highlight="Projects"
              description="Dedicated route for R&D prototypes and HealthTech product explorations."
              accentColor="purple"
            />
          </SectionReveal>
        </SectionContainer>

        <SectionContainer maxWidth="xl" surface="secondary" padding="md">
          {conceptProjects.length > 0 ? (
            <StaggerContainer
              stagger={0.08}
              y={24}
              duration={0.62}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {conceptProjects.map((project) => (
                <PortfolioCard key={project.id} project={project} />
              ))}
            </StaggerContainer>
          ) : (
            <FadeUp y={22} duration={0.68} className="surface-glass rounded-2xl p-8 sm:p-12 text-center space-y-5 max-w-2xl mx-auto">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C084FC]">
                Route Ready
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Concept Projects Archive
              </h2>
              <p className="text-sm text-[#A8AEC5] leading-relaxed">
                This route is configured to host verified concept explorations once approved in upcoming phases. In the meantime, browse our existing client case studies.
              </p>
              <div className="pt-2">
                <SecondaryButton href={ROUTES.portfolioCaseStudies} size="md">
                  Browse Client Case Studies
                </SecondaryButton>
              </div>
            </FadeUp>
          )}
        </SectionContainer>

        <Cta
          title="Have a Concept to"
          highlight="Build?"
          description="Talk to our engineering and creative teams about custom healthcare digital products."
        />
      </div>
    </main>
  );
}
