'use client';

import { registerGsapPlugins, prefersReducedMotion } from './register';

export interface TextRevealOptions {
  yPercent?: number;
  duration?: number;
  stagger?: number;
  delay?: number;
}

/**
 * Lightweight GSAP text reveal foundation for hero headlines and section titles.
 */
export function createTextReveal(
  targets: gsap.TweenTarget,
  scopeElement?: Element | null,
  options: TextRevealOptions = {}
): () => void {
  const gsap = registerGsapPlugins();

  if (typeof window === 'undefined' || prefersReducedMotion()) {
    return () => {};
  }

  const { yPercent = 24, duration = 0.7, stagger = 0.06, delay = 0 } = options;

  const ctx = gsap.context(() => {
    gsap.from(targets, {
      yPercent,
      opacity: 0,
      duration,
      stagger,
      delay,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });
  }, scopeElement ?? undefined);

  return () => ctx.revert();
}
