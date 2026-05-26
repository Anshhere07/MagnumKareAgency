import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ContactForm } from '@/components/sections/ContactForm';
import { ClientsPortfolio } from '@/components/sections/ClientsPortfolio';
import { Sparkles } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Healthcare & Institutional Clients | MagnumKare',
  description: 'Explore our digital transformations, clinic ERP case studies, and medical growth marketing portfolios mapping elite patient-acquisition loops.',
  alternates: {
    canonical: '/clients',
  },
};

export default function ClientsPage() {
  return (
    <main className="min-h-screen bg-background relative selection:bg-accent-violet/30 overflow-hidden">
      <Navbar />

      {/* Background depth glows */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-accent-violet/5 rounded-full mix-blend-screen filter blur-[150px]" />
        <div className="absolute bottom-1/3 right-0 w-[500px] h-[500px] bg-accent-blue/5 rounded-full mix-blend-screen filter blur-[130px]" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 pt-40 pb-20 container mx-auto px-6 max-w-6xl">
        
        {/* Header Block */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-5 py-2 mb-8 backdrop-blur-md">
            <span className="flex h-2 w-2 rounded-full bg-accent-violet animate-pulse" />
            <span className="text-xs font-bold text-accent-violet uppercase tracking-[0.2em] font-sans">Institutional Case Studies</span>
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-nevera font-bold leading-tight mb-8 text-white max-w-4xl mx-auto">
            Elite Digital <br />
            <span className="text-gradient">Client Case Studies</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-white/50 text-base md:text-lg font-sans font-medium">
            Explore how we partner with leading hospitals, multi-specialty clinics, and early educational institutions to build customized software architectures and drive organic growth.
          </p>
        </div>

        {/* Interactive Filter Showcase Section */}
        <ClientsPortfolio />

      </div>

      <ContactForm />
      <Footer />
    </main>
  );
}
