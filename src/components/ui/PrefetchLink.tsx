'use client';

import Link, { type LinkProps } from 'next/link';
import { useRouter } from 'next/navigation';
import type { AnchorHTMLAttributes, ReactNode } from 'react';

export interface PrefetchLinkProps
  extends Omit<LinkProps, 'prefetch'>,
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> {
  children: ReactNode;
  href: string;
}

/**
 * Link wrapper that disables indiscriminate viewport prefetch flooding
 * while triggering instant Next.js route prefetching on hover, focus, or touch.
 */
export function PrefetchLink({
  href,
  children,
  onMouseEnter,
  onFocus,
  onTouchStart,
  ...props
}: PrefetchLinkProps) {
  const router = useRouter();

  const triggerPrefetch = () => {
    router.prefetch(href);
  };

  return (
    <Link
      href={href}
      prefetch={false}
      onMouseEnter={(e) => {
        triggerPrefetch();
        onMouseEnter?.(e);
      }}
      onFocus={(e) => {
        triggerPrefetch();
        onFocus?.(e);
      }}
      onTouchStart={(e) => {
        triggerPrefetch();
        onTouchStart?.(e);
      }}
      {...props}
    >
      {children}
    </Link>
  );
}
