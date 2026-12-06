import { ArrowRight } from 'lucide-react';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { GradientButton } from '@/components/ui/GradientButton';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { PrefetchLink } from '@/components/ui/PrefetchLink';
import { FadeUp, StaggerContainer } from '@/components/animations/ScrollReveal';
import { ROUTES } from '@/config/routes';

const TECHNOLOGY_ITEMS = [
  {
    title: 'Website Development',
    description:
      'High-speed, mobile-first, SEO-structured websites built for hospitals, clinics, and diagnostic centres.',
    href: '/technology/website-development',
    iconName: 'Globe',
  },
  {
    title: 'Custom Web Applications',
    description:
      'Interactive browser-based portals, appointment scheduling tools, and internal clinical dashboards.',
    href: '/technology/web-applications',
    iconName: 'AppWindow',
  },
  {
    title: 'Clinic EMR / EHR',
    description:
      'Electronic medical and health record systems designed for rapid OPD intake, prescriptions, and patient history.',
    href: '/technology/clinic-emr-ehr',
    iconName: 'Activity',
  },
  {
    title: 'Pharmacy Software',
    description:
      'Counter-ready pharmacy billing, inventory tracking, and stock alert software built for daily operations.',
    href: '/technology/pharmacy-software',
    iconName: 'Pill',
  },
  {
    title: 'Hospital ERP',
    description:
      'Integrated multi-department hospital resource planning unifying OPD/IPD, billing, labs, and staff workflows.',
    href: '/technology/hospital-erp',
    iconName: 'Database',
  },
  {
    title: 'Custom Healthcare Software',
    description:
      'Tailored software systems engineered around specialized diagnostic, clinical, and administrative workflows.',
    href: '/technology/custom-software',
    iconName: 'Code2',
  },
  {
    title: 'AI Chatbots',
    description:
      'Automated conversational assistants for 24/7 patient inquiry routing, appointment help, and FAQs.',
    href: '/technology/ai-chatbots',
    iconName: 'Bot',
  },
  {
    title: 'CRM & Patient Portals',
    description:
      'Centralized patient relationship management and secure self-service portals for records and follow-ups.',
    href: '/technology/crm-patient-portals',
    iconName: 'UserCheck',
  },
  {
    title: 'Healthcare Automation',
    description:
      'Automated reminders, CRM synchronization, and multi-channel operational workflows reducing manual tasks.',
    href: '/technology/automation',
    iconName: 'Workflow',
  },
] as const;

export function TechnologySection() {
  return (
    <SectionContainer id="technology" maxWidth="xl" surface="primary" padding="lg">
      <div className="space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <FadeUp y={24} duration={0.7}>
            <SectionHeading
              eyebrow="02 · Healthcare Technology"
              title="TECHNOLOGY THAT"
              highlight="TRANSFORMS HEALTHCARE."
              description="Modern web engineering, clinical software platforms, and workflow automation built to streamline care delivery and practice operations."
              accentColor="cyan"
            />
          </FadeUp>

          <FadeUp y={20} delay={0.14} duration={0.65} className="shrink-0">
            <GradientButton href={ROUTES.technology} size="md">
              <span>Explore Technology Solutions</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </GradientButton>
          </FadeUp>
        </div>

        <StaggerContainer
          stagger={0.07}
          y={24}
          duration={0.62}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {TECHNOLOGY_ITEMS.map((item) => (
            <PrefetchLink
              key={item.title}
              href={item.href}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#10132B]/75 p-6 transition-colors duration-200 hover:border-[#19E6C3]/60"
            >
              <div>
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-[#19E6C3]/35 bg-[#19E6C3]/10 text-[#19E6C3]">
                  <ServiceIcon name={item.iconName} className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#19E6C3] transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-[#A8AEC5] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-white/80 group-hover:text-[#19E6C3] transition-colors">
                <span>Explore Solution</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
            </PrefetchLink>
          ))}
        </StaggerContainer>
      </div>
    </SectionContainer>
  );
}
