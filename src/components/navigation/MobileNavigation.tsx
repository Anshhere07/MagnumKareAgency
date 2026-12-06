'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronDown } from 'lucide-react';
import { marketingMegaMenu, technologyMegaMenu } from '@/config/navigation';
import { ROUTES } from '@/config/routes';
import { GradientButton } from '@/components/ui/GradientButton';
import { PrefetchLink } from '@/components/ui/PrefetchLink';
import { cn } from '@/lib/utils';

export interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNavigation({ isOpen, onClose }: MobileNavigationProps) {
  const router = useRouter();
  const [expandedMenu, setExpandedMenu] = useState<'marketing' | 'technology' | null>(null);

  if (!isOpen) return null;

  const toggleMenu = (division: 'marketing' | 'technology') => {
    const next = expandedMenu === division ? null : division;
    setExpandedMenu(next);
    if (next === 'marketing') {
      router.prefetch(ROUTES.marketing);
    } else if (next === 'technology') {
      router.prefetch(ROUTES.technology);
    }
  };

  return (
    <div
      role="dialog"
      aria-label="Mobile navigation"
      className="lg:hidden absolute top-full left-0 right-0 mt-2 px-4 sm:px-6 z-[60]"
    >
      <nav className="rounded-2xl bg-[#0B0D24]/95 backdrop-blur-2xl border border-white/15 p-5 max-h-[80vh] overflow-y-auto flex flex-col gap-2 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)]">
        <Link
          href={ROUTES.home}
          onClick={onClose}
          className="min-h-[44px] flex items-center px-3 rounded-xl text-base font-medium text-white hover:bg-white/5 transition-colors"
        >
          Home
        </Link>

        {/* Marketing Accordion */}
        <div className="rounded-xl border border-white/10 bg-white/[0.02]">
          <button
            type="button"
            onClick={() => toggleMenu('marketing')}
            aria-expanded={expandedMenu === 'marketing'}
            className="w-full min-h-[44px] flex items-center justify-between px-3 py-2 text-base font-medium text-white cursor-pointer"
          >
            <span>Marketing</span>
            <ChevronDown
              className={cn(
                'w-4 h-4 text-[#A8AEC5] transition-transform duration-200',
                expandedMenu === 'marketing' && 'rotate-180 text-[#19E6C3]'
              )}
            />
          </button>

          {expandedMenu === 'marketing' && (
            <div className="px-3 pb-3 pt-1 flex flex-col gap-1 border-t border-white/10">
              <PrefetchLink
                href={marketingMegaMenu.overviewHref}
                onClick={onClose}
                className="min-h-[40px] flex items-center px-2 rounded-lg text-xs font-semibold uppercase tracking-wider text-[#C084FC] hover:bg-white/5"
              >
                All Marketing Services
              </PrefetchLink>
              {marketingMegaMenu.items.map((item) => (
                <PrefetchLink
                  key={item.slug}
                  href={item.href}
                  onClick={onClose}
                  className="min-h-[40px] flex items-center px-2 rounded-lg text-sm text-[#A8AEC5] hover:text-white hover:bg-white/5"
                >
                  {item.title}
                </PrefetchLink>
              ))}
            </div>
          )}
        </div>

        {/* Technology Accordion */}
        <div className="rounded-xl border border-white/10 bg-white/[0.02]">
          <button
            type="button"
            onClick={() => toggleMenu('technology')}
            aria-expanded={expandedMenu === 'technology'}
            className="w-full min-h-[44px] flex items-center justify-between px-3 py-2 text-base font-medium text-white cursor-pointer"
          >
            <span>Technology</span>
            <ChevronDown
              className={cn(
                'w-4 h-4 text-[#A8AEC5] transition-transform duration-200',
                expandedMenu === 'technology' && 'rotate-180 text-[#19E6C3]'
              )}
            />
          </button>

          {expandedMenu === 'technology' && (
            <div className="px-3 pb-3 pt-1 flex flex-col gap-1 border-t border-white/10">
              <PrefetchLink
                href={technologyMegaMenu.overviewHref}
                onClick={onClose}
                className="min-h-[40px] flex items-center px-2 rounded-lg text-xs font-semibold uppercase tracking-wider text-[#19E6C3] hover:bg-white/5"
              >
                All Technology Services
              </PrefetchLink>
              {technologyMegaMenu.items.map((item) => (
                <PrefetchLink
                  key={item.slug}
                  href={item.href}
                  onClick={onClose}
                  className="min-h-[40px] flex items-center px-2 rounded-lg text-sm text-[#A8AEC5] hover:text-white hover:bg-white/5"
                >
                  {item.title}
                </PrefetchLink>
              ))}
            </div>
          )}
        </div>

        <Link
          href={ROUTES.portfolio}
          onClick={onClose}
          className="min-h-[44px] flex items-center px-3 rounded-xl text-base font-medium text-white hover:bg-white/5 transition-colors"
        >
          Our Work
        </Link>

        <Link
          href={ROUTES.about}
          onClick={onClose}
          className="min-h-[44px] flex items-center px-3 rounded-xl text-base font-medium text-white hover:bg-white/5 transition-colors"
        >
          About Us
        </Link>

        <Link
          href={ROUTES.contact}
          onClick={onClose}
          className="min-h-[44px] flex items-center px-3 rounded-xl text-base font-medium text-white hover:bg-white/5 transition-colors"
        >
          Contact
        </Link>

        <div className="pt-3 border-t border-white/10">
          <GradientButton href={ROUTES.contact} fullWidth onClick={onClose}>
            Let&apos;s Talk
          </GradientButton>
        </div>
      </nav>
    </div>
  );
}
