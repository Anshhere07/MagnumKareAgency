import { servicesData } from '@/data/services';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Faq } from '@/components/sections/Faq';
import {
  ImageReveal,
  SlideFromLeft,
} from '@/components/animations/ScrollReveal';
import { ArrowLeft, CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Metadata } from 'next';

export function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const params = await props.params;
  const service = servicesData.find((s) => s.slug === params.slug);

  if (!service) {
    return { title: 'Service Not Found' };
  }

  return {
    title: `${service.title} Services India`,
    description: service.desc,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title: `${service.title} Services India | MagnumKare`,
      description: service.desc,
      url: `https://www.magnumkare.in/services/${service.slug}`,
      images: [
        {
          url: '/images/services/service-image.png',
          width: 1200,
          height: 630,
          alt: `${service.title} Services`
        }
      ]
    }
  };
}

export default async function ServicePage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const service = servicesData.find((s) => s.slug === params.slug);

  if (!service) {
    notFound();
  }

  const Icon = service.icon;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.magnumkare.in"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Services",
        "item": "https://www.magnumkare.in/#services"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": service.title,
        "item": `https://www.magnumkare.in/services/${service.slug}`
      }
    ]
  };

  const faqSchema = service.faqs && service.faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": service.faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  } : null;

  return (
    <main className="min-h-screen bg-[#050505] relative overflow-hidden flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-accent-cyan/10 rounded-full mix-blend-screen filter blur-[150px]" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-accent-blue/10 rounded-full mix-blend-screen filter blur-[120px]" />
      </div>

      <div className="flex-grow pt-28 md:pt-40 pb-12 md:pb-20 relative z-10">
        <div className="container mx-auto px-6">
          
          <Link href="/#services" className="inline-flex items-center text-white/60 hover:text-white mb-12 transition-colors group">
            <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Services
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            
            {/* Left Content Column (50:50 Split Left) */}
            <SlideFromLeft distance={34} duration={0.76}>
              <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-accent-cyan/20 to-transparent opacity-50" />
                <Icon className="w-10 h-10 text-white relative z-10" />
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mb-6 leading-tight">
                {service.title}
              </h1>
              
              <p className="text-lg md:text-xl text-white/60 leading-relaxed mb-10">
                {service.longDesc}
              </p>
              
              <div className="mb-12">
                <h3 className="text-2xl font-bold text-white mb-6">Key Capabilities</h3>
                <div className="space-y-4">
                  {service.features.map((feature, i) => (
                    <div key={i} className="flex items-start">
                      <CheckCircle2 className="w-6 h-6 mr-4 text-accent-cyan flex-shrink-0" />
                      <span className="text-lg text-white/80">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <Link 
                href="#contact"
                className="inline-flex items-center justify-center px-10 py-5 rounded-full bg-white text-black font-bold text-lg hover:scale-105 transition-transform"
              >
                Discuss Your Project
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </SlideFromLeft>
            
            {/* Right Visual Column (50:50 Split Right) */}
            <ImageReveal direction="right" delay={0.12} duration={0.8} className="hidden lg:flex items-center justify-center">
              <div className="w-full aspect-[4/5] rounded-[2rem] glass-panel border border-white/10 overflow-hidden relative group p-2">
                <div className="relative w-full h-full rounded-2xl overflow-hidden">
                  <Image
                    src="/images/services/service-image.png"
                    alt={service.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent z-10" />
                  <div className="absolute inset-0 bg-accent-cyan/10 mix-blend-overlay z-10" />
                </div>
              </div>
            </ImageReveal>
            
          </div>
        </div>
      </div>
      
      {service.faqs && service.faqs.length > 0 && (
        <Faq 
          faqs={service.faqs} 
          title={`FAQs about ${service.title}`} 
        />
      )}
    </main>
  );
}
