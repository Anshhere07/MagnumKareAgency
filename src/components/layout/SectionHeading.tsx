import { cn } from '@/lib/utils';

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description?: string;
  as?: 'h1' | 'h2' | 'h3';
  align?: 'left' | 'center';
  accentColor?: 'cyan' | 'purple' | 'blue';
  className?: string;
}

const eyebrowColorMap = {
  cyan: 'text-[#19E6C3] border-[#19E6C3]/30 bg-[#19E6C3]/10',
  purple: 'text-[#C084FC] border-[#8B20FF]/35 bg-[#8B20FF]/15',
  blue: 'text-[#60A5FA] border-[#397BFF]/35 bg-[#397BFF]/15',
};

const headingSizeMap = {
  h1: 'text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08]',
  h2: 'text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12]',
  h3: 'text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight leading-[1.2]',
};

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  as = 'h2',
  align = 'left',
  accentColor = 'cyan',
  className,
}: SectionHeadingProps) {
  const Tag = as;
  const isCentered = align === 'center';

  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        isCentered ? 'items-center text-center mx-auto max-w-3xl' : 'items-start text-left max-w-3xl',
        className
      )}
    >
      {eyebrow && (
        <span
          className={cn(
            'inline-flex items-center rounded-full border px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em]',
            eyebrowColorMap[accentColor]
          )}
        >
          {eyebrow}
        </span>
      )}

      <Tag className={cn('text-white', headingSizeMap[as])}>
        {title}
        {highlight ? (
          <>
            {' '}
            <span className="text-brand-gradient">{highlight}</span>
          </>
        ) : null}
      </Tag>

      {description && (
        <p className="text-base sm:text-lg text-[#A8AEC5] leading-relaxed max-w-2xl">
          {description}
        </p>
      )}
    </div>
  );
}
