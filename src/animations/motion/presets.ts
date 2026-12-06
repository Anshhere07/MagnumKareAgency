import type { Transition, Variants } from 'framer-motion';

export const motionTransitions = {
  easeOutExpo: {
    duration: 0.55,
    ease: [0.16, 1, 0.3, 1],
  } satisfies Transition,
  quick: {
    duration: 0.22,
    ease: [0.2, 0, 0, 1],
  } satisfies Transition,
  springSnappy: {
    type: 'spring',
    stiffness: 320,
    damping: 26,
  } satisfies Transition,
};

export const motionVariants = {
  fadeInUp: {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0 },
  } satisfies Variants,
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  } satisfies Variants,
  staggerContainer: {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.06,
      },
    },
  } satisfies Variants,
  hoverLift: {
    rest: { y: 0 },
    hover: { y: -4 },
  } satisfies Variants,
};
