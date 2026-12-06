'use client';

import { PerspectiveCamera } from '@react-three/drei';
import { useIsMobile } from '@/hooks/useMediaQuery';

export interface SceneCameraProps {
  desktopPosition?: [number, number, number];
  mobilePosition?: [number, number, number];
  desktopFov?: number;
  mobileFov?: number;
}

/**
 * Declarative responsive camera configuration that adjusts FOV/distance for mobile viewports.
 */
export function SceneCamera({
  desktopPosition = [0, 0, 6],
  mobilePosition = [0, 0, 8],
  desktopFov = 45,
  mobileFov = 55,
}: SceneCameraProps) {
  const isMobile = useIsMobile();

  return (
    <PerspectiveCamera
      makeDefault
      position={isMobile ? mobilePosition : desktopPosition}
      fov={isMobile ? mobileFov : desktopFov}
    />
  );
}
