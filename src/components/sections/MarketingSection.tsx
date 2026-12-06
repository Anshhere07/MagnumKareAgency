import { ArrowRight } from 'lucide-react';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { GradientButton } from '@/components/ui/GradientButton';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { PrefetchLink } from '@/components/ui/PrefetchLink';
import { FadeUp, StaggerContainer } from '@/components/animations/ScrollReveal';
import { ROUTES } from '@/config/routes';

const MARKETING_ITEMS = [
  {
    title: 'SEO',
    description:
      'Local and technical search optimization built to help hospitals, clinics, and doctors rank for high-intent patient searches.',
    href: '/marketing/seo',
    iconName: 'Search',
  },
  {
    title: 'AEO & GEO',
    description:
      'Answer Engine and Generative Engine Optimization structured for AI search citations and clinical authority.',
    href: '/marketing/aeo-geo',
    iconName: 'Sparkles',
  },
  {
    title: 'Social Media Marketing',
    description:
      'Consistent, trust-centered social content and patient community management across healthcare channels.',
    href: '/marketing/social-media-marketing',
    iconName: 'Share2',
  },
  {
    title: 'Graphic Design & Branding',
    description:
      'Cohesive clinical brand identities, campaign creatives, and patient education visual systems.',
    href: '/marketing/graphic-design',
    iconName: 'Palette',
  },
  {
    title: 'Video Production',
    description:
      'Doctor introduction films, facility walkthroughs, and educational short-form video content.',
    href: '/marketing/video-production',
    iconName: 'Video',
  },
  {
    title: 'Google & Meta Ads',
    description:
      'Targeted search, local map, and social advertising campaigns focused on specialty consultations.',
    href: '/marketing/google-ads',
    iconName: 'Target',
  },
  {
    title: 'Patient Acquisition',
    description:
      'Structured consultation funnels turning patient discovery into scheduled clinic and hospital visits.',
    href: '/marketing/patient-acquisition',
    iconName: 'Users',
  },
  {
    title: 'Content Marketing',
    description:
      'Clear, medically grounded landing pages, specialty guides, and patient education articles.',
    href: '/marketing/content-marketing',
    iconName: 'FileText',
  },
] as const;

export function MarketingSection() {
  return (
    <SectionContainer id="marketing" maxWidth="xl" surface="secondary" padding="lg">
      <div className="space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <FadeUp y={24} duration={0.7}>
            <SectionHeading
              eyebrow="01 · Healthcare Digital Marketing"
              title="DIGITAL MARKETING THAT"
              highlight="GROWS HEALTHCARE BRANDS."
              description="Full-funnel healthcare marketing engineered to connect hospitals, clinics, diagnostic centres, and specialists with patients seeking care."
              accentColor="purple"
            />
          </FadeUp>

          <FadeUp y={20} delay={0.14} duration={0.65} className="shrink-0">
            <GradientButton href={ROUTES.marketing} size="md">
              <span>Explore Marketing Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </GradientButton>
          </FadeUp>
        </div>

        <StaggerContainer
          stagger={0.07}
          y={24}
          duration={0.62}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {MARKETING_ITEMS.map((item) => (
            <PrefetchLink
              key={item.title}
              href={item.href}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#08091B]/75 p-6 transition-colors duration-200 hover:border-[#8B20FF]/60"
            >
              <div>
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-[#8B20FF]/35 bg-[#8B20FF]/15 text-[#C084FC]">
                  <ServiceIcon name={item.iconName} className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#C084FC] transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-[#A8AEC5] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-white/80 group-hover:text-[#19E6C3] transition-colors">
                <span>Learn More</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
            </PrefetchLink>
          ))}
        </StaggerContainer>
      </div>
    </SectionContainer>
  );
}
