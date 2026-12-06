import Link from 'next/link';
import { Logo } from '@/components/ui/Logo';
import { PrefetchLink } from '@/components/ui/PrefetchLink';
import { footerNavigation } from '@/config/navigation';
import { ROUTES } from '@/config/routes';
import { siteConfig } from '@/config/site';

export function Footer() {
  return (
    <footer className="relative bg-[#08091B] border-t border-white/10 pt-20 pb-12 overflow-hidden">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-16 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href={ROUTES.home}
              className="inline-flex items-center gap-3 text-2xl font-bold tracking-tight text-white"
            >
              <Logo className="w-9 h-9" />
              <span>
                Magnum<span className="text-brand-gradient">Kare</span>
              </span>
            </Link>
            <p className="text-sm text-[#A8AEC5] leading-relaxed max-w-sm">
              {siteConfig.legalName} — {siteConfig.tagline} for hospitals, clinics, doctors, diagnostic centres, and healthcare businesses.
            </p>
            <div className="space-y-3 pt-2 text-xs text-[#A8AEC5]">
              {siteConfig.offices.map((office) => (
                <div key={office.name}>
                  <div className="font-semibold text-white">{office.name}</div>
                  <div>
                    {office.addressLine1}, {office.addressLine2}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Marketing Division */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C084FC] mb-5">
              Marketing
            </h4>
            <ul className="space-y-3 text-sm text-[#A8AEC5]">
              {footerNavigation.marketing.map((item) => (
                <li key={item.href}>
                  <PrefetchLink href={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </PrefetchLink>
                </li>
              ))}
              <li>
                <PrefetchLink
                  href={ROUTES.marketing}
                  className="text-xs font-semibold text-white hover:text-[#19E6C3] transition-colors"
                >
                  All Marketing Services →
                </PrefetchLink>
              </li>
            </ul>
          </div>

          {/* Technology Division */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#19E6C3] mb-5">
              Technology
            </h4>
            <ul className="space-y-3 text-sm text-[#A8AEC5]">
              {footerNavigation.technology.map((item) => (
                <li key={item.href}>
                  <PrefetchLink href={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </PrefetchLink>
                </li>
              ))}
              <li>
                <PrefetchLink
                  href={ROUTES.technology}
                  className="text-xs font-semibold text-white hover:text-[#19E6C3] transition-colors"
                >
                  All Technology Services →
                </PrefetchLink>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-white mb-5">
              Company
            </h4>
            <ul className="space-y-3 text-sm text-[#A8AEC5]">
              {footerNavigation.company.map((item) => (
                <li key={item.href}>
                  <PrefetchLink href={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </PrefetchLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-white mb-5">
              Contact
            </h4>
            <ul className="space-y-4 text-sm text-[#A8AEC5]">
              {siteConfig.contacts.map((contact) => (
                <li key={contact.email} className="space-y-1">
                  <a
                    href={`mailto:${contact.email}`}
                    className="block text-white hover:text-[#19E6C3] transition-colors break-all"
                  >
                    {contact.email}
                  </a>
                  <a
                    href={contact.phoneHref}
                    className="block text-xs text-[#A8AEC5] hover:text-white transition-colors"
                  >
                    {contact.phoneDisplay}
                  </a>
                </li>
              ))}
              <li className="pt-1">
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white hover:border-[#397BFF] transition-colors"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A8AEC5]">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            {footerNavigation.legal.map((item) => (
              <PrefetchLink key={item.href} href={item.href} className="hover:text-white transition-colors">
                {item.label}
              </PrefetchLink>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
