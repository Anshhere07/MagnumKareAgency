'use client';

import { isMobileViewport } from './presets';
import { mountScrollTriggerReveal } from './scrollReveal';

export interface StaggerRevealOptions {
  x?: number;
  y?: number;
  duration?: number;
  stagger?: number;
  delay?: number;
  ease?: string;
  start?: string;
  mobileY?: number;
  mobileDuration?: number;
  mobileStagger?: number;
}

/**
 * Reusable GSAP ScrollTrigger staggered reveal utility for grids, card lists, and sections.
 */
export function createStaggerReveal(
  targets: Element[] | NodeListOf<Element>,
  triggerElement: Element | null,
  options: StaggerRevealOptions = {}
): () => void {
  const targetList = Array.from(targets);
  if (!triggerElement || targetList.length === 0) return () => {};

  const mobile = isMobileViewport();
  const {
    x = 0,
    y = 24,
    duration = 0.62,
    stagger = 0.08,
    delay = 0,
    ease = 'power2.out',
    start = 'top 86%',
    mobileY = 16,
    mobileDuration = 0.48,
    mobileStagger = 0.06,
  } = options;

  return mountScrollTriggerReveal(targetList, triggerElement, {
    x: mobile ? 0 : x,
    y: mobile && x !== 0 ? mobileY : mobile ? Math.min(y, mobileY) : y,
    duration: mobile ? mobileDuration : duration,
    stagger: mobile ? mobileStagger : stagger,
    delay: mobile ? Math.min(delay, 0.06) : delay,
    ease,
    start,
  });
}
