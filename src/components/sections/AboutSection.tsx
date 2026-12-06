import Image from 'next/image';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { SecondaryButton } from '@/components/ui/SecondaryButton';
import { SlideFromLeft, ImageReveal } from '@/components/animations/ScrollReveal';
import { ROUTES } from '@/config/routes';
import { siteConfig } from '@/config/site';

export function AboutSection() {
  return (
    <SectionContainer id="about" maxWidth="xl" surface="primary" padding="lg">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left: Company Intro & Healthcare Specialization (50:50 Split Left) */}
        <SlideFromLeft distance={36} duration={0.76} className="lg:col-span-6 space-y-6">
          <SectionHeading
            eyebrow="About MagnumKare"
            title="Built Exclusively for"
            highlight="Healthcare Growth."
            description={`${siteConfig.legalName} partners with hospitals, clinics, individual doctors, diagnostic centres, and healthcare businesses to unify digital marketing with scalable clinical software.`}
            accentColor="blue"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="rounded-2xl border border-white/10 bg-[#10132B]/70 p-5 space-y-2">
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C084FC]">
                Marketing Division
              </div>
              <p className="text-sm text-[#A8AEC5] leading-relaxed">
                Healthcare SEO, AEO/GEO, paid acquisition, creative branding, and patient growth systems.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#10132B]/70 p-5 space-y-2">
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#19E6C3]">
                Technology Division
              </div>
              <p className="text-sm text-[#A8AEC5] leading-relaxed">
                Web platforms, Clinic EMR/EHR, Pharmacy software, Hospital ERP, AI chatbots, and automation.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#A8AEC5] pt-1">
            {siteConfig.targetCustomers.map((audience) => (
              <span key={audience} className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#19E6C3]" aria-hidden="true" />
                <span>{audience}</span>
              </span>
            ))}
          </div>

          <div className="pt-2">
            <SecondaryButton href={ROUTES.about} size="md">
              <span>About MagnumKare</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </SecondaryButton>
          </div>
        </SlideFromLeft>

        {/* Right: Clean Static Visual (50:50 Split Right) */}
        <ImageReveal direction="right" delay={0.12} duration={0.82} className="lg:col-span-6">
          <div className="relative rounded-3xl border border-white/10 bg-[#10132B] p-2.5 shadow-2xl">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
              <Image
                src="/images/services/service-image.png"
                alt="MagnumKare Healthcare Technology and Digital Infrastructure"
                fill
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#08091B]/80 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#08091B]/85 px-4 py-3">
                <span className="text-xs font-semibold text-white">
                  {siteConfig.legalName}
                </span>
                <span className="text-[11px] uppercase tracking-[0.14em] text-[#19E6C3]">
                  Shahjahanpur · Bengaluru
                </span>
              </div>
            </div>
          </div>
        </ImageReveal>
      </div>
    </SectionContainer>
  );
}
