import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { GradientButton } from '@/components/ui/GradientButton';
import { SecondaryButton } from '@/components/ui/SecondaryButton';
import { VantaNetBackground } from '@/components/sections/VantaNetBackground';
import { ROUTES } from '@/config/routes';

export function Hero() {
  return (
    <section
      aria-label="Hero"
      className="relative min-h-[88vh] sm:min-h-screen w-full bg-[#08091B] text-white overflow-hidden flex flex-col justify-center pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* Continuous Animated Vanta.NET Background (only continuous animation on homepage) */}
      <VantaNetBackground />

      {/* Static Ambient Radial Lighting & Readability Vignette */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1]">
        <div
          className="absolute -top-24 -left-24 w-[440px] h-[440px] sm:w-[620px] sm:h-[620px] rounded-full blur-[130px] opacity-35"
          style={{
            background:
              'radial-gradient(circle, rgba(139,32,255,0.48) 0%, rgba(57,123,255,0.18) 55%, transparent 78%)',
          }}
        />
        <div
          className="absolute -bottom-24 -right-24 w-[440px] h-[440px] sm:w-[640px] sm:h-[640px] rounded-full blur-[130px] opacity-35"
          style={{
            background:
              'radial-gradient(circle, rgba(25,230,195,0.4) 0%, rgba(57,123,255,0.22) 55%, transparent 78%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 55% at 50% 50%, rgba(8, 9, 27, 0.72) 0%, rgba(8, 9, 27, 0.35) 60%, transparent 100%)',
          }}
        />
      </div>

      {/* Centered Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <div className="mb-6 sm:mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#10132B]/75 backdrop-blur-md px-4 py-1.5 sm:px-5 sm:py-2">
          <span className="h-2 w-2 rounded-full bg-[#19E6C3]" />
          <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#A8AEC5]">
            HEALTHTECH &amp; DIGITAL AGENCY
          </span>
        </div>

        <h1 className="max-w-4xl text-4xl leading-[1.06] sm:text-6xl lg:text-[4.75rem] font-extrabold tracking-tight uppercase text-white">
          WE BUILD <span className="text-brand-gradient">DIGITAL EXPERIENCES</span>
          <br className="hidden sm:inline" /> THAT GROW BRANDS.
        </h1>

        <p className="mt-6 sm:mt-8 max-w-2xl text-base sm:text-lg md:text-xl text-[#A8AEC5] leading-relaxed">
          We help hospitals, clinics and healthcare businesses grow through digital marketing, creative design and intelligent technology.
        </p>

        <div className="mt-8 sm:mt-10 flex w-full sm:w-auto flex-col sm:flex-row items-center justify-center gap-4">
          <GradientButton href="#marketing" size="lg" className="w-full sm:w-auto">
            <span>Explore Our Services</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </GradientButton>

          <SecondaryButton href={ROUTES.contact} size="lg" className="w-full sm:w-auto">
            Let&apos;s Talk
          </SecondaryButton>
        </div>

        {/* Equal Division Quick Links */}
        <div className="mt-12 grid w-full max-w-3xl grid-cols-1 sm:grid-cols-2 gap-3 text-left">
          <Link
            href={ROUTES.marketing}
            prefetch={true}
            className="group flex items-center justify-between rounded-xl border border-white/10 bg-[#10132B]/75 px-5 py-3.5 transition-colors hover:border-[#8B20FF]/60"
          >
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C084FC]">
                01 · Marketing Division
              </div>
              <div className="text-sm font-medium text-white">
                Healthcare Digital Marketing
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[#A8AEC5] group-hover:text-white transition-colors" aria-hidden="true" />
          </Link>

          <Link
            href={ROUTES.technology}
            prefetch={true}
            className="group flex items-center justify-between rounded-xl border border-white/10 bg-[#10132B]/75 px-5 py-3.5 transition-colors hover:border-[#19E6C3]/60"
          >
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#19E6C3]">
                02 · Technology Division
              </div>
              <div className="text-sm font-medium text-white">
                Healthcare Technology &amp; Software
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[#A8AEC5] group-hover:text-white transition-colors" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
