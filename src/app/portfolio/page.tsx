import type { Metadata } from 'next';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { PortfolioCard } from '@/components/cards/PortfolioCard';
import { SecondaryButton } from '@/components/ui/SecondaryButton';
import { Cta } from '@/components/sections/Cta';
import {
  SectionReveal,
  StaggerContainer,
} from '@/components/animations/ScrollReveal';
import { caseStudyProjects } from '@/data/portfolio';
import { ROUTES } from '@/config/routes';

export const metadata: Metadata = {
  title: 'Our Work & Portfolio',
  description:
    'Explore case studies and concept projects across healthcare digital marketing and healthcare software engineering.',
  alternates: {
    canonical: ROUTES.portfolio,
  },
};

export default function PortfolioOverviewPage() {
  return (
    <main className="min-h-screen bg-[#08091B] text-white flex flex-col">
      <div className="flex-grow pt-24 sm:pt-28">
        <SectionContainer maxWidth="xl" padding="md">
          <SectionReveal y={22} duration={0.7} stagger={0.1} className="space-y-8">
            <SectionHeading
              as="h1"
              eyebrow="Our Work"
              title="Portfolio &"
              highlight="Client Impact"
              description="Verified healthcare and institutional deployments across web development, marketing, SEO, and clinical software."
              accentColor="blue"
            />

            <div className="flex flex-wrap gap-3">
              <SecondaryButton href={ROUTES.portfolioCaseStudies} size="sm">
                Case Studies
              </SecondaryButton>
              <SecondaryButton href={ROUTES.portfolioConceptProjects} size="sm">
                Concept Projects
              </SecondaryButton>
            </div>
          </SectionReveal>
        </SectionContainer>

        <SectionContainer maxWidth="xl" surface="secondary" padding="md">
          <StaggerContainer
            stagger={0.08}
            y={24}
            duration={0.62}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {caseStudyProjects.map((project) => (
              <PortfolioCard key={project.id} project={project} />
            ))}
          </StaggerContainer>
        </SectionContainer>

        <Cta
          title="Have a Project in"
          highlight="Healthcare?"
          description="Discuss your clinic, hospital, or diagnostic centre roadmap with our team."
        />
      </div>
    </main>
  );
}
