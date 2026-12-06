'use client';

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { useLenis } from 'lenis/react';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * Resets scroll position before child ScrollReveal layout effects measure bounding rects,
 * while preserving browser Back/Forward scroll restoration and hash anchors.
 */
function ScrollResetBeforePaint({ pathname }: { pathname: string }) {
  const prevPathRef = useRef<string | null>(null);
  const isPopStateRef = useRef(false);
  const lenis = useLenis();

  useEffect(() => {
    const onPopState = () => {
      isPopStateRef.current = true;
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useIsomorphicLayoutEffect(() => {
    const isRouteChange =
      prevPathRef.current !== null && prevPathRef.current !== pathname;
    prevPathRef.current = pathname;

    const fromPopState = isPopStateRef.current;
    isPopStateRef.current = false;

    if (isRouteChange && !fromPopState && !window.location.hash) {
      if (lenis) {
        lenis.scrollTo(0, { immediate: true, force: true });
      }
      window.scrollTo(0, 0);
    }
  }, [pathname, lenis]);

  return null;
}

/**
 * Lightweight, non-blocking client navigation fade transition (~210ms).
 * Renders the initial route immediately at full opacity so FCP/LCP is never delayed,
 * and applies a smooth opacity fade on subsequent client-side route transitions.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [initialPath] = useState(pathname);
  const [hasLeftInitial, setHasLeftInitial] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.clientNavReady = 'true';

    if (pathname !== initialPath && !hasLeftInitial) {
      const rafId = window.requestAnimationFrame(() => {
        setHasLeftInitial(true);
      });
      return () => window.cancelAnimationFrame(rafId);
    }
  }, [pathname, initialPath, hasLeftInitial]);

  const shouldAnimate = hasLeftInitial || pathname !== initialPath;

  return (
    <>
      <ScrollResetBeforePaint pathname={pathname} />
      <div
        key={pathname}
        className={shouldAnimate ? 'page-transition-enter' : undefined}
      >
        {children}
      </div>
    </>
  );
}
