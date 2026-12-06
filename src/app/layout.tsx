import type { Metadata, Viewport } from 'next';
import { Inter, Outfit } from 'next/font/google';
import localFont from 'next/font/local';
import '../styles/tokens.css';
import './globals.css';
import { LenisProvider } from '@/components/providers/LenisProvider';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PageTransition } from '@/components/layout/PageTransition';
import { siteConfig } from '@/config/site';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit', display: 'swap' });
const nevera = localFont({
  src: '../../public/fonts/Nevera-Regular.otf',
  variable: '--font-nevera',
  display: 'swap',
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.legalName} | Healthcare Marketing & Technology`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    'MagnumKare HealthTech Agency Pvt. Ltd. delivers Healthcare Digital Marketing and Healthcare Technology & Software Development for hospitals, clinics, doctors, and diagnostic centres.',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteConfig.url,
    siteName: siteConfig.legalName,
    title: `${siteConfig.legalName} | Healthcare Marketing & Technology`,
    description:
      'Healthcare Digital Marketing and Healthcare Technology & Software Development for hospitals, clinics, doctors, and diagnostic centres.',
    images: [
      {
        url: '/images/og-home.jpg',
        width: 1200,
        height: 630,
        alt: siteConfig.legalName,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.legalName} | Healthcare Marketing & Technology`,
    description:
      'Healthcare Digital Marketing and Healthcare Technology & Software Development for hospitals, clinics, doctors, and diagnostic centres.',
    images: ['/images/og-home.jpg'],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: siteConfig.legalName,
  image: `${siteConfig.url}/images/hero/hero-image.png`,
  url: siteConfig.url,
  telephone: '+918707665217',
  email: 'vivek@magnumkare.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Sector 1, Avas Vikas',
    addressLocality: 'Shahjahanpur',
    addressRegion: 'UP',
    postalCode: '242001',
    addressCountry: 'IN',
  },
  openingHours: 'Mo-Fr 09:00-18:00',
  sameAs: [siteConfig.social.linkedin],
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: siteConfig.legalName,
  url: siteConfig.url,
  logo: `${siteConfig.url}/images/hero/hero-image.png`,
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    telephone: '+918707665217',
    email: 'vivek@magnumkare.com',
    areaServed: 'IN',
    availableLanguage: ['English', 'Hindi'],
  },
  sameAs: [siteConfig.social.linkedin],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${inter.variable} ${outfit.variable} ${nevera.variable} font-sans antialiased bg-background text-foreground`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <div className="noise-overlay" />
          <Navbar />
          <LenisProvider>
            <PageTransition>{children}</PageTransition>
          </LenisProvider>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
