'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let isRegistered = false;
let refreshRafId = 0;

/**
 * Registers GSAP ScrollTrigger once on the client and configures mobile resize stability.
 */
export function registerGsapPlugins(): typeof gsap {
  if (typeof window !== 'undefined' && !isRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    isRegistered = true;
  }
  return gsap;
}

/**
 * Coalesces multiple ScrollTrigger.refresh() requests into a single animation frame.
 */
export function scheduleScrollTriggerRefresh(): void {
  if (typeof window === 'undefined') return;
  registerGsapPlugins();
  if (refreshRafId) {
    window.cancelAnimationFrame(refreshRafId);
  }
  refreshRafId = window.requestAnimationFrame(() => {
    refreshRafId = 0;
    ScrollTrigger.refresh();
  });
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export { gsap, ScrollTrigger };
