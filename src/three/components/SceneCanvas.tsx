'use client';

import { Suspense, type ReactNode } from 'react';
import { Canvas, type CanvasProps } from '@react-three/fiber';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useIsMobile } from '@/hooks/useMediaQuery';

export interface SceneCanvasProps extends Omit<CanvasProps, 'children'> {
  children: ReactNode;
  fallback?: ReactNode;
  className?: string;
}

/**
 * Reusable React Three Fiber Canvas foundation with:
 * - Responsive DPR capping for mobile GPU/memory safety
 * - Reduced-motion support (`frameloop="demand"`)
 * - Suspense boundary for asynchronous assets/models
 */
export function SceneCanvas({
  children,
  fallback = null,
  className = 'w-full h-full',
  dpr,
  gl,
  camera,
  ...props
}: SceneCanvasProps) {
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();

  const resolvedDpr: [number, number] = Array.isArray(dpr)
    ? (dpr as [number, number])
    : isMobile
      ? [1, 1.5]
      : [1, 2];

  return (
    <div className={className}>
      <Suspense fallback={fallback}>
        <Canvas
          dpr={resolvedDpr}
          frameloop={reducedMotion ? 'demand' : 'always'}
          camera={camera ?? { position: [0, 0, isMobile ? 8 : 6], fov: isMobile ? 55 : 45 }}
          gl={{
            antialias: !isMobile,
            alpha: true,
            powerPreference: isMobile ? 'low-power' : 'high-performance',
            ...gl,
          }}
          {...props}
        >
          {children}
        </Canvas>
      </Suspense>
    </div>
  );
}
