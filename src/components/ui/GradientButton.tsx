import Link from 'next/link';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  children: ReactNode;
  size?: ButtonSize;
  className?: string;
  fullWidth?: boolean;
}

type LinkButtonProps = BaseProps & {
  href: string;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'className' | 'children'>;

type NativeButtonProps = BaseProps & {
  href?: undefined;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>;

export type GradientButtonProps = LinkButtonProps | NativeButtonProps;

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] px-4 py-2 text-xs',
  md: 'min-h-[46px] px-6 py-2.5 text-sm',
  lg: 'min-h-[54px] px-8 py-3.5 text-base',
};

export function GradientButton({
  children,
  size = 'md',
  className,
  fullWidth = false,
  ...props
}: GradientButtonProps) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-full font-semibold text-white',
    'bg-brand-gradient transition-all duration-200 hover:brightness-110 active:scale-[0.98]',
    'shadow-[var(--btn-shadow-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#19E6C3]',
    'cursor-pointer select-none whitespace-nowrap',
    sizeClasses[size],
    fullWidth && 'w-full',
    className
  );

  if ('href' in props && props.href !== undefined) {
    const { href, ...anchorProps } = props;
    return (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  const buttonProps = props as Omit<NativeButtonProps, keyof BaseProps>;
  return (
    <button type={buttonProps.type ?? 'button'} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
