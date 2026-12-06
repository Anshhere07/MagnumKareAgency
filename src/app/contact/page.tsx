import type { Metadata } from 'next';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { ContactInquiryShell } from '@/components/forms/ContactInquiryShell';
import { FadeUp } from '@/components/animations/ScrollReveal';
import { ROUTES } from '@/config/routes';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact MagnumKare HealthTech Agency Pvt. Ltd. for healthcare digital marketing and healthcare technology solutions.',
  alternates: {
    canonical: ROUTES.contact,
  },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#08091B] text-white flex flex-col">
      <div className="flex-grow pt-24 sm:pt-28">
        <SectionContainer maxWidth="xl" padding="md">
          <FadeUp y={22} duration={0.68}>
            <SectionHeading
              as="h1"
              eyebrow="Contact"
              title="Let's Talk"
              highlight="Healthcare Growth"
              description="Connect with MagnumKare HealthTech Agency Pvt. Ltd. across our Shahjahanpur and Bengaluru offices."
              accentColor="cyan"
            />
          </FadeUp>

          <div className="mt-12">
            <ContactInquiryShell />
          </div>
        </SectionContainer>
      </div>
    </main>
  );
}
