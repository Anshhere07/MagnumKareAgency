import { clientsData } from '@/data/clients';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { ArrowLeft, Globe, ExternalLink, CheckCircle2 } from 'lucide-react';
import { ImageReveal, SectionReveal } from '@/components/animations/ScrollReveal';
import Link from 'next/link';
import { Metadata } from 'next';

// Generate static params for all known clients at build time
export function generateStaticParams() {
  return clientsData.map((client) => ({
    slug: client.slug,
  }));
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const params = await props.params;
  const client = clientsData.find((c) => c.slug === params.slug);

  if (!client) {
    return { title: 'Client Project Not Found' };
  }

  const title = `${client.name} Case Study | Healthcare Digital Transformation`;
  const description = `${client.description} Check out how MagnumKare delivered elite digital services for ${client.name} including ${client.services.join(', ')}.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/clients/${client.slug}`,
    },
    openGraph: {
      title: `${title} | MagnumKare`,
      description,
      url: `https://www.magnumkare.in/clients/${client.slug}`,
      type: 'website',
      images: [
        {
          url: '/images/clients/client-image.png',
          width: 1200,
          height: 630,
          alt: `${client.name} Case Study`
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/images/clients/client-image.png']
    }
  };
}

export default async function ClientPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const client = clientsData.find((c) => c.slug === params.slug);

  if (!client) {
    notFound();
  }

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
        "name": "Projects",
        "item": "https://www.magnumkare.in/#case-studies"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": client.name,
        "item": `https://www.magnumkare.in/clients/${client.slug}`
      }
    ]
  };

  const caseStudySchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "headline": `${client.name} Digital Transformation Case Study`,
    "description": client.description,
    "image": "https://www.magnumkare.in/images/clients/client-image.png",
    "author": {
      "@type": "Organization",
      "name": "MagnumKare",
      "url": "https://www.magnumkare.in"
    },
    "publisher": {
      "@type": "Organization",
      "name": "MagnumKare",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.magnumkare.in/images/hero/hero-image.png"
      }
    },
    "about": {
      "@type": "Thing",
      "name": client.category
    },
    "mentions": client.services.map(service => ({
      "@type": "Thing",
      "name": service
    })),
    "result": client.metrics.map(metric => ({
      "@type": "PropertyValue",
      "name": metric.label,
      "value": metric.value
    }))
  };

  return (
    <main className="min-h-screen bg-[#050505] relative overflow-hidden flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudySchema) }}
      />
      
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-accent-blue/10 rounded-full mix-blend-screen filter blur-[150px]" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-accent-violet/10 rounded-full mix-blend-screen filter blur-[120px]" />
      </div>

      <div className="flex-grow pt-28 md:pt-40 pb-12 md:pb-20 relative z-10">
        <div className="container mx-auto px-6">
          
          <Link href="/#case-studies" className="inline-flex items-center text-white/60 hover:text-white mb-12 transition-colors group">
            <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Projects
          </Link>

          <div className="max-w-4xl">
            <SectionReveal y={20} duration={0.68} stagger={0.1}>
              {client.isComingSoon && (
                <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white border border-white/20 text-sm font-medium mb-6">
                  Project Coming Soon
                </div>
              )}
              
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 leading-tight">
                {client.name}
              </h1>

              <div className="flex flex-wrap gap-3 mb-12">
                {client.services.map((service, i) => (
                  <span key={i} className="inline-flex items-center px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white/80 font-medium">
                    <CheckCircle2 className="w-4 h-4 mr-2 text-accent-cyan" />
                    {service}
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mb-20">
                {client.websiteUrl && (
                  <a 
                    href={client.websiteUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-white text-black font-bold hover:scale-105 transition-transform"
                  >
                    <Globe className="w-5 h-5 mr-2" />
                    Visit Website
                  </a>
                )}
                
                {client.instagramUrl && (
                  <a 
                    href={client.instagramUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-8 py-4 rounded-full border border-white/20 text-white font-bold hover:bg-white/5 transition-colors"
                  >
                    <ExternalLink className="w-5 h-5 mr-2" />
                    View Instagram
                  </a>
                )}
              </div>
            </SectionReveal>

            <ImageReveal delay={0.12} duration={0.8} className="w-full aspect-[4/3] md:aspect-video rounded-3xl glass-panel border border-white/10 overflow-hidden relative group p-2">
              <div className="relative w-full h-full rounded-2xl overflow-hidden">
                <Image
                  src={client.imageUrl || '/images/clients/client-image.png'}
                  alt={`${client.name} Project Showcase`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent z-10" />
                <div className="absolute inset-0 bg-accent-cyan/10 mix-blend-overlay z-10" />
              </div>
            </ImageReveal>
          </div>
          
        </div>
      </div>
    </main>
  );
}
