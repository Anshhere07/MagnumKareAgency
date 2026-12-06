import type { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { TrustedBy } from '@/components/sections/TrustedBy';
import { AboutSection } from '@/components/sections/AboutSection';
import { MarketingSection } from '@/components/sections/MarketingSection';
import { TechnologySection } from '@/components/sections/TechnologySection';
import { FeaturedWorkSection } from '@/components/sections/FeaturedWorkSection';
import { Cta } from '@/components/sections/Cta';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: `${siteConfig.legalName} | Healthcare Digital Marketing & Technology`,
  description:
    'We help hospitals, clinics and healthcare businesses grow through digital marketing, creative design and intelligent technology.',
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#08091B] text-white relative overflow-x-hidden">
      {/* Section 01: Hero (Vanta.NET background only) */}
      <Hero />

      {/* Section 02: Trusted By */}
      <TrustedBy />

      {/* Section 03: About MagnumKare */}
      <AboutSection />

      {/* Section 04: Digital Marketing */}
      <MarketingSection />

      {/* Section 05: Healthcare Technology */}
      <TechnologySection />

      {/* Section 06: Featured Work */}
      <FeaturedWorkSection />

      {/* Section 07: Contact CTA */}
      <Cta />
    </main>
  );
}
