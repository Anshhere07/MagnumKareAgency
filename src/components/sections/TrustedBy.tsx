import { Building2 } from 'lucide-react';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { PrefetchLink } from '@/components/ui/PrefetchLink';
import { FadeUp, StaggerContainer } from '@/components/animations/ScrollReveal';
import { clientsData } from '@/data/clients';

export function TrustedBy() {
  const healthcareClients = clientsData.filter(
    (c) =>
      !c.category.toLowerCase().includes('education') &&
      !c.category.toLowerCase().includes('preschool')
  );

  return (
    <SectionContainer
      id="trusted-by"
      maxWidth="xl"
      surface="secondary"
      padding="sm"
      className="border-y border-white/10"
    >
      <div className="flex flex-col gap-8">
        <FadeUp y={16} duration={0.6} className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A8AEC5]">
            Trusted by Hospitals, Clinics &amp; Healthcare Providers
          </p>
        </FadeUp>

        <StaggerContainer
          stagger={0.06}
          y={18}
          duration={0.55}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {healthcareClients.map((client) => (
            <PrefetchLink
              key={client.id}
              href={`/portfolio/${client.slug}`}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#08091B]/65 px-4 py-3.5 transition-colors hover:border-white/25"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#10132B] text-[#19E6C3]">
                <Building2 className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-semibold text-white leading-snug">
                  {client.name}
                </div>
                <div className="text-[11px] text-[#A8AEC5] truncate">
                  {client.category}
                </div>
              </div>
            </PrefetchLink>
          ))}
        </StaggerContainer>
      </div>
    </SectionContainer>
  );
}
