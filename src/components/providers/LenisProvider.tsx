'use client';

import { useEffect, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { ReactLenis, useLenis } from 'lenis/react';
import {
  registerGsapPlugins,
  scheduleScrollTriggerRefresh,
  ScrollTrigger,
} from '@/animations/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Syncs Lenis smooth scroll with GSAP ScrollTrigger and refreshes ScrollTrigger
 * measurements after route changes, fonts, and images finish loading.
 */
function ScrollLifecycleCoordinator() {
  const pathname = usePathname();

  useLenis(() => {
    ScrollTrigger.update();
  });

  useEffect(() => {
    registerGsapPlugins();
    scheduleScrollTriggerRefresh();

    let isDisposed = false;
    const pendingImages: Array<{ img: HTMLImageElement; handler: () => void }> = [];

    const mainEl = document.querySelector('main');
    if (mainEl) {
      const imgs = mainEl.querySelectorAll('img');
      imgs.forEach((img) => {
        if (!img.complete) {
          const onSettle = () => {
            if (!isDisposed) {
              scheduleScrollTriggerRefresh();
            }
          };
          img.addEventListener('load', onSettle, { once: true });
          img.addEventListener('error', onSettle, { once: true });
          pendingImages.push({ img, handler: onSettle });
        }
      });
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!isDisposed) {
          scheduleScrollTriggerRefresh();
        }
      });
    }

    return () => {
      isDisposed = true;
      pendingImages.forEach(({ img, handler }) => {
        img.removeEventListener('load', handler);
        img.removeEventListener('error', handler);
      });
    };
  }, [pathname]);

  return null;
}

export function LenisProvider({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return (
      <>
        <ScrollLifecycleCoordinator />
        {children}
      </>
    );
  }

  return (
    <ReactLenis root options={{ lerp: 0.07, duration: 1.2, smoothWheel: true }}>
      <ScrollLifecycleCoordinator />
      {children}
    </ReactLenis>
  );
}
