import { Mail, MapPin, Phone } from 'lucide-react';
import { SlideFromLeft, SlideFromRight } from '@/components/animations/ScrollReveal';
import { siteConfig } from '@/config/site';

export function ContactInquiryShell() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Unequal Split 5:7 — Smaller Verified Contact Channels */}
      <SlideFromLeft distance={24} duration={0.64} className="lg:col-span-5 space-y-6">
        <div className="surface-glass rounded-2xl p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="text-xl font-bold text-white mb-2">Direct Contact Channels</h2>
            <p className="text-sm text-[#A8AEC5]">
              Reach our Healthcare Digital Marketing and Healthcare Technology teams directly.
            </p>
          </div>

          <div className="space-y-4">
            {siteConfig.contacts.map((contact) => (
              <div
                key={contact.email}
                className="rounded-xl border border-white/10 bg-[#08091B]/60 p-4 space-y-2"
              >
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-2.5 text-sm font-semibold text-white hover:text-[#19E6C3] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#19E6C3]" aria-hidden="true" />
                  <span>{contact.email}</span>
                </a>
                <a
                  href={contact.phoneHref}
                  className="flex items-center gap-2.5 text-xs text-[#A8AEC5] hover:text-white transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#397BFF]" aria-hidden="true" />
                  <span>{contact.phoneDisplay}</span>
                </a>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-white/10 space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-white/70">
              Office Locations
            </div>
            {siteConfig.offices.map((office) => (
              <div key={office.name} className="flex items-start gap-2.5 text-xs text-[#A8AEC5]">
                <MapPin className="w-4 h-4 text-[#8B20FF] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="font-semibold text-white">{office.name}</div>
                  <div>
                    {office.addressLine1}, {office.addressLine2}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SlideFromLeft>

      {/* Unequal Split 5:7 — Larger Form Architecture Panel */}
      <SlideFromRight distance={38} duration={0.8} delay={0.12} className="lg:col-span-7 surface-glass rounded-2xl p-6 sm:p-8 space-y-5">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#19E6C3]">
            Contact Form Architecture
          </span>
          <h2 className="text-2xl font-bold text-white mt-2">
            Healthcare Consultation Intake
          </h2>
          <p className="text-sm text-[#A8AEC5] mt-2 leading-relaxed">
            Interactive inquiry submission and API integration will be wired in the implementation phase. Use the verified email and phone channels alongside this panel in the meantime.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs text-[#A8AEC5]">
          <div className="rounded-xl border border-white/10 bg-[#08091B]/50 p-4">
            <div className="font-semibold text-white mb-1">Division Scope</div>
            <div>Healthcare Digital Marketing &amp; Healthcare Technology</div>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#08091B]/50 p-4">
            <div className="font-semibold text-white mb-1">Target Organizations</div>
            <div>Hospitals, Clinics, Doctors, Diagnostic Centres</div>
          </div>
        </div>
      </SlideFromRight>
    </div>
  );
}
