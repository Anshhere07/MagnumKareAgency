'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import type { MegaMenuConfig } from '@/types';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { PrefetchLink } from '@/components/ui/PrefetchLink';
import { cn } from '@/lib/utils';

export interface DesktopMegaMenuProps {
  config: MegaMenuConfig;
  isOpen: boolean;
  onClose: () => void;
}

export function DesktopMegaMenu({ config, isOpen, onClose }: DesktopMegaMenuProps) {
  const router = useRouter();

  // Warm the division route and service routes asynchronously once the user opens the menu
  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => {
      router.prefetch(config.overviewHref);
      config.items.forEach((item) => {
        router.prefetch(item.href);
      });
    }, 0);
    return () => window.clearTimeout(timer);
  }, [isOpen, config, router]);

  if (!isOpen) return null;

  const isMarketing = config.division === 'marketing';

  return (
    <div
      role="region"
      aria-label={`${config.label} services menu`}
      className="absolute left-0 right-0 top-full pt-3 z-[55]"
    >
      <div className="mx-auto max-w-6xl rounded-2xl bg-[#0B0D24]/95 backdrop-blur-2xl border border-white/15 p-6 lg:p-8 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)]">
        <div className="grid grid-cols-12 gap-6">
          {/* Division Overview Column */}
          <div className="col-span-4 flex flex-col justify-between rounded-xl border border-white/10 bg-[#10132B]/90 p-5">
            <div>
              <span
                className={cn(
                  'inline-block text-[11px] font-semibold uppercase tracking-[0.18em] mb-2',
                  isMarketing ? 'text-[#C084FC]' : 'text-[#19E6C3]'
                )}
              >
                {isMarketing ? 'Division 01' : 'Division 02'}
              </span>
              <h3 className="text-lg font-bold text-white mb-2">{config.overviewTitle}</h3>
              <p className="text-xs text-[#A8AEC5] leading-relaxed">
                {config.overviewDescription}
              </p>
            </div>

            <PrefetchLink
              href={config.overviewHref}
              onClick={onClose}
              className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-white hover:text-[#19E6C3] transition-colors"
            >
              <span>View {config.label} Division</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </PrefetchLink>
          </div>

          {/* Services Grid */}
          <div className="col-span-8 grid grid-cols-3 gap-2.5">
            {config.items.map((item) => (
              <PrefetchLink
                key={item.slug}
                href={item.href}
                onClick={onClose}
                className="group flex items-start gap-3 rounded-xl border border-transparent p-3 transition-colors hover:border-white/10 hover:bg-white/[0.04]"
              >
                <div
                  className={cn(
                    'mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border',
                    isMarketing
                      ? 'border-[#8B20FF]/30 bg-[#8B20FF]/10 text-[#C084FC]'
                      : 'border-[#19E6C3]/30 bg-[#19E6C3]/10 text-[#19E6C3]'
                  )}
                >
                  <ServiceIcon name={item.iconName} className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-white group-hover:text-[#19E6C3] transition-colors truncate">
                    {item.title}
                  </div>
                  <p className="mt-0.5 text-[11px] text-[#A8AEC5] line-clamp-2 leading-snug">
                    {item.description}
                  </p>
                </div>
              </PrefetchLink>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
