import { ArrowRight } from 'lucide-react';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { GradientButton } from '@/components/ui/GradientButton';
import { SecondaryButton } from '@/components/ui/SecondaryButton';
import { SectionReveal } from '@/components/animations/ScrollReveal';
import { ROUTES } from '@/config/routes';

export interface CtaProps {
  eyebrow?: string;
  title?: string;
  highlight?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function Cta({
  eyebrow = 'Start Your Project',
  title = "LET'S BUILD",
  highlight = 'SOMETHING GREAT.',
  description = "Have a project in mind? Let's discuss how MagnumKare can help your healthcare business.",
  primaryLabel = "Let's Talk",
  primaryHref = ROUTES.contact,
  secondaryLabel = 'Contact Us',
  secondaryHref = ROUTES.contact,
}: CtaProps) {
  return (
    <SectionContainer id="contact-cta" maxWidth="lg" surface="primary" padding="lg">
      <div className="relative rounded-3xl border border-white/10 bg-[#10132B] p-8 sm:p-12 lg:p-16 overflow-hidden text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-75"
          style={{
            background:
              'radial-gradient(circle at 50% 0%, rgba(139, 32, 255, 0.16) 0%, rgba(57, 123, 255, 0.1) 45%, transparent 75%)',
          }}
        />

        <SectionReveal stagger={0.1} y={22} duration={0.7} className="relative z-10 mx-auto max-w-2xl space-y-6">
          <span className="inline-flex items-center rounded-full border border-[#19E6C3]/30 bg-[#19E6C3]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#19E6C3]">
            {eyebrow}
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase text-white">
            {title}{' '}
            {highlight ? <span className="text-brand-gradient">{highlight}</span> : null}
          </h2>

          <p className="text-sm sm:text-base text-[#A8AEC5] leading-relaxed">
            {description}
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <GradientButton href={primaryHref} size="lg" className="w-full sm:w-auto">
              <span>{primaryLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </GradientButton>
            <SecondaryButton href={secondaryHref} size="lg" className="w-full sm:w-auto">
              {secondaryLabel}
            </SecondaryButton>
          </div>
        </SectionReveal>
      </div>
    </SectionContainer>
  );
}
