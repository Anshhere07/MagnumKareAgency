'use client';

import { useEffect, useRef } from 'react';
import type { VantaEffect } from 'vanta/dist/vanta.net.min';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Vanta.NET interactive 3D network background for the Homepage Hero.
 * Dynamically imports both `three` and `vanta` after first paint so
 * heavy WebGL bundles never block initial hydration, LCP, or route transitions.
 */
export function VantaNetBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reducedMotion) return;

    let effect: VantaEffect | null = null;
    let isCancelled = false;
    let rafId = 0;

    async function initVanta() {
      try {
        const [THREE, vantaModule] = await Promise.all([
          import('three'),
          import('vanta/dist/vanta.net.min'),
        ]);
        const NET = vantaModule.default;

        if (isCancelled || !el) return;

        // Three r150+ removed THREE.VertexColors enum in favor of boolean `true`
        const threeShim = {
          ...THREE,
          VertexColors: true,
        };

        const isMobile = window.innerWidth < 768;

        effect = NET({
          el,
          THREE: threeShim,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.0,
          minWidth: 200.0,
          scale: 1.0,
          scaleMobile: 1.0,
          color: 0x397bff,
          backgroundColor: 0x08091b,
          points: isMobile ? 7.0 : 10.0,
          maxDistance: isMobile ? 19.0 : 22.0,
          spacing: isMobile ? 18.0 : 16.0,
          showDots: true,
        });
      } catch {
        // Silent graceful fallback to static CSS background on WebGL-restricted devices
      }
    }

    // Defer WebGL initialization until after initial frame paint
    rafId = window.requestAnimationFrame(() => {
      initVanta();
    });

    return () => {
      isCancelled = true;
      window.cancelAnimationFrame(rafId);
      if (effect) {
        effect.destroy();
      }
    };
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    />
  );
}
