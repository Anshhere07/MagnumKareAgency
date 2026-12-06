import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { PortfolioCard } from '@/components/cards/PortfolioCard';
import { Cta } from '@/components/sections/Cta';
import {
  SectionReveal,
  StaggerContainer,
} from '@/components/animations/ScrollReveal';
import { caseStudyProjects } from '@/data/portfolio';
import { ROUTES } from '@/config/routes';

export const metadata: Metadata = {
  title: 'Case Studies | Portfolio',
  description: 'Client case studies delivered by MagnumKare HealthTech Agency Pvt. Ltd.',
  alternates: {
    canonical: ROUTES.portfolioCaseStudies,
  },
};

export default function CaseStudiesPage() {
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
              eyebrow="Portfolio / Case Studies"
              title="Client"
              highlight="Case Studies"
              description="Existing client engagements across websites, social media, SEO, and healthcare software."
              accentColor="cyan"
            />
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
          title="Partner With"
          highlight="MagnumKare"
          description="Explore how our Healthcare Digital Marketing and Technology divisions work together."
        />
      </div>
    </main>
  );
}
