import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type ContainerWidth = 'sm' | 'md' | 'lg' | 'xl' | 'full';
type SectionSurface = 'primary' | 'secondary' | 'transparent';
type SectionPadding = 'sm' | 'md' | 'lg' | 'none';

export interface SectionContainerProps {
  children: ReactNode;
  id?: string;
  maxWidth?: ContainerWidth;
  surface?: SectionSurface;
  padding?: SectionPadding;
  className?: string;
  innerClassName?: string;
}

const widthMap: Record<ContainerWidth, string> = {
  sm: 'max-w-3xl',
  md: 'max-w-5xl',
  lg: 'max-w-6xl',
  xl: 'max-w-7xl',
  full: 'max-w-none',
};

const surfaceMap: Record<SectionSurface, string> = {
  primary: 'bg-[#08091B]',
  secondary: 'bg-[#10132B]',
  transparent: 'bg-transparent',
};

const paddingMap: Record<SectionPadding, string> = {
  none: 'py-0',
  sm: 'py-12 md:py-16',
  md: 'py-16 md:py-24',
  lg: 'py-20 md:py-28 lg:py-32',
};

export function SectionContainer({
  children,
  id,
  maxWidth = 'xl',
  surface = 'transparent',
  padding = 'md',
  className,
  innerClassName,
}: SectionContainerProps) {
  return (
    <section
      id={id}
      className={cn('relative w-full overflow-hidden', surfaceMap[surface], paddingMap[padding], className)}
    >
      <div className={cn('mx-auto w-full px-4 sm:px-6 lg:px-8', widthMap[maxWidth], innerClassName)}>
        {children}
      </div>
    </section>
  );
}
