/**
 * Centralized layout-aware GSAP ScrollTrigger animation presets.
 * Keeps timing, distance, easing, and mobile adaptations in one place.
 */

export const SCROLL_TRIGGER_START = 'top 82%';
export const MOBILE_BREAKPOINT_PX = 768;

export const animationPresets = {
  fadeIn: {
    duration: 0.65,
    ease: 'power2.out',
  },
  fadeUp: {
    y: 26,
    duration: 0.7,
    ease: 'power3.out',
    mobileY: 16,
    mobileDuration: 0.5,
  },
  fullWidthSection: {
    y: 24,
    duration: 0.72,
    stagger: 0.1,
    ease: 'power3.out',
    mobileY: 16,
    mobileDuration: 0.52,
    mobileStagger: 0.07,
  },
  split5050: {
    xOffset: 36,
    duration: 0.76,
    secondaryDelay: 0.12,
    ease: 'power3.out',
    mobileY: 18,
    mobileDuration: 0.52,
  },
  splitUnequal: {
    majorXOffset: 38,
    majorDuration: 0.8,
    minorXOffset: 24,
    minorDuration: 0.64,
    minorDelay: 0.14,
    ease: 'power3.out',
    mobileY: 18,
    mobileDuration: 0.52,
  },
  cardGrid: {
    y: 24,
    duration: 0.62,
    stagger: 0.08,
    ease: 'power2.out',
    mobileY: 16,
    mobileDuration: 0.48,
    mobileStagger: 0.06,
  },
  horizontalRow: {
    xOffset: 28,
    duration: 0.65,
    stagger: 0.08,
    ease: 'power2.out',
    mobileY: 14,
    mobileDuration: 0.48,
  },
  imageReveal: {
    scale: 0.97,
    y: 16,
    duration: 0.82,
    ease: 'power2.out',
    mobileDuration: 0.55,
  },
} as const;

export function isMobileViewport(): boolean {
  if (typeof window === 'undefined') return false;
  return window.innerWidth < MOBILE_BREAKPOINT_PX;
}
