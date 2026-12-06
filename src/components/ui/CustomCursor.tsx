'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { motion, useSpring } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const subscribeNoop = () => () => {};

export function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const mounted = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const reducedMotion = useReducedMotion();

  const cursorX = useSpring(-100, { damping: 28, stiffness: 260, mass: 0.45 });
  const cursorY = useSpring(-100, { damping: 28, stiffness: 260, mass: 0.45 });

  useEffect(() => {
    if (reducedMotion) return;

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 14);
      cursorY.set(e.clientY - 14);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target &&
        (target.tagName.toLowerCase() === 'button' ||
          target.tagName.toLowerCase() === 'a' ||
          target.closest('button') ||
          target.closest('a') ||
          (target.classList && target.classList.contains('cursor-pointer')))
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', moveCursor, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [cursorX, cursorY, isVisible, reducedMotion]);

  if (!mounted || reducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 w-7 h-7 rounded-full pointer-events-none z-[9999] border border-[#19E6C3]/65 bg-[#397BFF]/10 shadow-[0_0_16px_rgba(25,230,195,0.25)] hidden lg:block"
      style={{
        x: cursorX,
        y: cursorY,
        scale: isHovered ? 1.55 : 1,
        opacity: isVisible ? 1 : 0,
      }}
      transition={{ scale: { type: 'spring', stiffness: 320, damping: 22 } }}
    />
  );
}
