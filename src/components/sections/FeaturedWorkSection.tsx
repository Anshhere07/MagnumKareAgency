import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { SecondaryButton } from '@/components/ui/SecondaryButton';
import { PrefetchLink } from '@/components/ui/PrefetchLink';
import { FadeUp, StaggerContainer } from '@/components/animations/ScrollReveal';
import { ROUTES } from '@/config/routes';

interface FeaturedProjectItem {
  id: string;
  title: string;
  badge: 'Client Project' | 'Conceptual Design' | 'Technology Demo';
  category: string;
  description: string;
  tags: string[];
  href: string;
  imageUrl?: string;
}

const FEATURED_PROJECTS: FeaturedProjectItem[] = [
  {
    id: 'satyanand-hospital',
    title: 'Satyanand Hospital',
    badge: 'Client Project',
    category: 'Healthcare Digital Transformation',
    description:
      'Hospital digital ecosystem combining web experience, social media management, and search visibility.',
    tags: ['Website', 'Social Media', 'SEO'],
    href: '/portfolio/satyanand-hospital',
    imageUrl: '/images/clients/satyanand-hospital.png',
  },
  {
    id: 'jain-hospital',
    title: 'Jain Hospital',
    badge: 'Client Project',
    category: 'Comprehensive Healthcare IT',
    description:
      'End-to-end digital footprint for a regional healthcare provider across web, SEO, and social outreach.',
    tags: ['Website', 'SEO', 'Social Media'],
    href: '/portfolio/jain-hospital',
    imageUrl: '/images/clients/jain-hospital.png',
  },
  {
    id: 'vardan-hospital',
    title: 'Vardan Hospital',
    badge: 'Client Project',
    category: 'Hospital Digital Infrastructure',
    description:
      'Scalable hospital web architecture and organic search strategy built for clinical services.',
    tags: ['Website', 'SEO', 'Social Media'],
    href: '/portfolio/vardan-hospital',
    imageUrl: '/images/clients/vardan-hospital.png',
  },
  {
    id: 'concept-diagnostic-portal',
    title: 'Diagnostic Booking & Report Portal',
    badge: 'Conceptual Design',
    category: 'UX Architecture Concept',
    description:
      'Conceptual web experience demonstrating streamlined test booking, home sample collection scheduling, and digital lab report access.',
    tags: ['UI/UX Concept', 'Web App Architecture'],
    href: ROUTES.portfolioConceptProjects,
  },
  {
    id: 'demo-clinic-emr',
    title: 'Clinic EMR & OPD Workflow Suite',
    badge: 'Technology Demo',
    category: 'Clinical Software Capability',
    description:
      'Technology demonstration showcasing patient intake, digital prescriptions, and branch record synchronization.',
    tags: ['Clinic EMR / EHR', 'Custom Software'],
    href: '/technology/clinic-emr-ehr',
  },
  {
    id: 'demo-pharmacy-os',
    title: 'Pharmacy Inventory & Counter OS',
    badge: 'Technology Demo',
    category: 'Pharmacy Software Capability',
    description:
      'Technology demonstration illustrating fast counter billing, low-stock alerts, and medicine inventory tracking.',
    tags: ['Pharmacy Software', 'Automation'],
    href: '/technology/pharmacy-software',
  },
];

const badgeStyles: Record<FeaturedProjectItem['badge'], string> = {
  'Client Project': 'border-[#19E6C3]/35 bg-[#19E6C3]/10 text-[#19E6C3]',
  'Conceptual Design': 'border-[#8B20FF]/40 bg-[#8B20FF]/15 text-[#C084FC]',
  'Technology Demo': 'border-[#397BFF]/40 bg-[#397BFF]/15 text-[#60A5FA]',
};

export function FeaturedWorkSection() {
  return (
    <SectionContainer id="featured-work" maxWidth="xl" surface="secondary" padding="lg">
      <div className="space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <FadeUp y={24} duration={0.7}>
            <SectionHeading
              eyebrow="Featured Work"
              title="OUR WORK"
              highlight="SPEAKS FOR ITSELF."
              description="Selected healthcare client engagements alongside clearly labeled conceptual website designs and technology demonstrations."
              accentColor="blue"
            />
          </FadeUp>

          <FadeUp y={20} delay={0.14} duration={0.65} className="shrink-0">
            <SecondaryButton href={ROUTES.portfolio} size="md">
              <span>View All Projects</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </SecondaryButton>
          </FadeUp>
        </div>

        <StaggerContainer
          stagger={0.08}
          y={26}
          duration={0.65}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {FEATURED_PROJECTS.map((project) => (
            <PrefetchLink
              key={project.id}
              href={project.href}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#08091B]/80 overflow-hidden transition-colors duration-200 hover:border-white/25"
            >
              <div>
                {project.imageUrl ? (
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#10132B]">
                    <Image
                      src={project.imageUrl}
                      alt={`${project.title} showcase`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="relative aspect-[16/10] w-full border-b border-white/10 bg-[#10132B] p-6 flex flex-col justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#8B20FF]/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#397BFF]/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#19E6C3]/70" />
                    </div>
                    <div className="space-y-1.5">
                      <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A8AEC5]">
                        {project.category}
                      </div>
                      <div className="text-base font-bold text-white">
                        {project.title}
                      </div>
                    </div>
                  </div>
                )}

                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badgeStyles[project.badge]}`}
                    >
                      {project.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-[#19E6C3] transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-sm text-[#A8AEC5] leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 mt-auto">
                <div className="flex flex-wrap gap-1.5 pt-3">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[11px] text-[#A8AEC5]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="pt-3 inline-flex items-center gap-1 text-xs font-semibold text-white group-hover:text-[#19E6C3] transition-colors">
                  <span>View</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </PrefetchLink>
          ))}
        </StaggerContainer>
      </div>
    </SectionContainer>
  );
}
