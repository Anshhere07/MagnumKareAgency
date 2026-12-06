'use client';

import { registerGsapPlugins, ScrollTrigger, prefersReducedMotion } from './register';
import { isMobileViewport } from './presets';

export interface ScrollRevealOptions {
  x?: number;
  y?: number;
  scale?: number;
  duration?: number;
  delay?: number;
  ease?: string;
  start?: string;
  once?: boolean;
  mobileY?: number;
  mobileDuration?: number;
}

export interface StaggerInternalConfig {
  x: number;
  y: number;
  scale?: number;
  duration: number;
  stagger?: number;
  delay: number;
  ease: string;
  start?: string;
}

const registeredTriggerElements = new WeakSet<Element>();

/**
 * Core ScrollTrigger reveal coordinator shared by single-element and staggered reveals.
 * Ensures elements register at most once, avoids initial SSR flashes, cleans up cleanly
 * on unmount, and never leaves scrolled-past elements stuck invisible.
 */
export function mountScrollTriggerReveal(
  targets: Element[],
  triggerElement: Element | null,
  config: StaggerInternalConfig
): () => void {
  if (
    typeof window === 'undefined' ||
    !triggerElement ||
    targets.length === 0 ||
    prefersReducedMotion()
  ) {
    return () => {};
  }

  if (registeredTriggerElements.has(triggerElement)) {
    return () => {};
  }

  registeredTriggerElements.add(triggerElement);
  const gsap = registerGsapPlugins();

  const {
    x = 0,
    y = 24,
    scale = 1,
    duration = 0.72,
    stagger = 0,
    delay = 0,
    ease = 'power3.out',
    start = 'top 86%',
  } = config;

  let isCleanedUp = false;
  let hasPlayed = false;

  const rect = triggerElement.getBoundingClientRect();
  const vh = window.innerHeight || document.documentElement.clientHeight;
  const inOrAboveViewport = rect.top < vh * 0.9;
  const isClientNav = document.documentElement.dataset.clientNavReady === 'true';

  const ctx = gsap.context(() => {
    if (inOrAboveViewport) {
      if (!isClientNav) {
        // Direct SSR load: avoid flashing visible above-the-fold SSR content back to 0.01
        return;
      }

      hasPlayed = true;
      gsap.fromTo(
        targets,
        {
          x,
          y,
          scale,
          opacity: 0.01,
        },
        {
          x: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          duration,
          stagger,
          delay: Math.min(delay, 0.12),
          ease,
          overwrite: 'auto',
          clearProps: 'transform,opacity',
        }
      );
      return;
    }

    gsap.set(targets, {
      x,
      y,
      scale,
      opacity: 0.01,
    });

    const play = () => {
      if (hasPlayed || isCleanedUp) return;
      hasPlayed = true;
      gsap.to(targets, {
        x: 0,
        y: 0,
        scale: 1,
        opacity: 1,
        duration,
        stagger,
        delay,
        ease,
        overwrite: 'auto',
        clearProps: 'transform,opacity',
      });
    };

    ScrollTrigger.create({
      trigger: triggerElement,
      start,
      once: true,
      invalidateOnRefresh: true,
      onEnter: play,
      onEnterBack: play,
      onRefresh: (self) => {
        if (hasPlayed || isCleanedUp) return;
        const currentRect = triggerElement.getBoundingClientRect();
        const currentVh = window.innerHeight || document.documentElement.clientHeight;
        if (self.progress > 0 || currentRect.top < currentVh * 0.9) {
          play();
        }
      },
    });
  }, triggerElement);

  return () => {
    isCleanedUp = true;
    registeredTriggerElements.delete(triggerElement);
    ctx.revert();
  };
}

/**
 * Reusable GSAP ScrollTrigger reveal utility for single elements and split columns.
 */
export function createScrollReveal(
  target: Element | null,
  scopeElement?: Element | null,
  options: ScrollRevealOptions = {}
): () => void {
  if (!target) return () => {};

  const mobile = isMobileViewport();
  const {
    x = 0,
    y = 24,
    scale = 1,
    duration = 0.72,
    delay = 0,
    ease = 'power3.out',
    start = 'top 86%',
    mobileY = 16,
    mobileDuration = 0.5,
  } = options;

  return mountScrollTriggerReveal([target], scopeElement ?? target, {
    x: mobile ? 0 : x,
    y: mobile && x !== 0 ? mobileY : mobile ? Math.min(y, mobileY) : y,
    scale: mobile ? 1 : scale,
    duration: mobile ? mobileDuration : duration,
    delay: mobile ? Math.min(delay, 0.08) : delay,
    ease,
    start,
  });
}
