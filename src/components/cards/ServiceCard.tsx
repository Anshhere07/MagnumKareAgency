import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ServiceRegistryItem } from '@/types';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { PrefetchLink } from '@/components/ui/PrefetchLink';

export interface ServiceCardProps {
  service: ServiceRegistryItem;
  className?: string;
}

export function ServiceCard({ service, className }: ServiceCardProps) {
  const isMarketing = service.division === 'marketing';

  return (
    <PrefetchLink
      href={service.href}
      className={cn(
        'group relative flex flex-col justify-between rounded-2xl p-6 sm:p-7',
        'surface-glass transition-colors duration-200',
        'hover:border-white/25',
        isMarketing ? 'hover:shadow-[0_12px_36px_-14px_rgba(139,32,255,0.45)]' : 'hover:shadow-[0_12px_36px_-14px_rgba(25,230,195,0.35)]',
        className
      )}
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-5">
          <div
            className={cn(
              'flex h-11 w-11 items-center justify-center rounded-xl border',
              isMarketing
                ? 'border-[#8B20FF]/35 bg-[#8B20FF]/15 text-[#C084FC]'
                : 'border-[#19E6C3]/35 bg-[#19E6C3]/10 text-[#19E6C3]'
            )}
          >
            <ServiceIcon name={service.iconName} className="w-5 h-5" />
          </div>

          <span
            className={cn(
              'text-[11px] font-semibold uppercase tracking-[0.16em]',
              isMarketing ? 'text-[#C084FC]' : 'text-[#19E6C3]'
            )}
          >
            {isMarketing ? 'Marketing' : 'Technology'}
          </span>
        </div>

        <h3 className="text-lg sm:text-xl font-bold text-white mb-2.5 group-hover:text-brand-gradient transition-colors">
          {service.title}
        </h3>
        <p className="text-sm text-[#A8AEC5] leading-relaxed">
          {service.shortDescription}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-white/80 group-hover:text-[#19E6C3] transition-colors">
        <span>Explore Capability</span>
        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
      </div>
    </PrefetchLink>
  );
}
