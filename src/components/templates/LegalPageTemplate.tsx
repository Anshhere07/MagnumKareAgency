import { SectionContainer } from '@/components/layout/SectionContainer';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { FadeUp, StaggerContainer } from '@/components/animations/ScrollReveal';
import { siteConfig } from '@/config/site';

export interface LegalSectionItem {
  heading: string;
  body: string;
}

export interface LegalPageTemplateProps {
  title: string;
  description: string;
  sections: LegalSectionItem[];
}

export function LegalPageTemplate({
  title,
  description,
  sections,
}: LegalPageTemplateProps) {
  return (
    <main className="min-h-screen bg-[#08091B] text-white flex flex-col">
      <div className="flex-grow pt-24 sm:pt-28">
        <SectionContainer maxWidth="md" padding="md">
          <FadeUp y={20} duration={0.65}>
            <SectionHeading
              as="h1"
              eyebrow="Legal & Governance"
              title={title}
              description={description}
              accentColor="blue"
            />
          </FadeUp>

          <StaggerContainer stagger={0.08} y={18} duration={0.6} className="mt-12 space-y-6">
            {sections.map((section) => (
              <section
                key={section.heading}
                className="surface-glass rounded-2xl p-6 sm:p-8 space-y-3"
              >
                <h2 className="text-lg sm:text-xl font-bold text-white">
                  {section.heading}
                </h2>
                <p className="text-sm sm:text-base text-[#A8AEC5] leading-relaxed">
                  {section.body}
                </p>
              </section>
            ))}

            <div className="rounded-2xl border border-white/10 bg-[#10132B] p-6 text-xs text-[#A8AEC5]">
              Entity: <strong className="text-white">{siteConfig.legalName}</strong> — Questions can be directed to{' '}
              <a
                href={`mailto:${siteConfig.contacts[0].email}`}
                className="text-[#19E6C3] hover:underline"
              >
                {siteConfig.contacts[0].email}
              </a>
              .
            </div>
          </StaggerContainer>
        </SectionContainer>
      </div>
    </main>
  );
}
