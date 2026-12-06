import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CheckCircle2, ExternalLink, Globe } from 'lucide-react';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { Cta } from '@/components/sections/Cta';
import {
  FadeUp,
  SectionReveal,
  StaggerContainer,
} from '@/components/animations/ScrollReveal';
import { allPortfolioProjects, findPortfolioProject } from '@/data/portfolio';
import { ROUTES } from '@/config/routes';

export function generateStaticParams() {
  return allPortfolioProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const project = findPortfolioProject(slug);

  if (!project) {
    return { title: 'Project Not Found' };
  }

  return {
    title: `${project.name} | Portfolio`,
    description: project.description,
    alternates: {
      canonical: `/portfolio/${project.slug}`,
    },
  };
}

export default async function PortfolioProjectPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const project = findPortfolioProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#08091B] text-white flex flex-col">
      <div className="flex-grow pt-24 sm:pt-28">
        <SectionContainer maxWidth="lg" padding="md">
          <FadeUp y={14} duration={0.55}>
            <Link
              href={ROUTES.portfolio}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A8AEC5] hover:text-white transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Our Work</span>
            </Link>
          </FadeUp>

          <SectionReveal y={22} duration={0.7} stagger={0.1} className="space-y-8">
            <SectionHeading
              as="h1"
              eyebrow={project.category}
              title={project.name}
              description={project.description}
              accentColor="cyan"
            />

            <div className="flex flex-wrap gap-3">
              {project.services.map((service) => (
                <span
                  key={service}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#10132B] px-3.5 py-2 text-xs font-medium text-white"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#19E6C3]" aria-hidden="true" />
                  <span>{service}</span>
                </span>
              ))}
            </div>

            {project.metrics.length > 0 && (
              <StaggerContainer
                stagger={0.08}
                y={18}
                duration={0.58}
                className="grid grid-cols-1 sm:grid-cols-3 gap-4"
              >
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="surface-glass rounded-2xl p-5"
                  >
                    <div className="text-2xl font-bold text-white">{metric.value}</div>
                    <div className="text-xs uppercase tracking-wider text-[#A8AEC5] mt-1">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </StaggerContainer>
            )}

            {(project.websiteUrl || project.instagramUrl) && (
              <div className="flex flex-wrap gap-4">
                {project.websiteUrl && (
                  <a
                    href={project.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-brand-gradient px-6 py-3 text-sm font-semibold text-white hover:brightness-110 transition-all"
                  >
                    <Globe className="w-4 h-4" aria-hidden="true" />
                    <span>Visit Live Website</span>
                  </a>
                )}
                {project.instagramUrl && (
                  <a
                    href={project.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#10132B] px-6 py-3 text-sm font-semibold text-white hover:border-[#19E6C3]/50 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    <span>View Instagram</span>
                  </a>
                )}
              </div>
            )}
          </SectionReveal>
        </SectionContainer>

        <Cta
          title="Start Your Healthcare"
          highlight="Transformation"
          description="Explore how MagnumKare supports hospitals, clinics, doctors, and diagnostic centres."
        />
      </div>
    </main>
  );
}
