'use client';

import { motion, type HTMLMotionProps } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { motionTransitions, motionVariants } from './presets';

interface MotionRevealProps extends HTMLMotionProps<'div'> {
  delay?: number;
}

/**
 * Reusable Framer Motion scroll-reveal wrapper honoring prefers-reduced-motion.
 */
export function MotionReveal({
  children,
  delay = 0,
  className,
  ...props
}: MotionRevealProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children as React.ReactNode}</div>;
  }

  return (
    <motion.div
      variants={motionVariants.fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      transition={{ ...motionTransitions.easeOutExpo, delay }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * Subtle reusable hover elevation container honoring prefers-reduced-motion.
 */
export function MotionHoverSurface({
  children,
  className,
  ...props
}: HTMLMotionProps<'div'>) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children as React.ReactNode}</div>;
  }

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={motionTransitions.quick}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
