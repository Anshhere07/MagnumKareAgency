'use client';

import { designTokens } from '@/config/design-tokens';

export interface SceneLightingProps {
  ambientIntensity?: number;
}

/**
 * Standardized Three.js lighting rig matching MagnumKare's brand palette.
 */
export function SceneLighting({ ambientIntensity = 0.45 }: SceneLightingProps) {
  return (
    <>
      <ambientLight intensity={ambientIntensity} color="#FFFFFF" />
      <directionalLight
        position={[8, 10, 6]}
        intensity={1.1}
        color={designTokens.colors.brand.cyan}
      />
      <directionalLight
        position={[-8, -6, 5]}
        intensity={0.9}
        color={designTokens.colors.brand.purple}
      />
      <pointLight
        position={[0, 4, 4]}
        intensity={1.2}
        color={designTokens.colors.brand.electricBlue}
      />
    </>
  );
}
