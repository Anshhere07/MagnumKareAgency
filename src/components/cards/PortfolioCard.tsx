import { ArrowRight, ExternalLink, Globe } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { PortfolioProject } from '@/types';
import { PrefetchLink } from '@/components/ui/PrefetchLink';
import { getPortfolioProjectRoute } from '@/config/routes';

export interface PortfolioCardProps {
  project: PortfolioProject;
  className?: string;
}

export function PortfolioCard({ project, className }: PortfolioCardProps) {
  return (
    <article
      className={cn(
        'group relative flex flex-col justify-between rounded-2xl p-6 sm:p-8 surface-glass',
        'transition-colors duration-200 hover:border-white/25',
        className
      )}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#19E6C3]">
            {project.category}
          </span>
          {project.isComingSoon && (
            <span className="rounded-full border border-[#8B20FF]/40 bg-[#8B20FF]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#C084FC]">
              In Progress
            </span>
          )}
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-brand-gradient transition-colors">
          {project.name}
        </h3>

        <p className="text-sm text-[#A8AEC5] leading-relaxed mb-6">
          {project.description}
        </p>

        {project.metrics.length > 0 && (
          <div className="grid grid-cols-3 gap-3 py-4 mb-5 border-y border-white/10">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <div className="text-base sm:text-lg font-bold text-white">{metric.value}</div>
                <div className="text-[11px] uppercase tracking-wider text-[#A8AEC5]">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          {project.services.map((service) => (
            <span
              key={service}
              className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-[#A8AEC5]"
            >
              {service}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {project.websiteUrl && (
            <a
              href={project.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#A8AEC5] hover:text-white hover:border-white/25 transition-colors"
              aria-label={`Visit ${project.name} website`}
            >
              <Globe className="w-4 h-4" />
            </a>
          )}
          {project.instagramUrl && (
            <a
              href={project.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#A8AEC5] hover:text-white hover:border-white/25 transition-colors"
              aria-label={`View ${project.name} Instagram`}
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>

        <PrefetchLink
          href={getPortfolioProjectRoute(project.slug)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#19E6C3] transition-colors"
        >
          <span>View Project</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </PrefetchLink>
      </div>
    </article>
  );
}
