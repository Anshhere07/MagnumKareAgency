'use client';

import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react';
import {
  animationPresets,
  createScrollReveal,
  createStaggerReveal,
} from '@/animations/gsap';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

interface BaseRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
}

export function FadeIn({ children, className, delay = 0, duration }: BaseRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (!ref.current) return;
    return createScrollReveal(ref.current, ref.current, {
      y: 0,
      x: 0,
      duration: duration ?? animationPresets.fadeIn.duration,
      delay,
      ease: animationPresets.fadeIn.ease,
      mobileY: 0,
      mobileDuration: 0.45,
    });
  }, [delay, duration]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function FadeUp({
  children,
  className,
  delay = 0,
  duration,
  y,
}: BaseRevealProps & { y?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (!ref.current) return;
    return createScrollReveal(ref.current, ref.current, {
      y: y ?? animationPresets.fadeUp.y,
      duration: duration ?? animationPresets.fadeUp.duration,
      delay,
      ease: animationPresets.fadeUp.ease,
      mobileY: animationPresets.fadeUp.mobileY,
      mobileDuration: animationPresets.fadeUp.mobileDuration,
    });
  }, [delay, duration, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function SlideFromLeft({
  children,
  className,
  delay = 0,
  duration,
  distance,
}: BaseRevealProps & { distance?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (!ref.current) return;
    const dist = distance ?? animationPresets.split5050.xOffset;
    return createScrollReveal(ref.current, ref.current, {
      x: -dist,
      y: 0,
      duration: duration ?? animationPresets.split5050.duration,
      delay,
      ease: animationPresets.split5050.ease,
      mobileY: animationPresets.split5050.mobileY,
      mobileDuration: animationPresets.split5050.mobileDuration,
    });
  }, [delay, duration, distance]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function SlideFromRight({
  children,
  className,
  delay = 0,
  duration,
  distance,
}: BaseRevealProps & { distance?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (!ref.current) return;
    const dist = distance ?? animationPresets.split5050.xOffset;
    return createScrollReveal(ref.current, ref.current, {
      x: dist,
      y: 0,
      duration: duration ?? animationPresets.split5050.duration,
      delay,
      ease: animationPresets.split5050.ease,
      mobileY: animationPresets.split5050.mobileY,
      mobileDuration: animationPresets.split5050.mobileDuration,
    });
  }, [delay, duration, distance]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function ImageReveal({
  children,
  className,
  delay = 0,
  duration,
  direction = 'center',
}: BaseRevealProps & { direction?: 'center' | 'left' | 'right' }) {
  const ref = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (!ref.current) return;
    const x =
      direction === 'left'
        ? -28
        : direction === 'right'
          ? 28
          : 0;
    return createScrollReveal(ref.current, ref.current, {
      x,
      y: x === 0 ? animationPresets.imageReveal.y : 0,
      scale: animationPresets.imageReveal.scale,
      duration: duration ?? animationPresets.imageReveal.duration,
      delay,
      ease: animationPresets.imageReveal.ease,
      mobileY: 16,
      mobileDuration: animationPresets.imageReveal.mobileDuration,
    });
  }, [delay, duration, direction]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * Sequential reveal for full-width sections or headings + descriptions + CTAs.
 * Targets direct children or elements matching `[data-reveal]`.
 */
export function SectionReveal({
  children,
  className,
  stagger,
  y,
  x,
  duration,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  y?: number;
  x?: number;
  duration?: number;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const tagged = el.querySelectorAll('[data-reveal]');
    const targets = tagged.length > 0 ? Array.from(tagged) : Array.from(el.children);
    if (targets.length === 0) return;

    return createStaggerReveal(targets, el, {
      x: x ?? 0,
      y: y ?? animationPresets.fullWidthSection.y,
      duration: duration ?? animationPresets.fullWidthSection.duration,
      stagger: stagger ?? animationPresets.fullWidthSection.stagger,
      delay,
      ease: animationPresets.fullWidthSection.ease,
      mobileY: animationPresets.fullWidthSection.mobileY,
      mobileDuration: animationPresets.fullWidthSection.mobileDuration,
      mobileStagger: animationPresets.fullWidthSection.mobileStagger,
    });
  }, [stagger, y, x, duration, delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * Staggered reveal container for service grids, portfolio grids, and horizontal rows.
 */
export function StaggerContainer({
  children,
  className,
  stagger,
  y,
  x,
  duration,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  y?: number;
  x?: number;
  duration?: number;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = el.querySelectorAll('[data-stagger-item]');
    const targets = items.length > 0 ? Array.from(items) : Array.from(el.children);
    if (targets.length === 0) return;

    return createStaggerReveal(targets, el, {
      x: x ?? 0,
      y: y ?? animationPresets.cardGrid.y,
      duration: duration ?? animationPresets.cardGrid.duration,
      stagger: stagger ?? animationPresets.cardGrid.stagger,
      delay,
      ease: animationPresets.cardGrid.ease,
      mobileY: animationPresets.cardGrid.mobileY,
      mobileDuration: animationPresets.cardGrid.mobileDuration,
      mobileStagger: animationPresets.cardGrid.mobileStagger,
    });
  }, [stagger, y, x, duration, delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div data-stagger-item className={className}>
      {children}
    </div>
  );
}
