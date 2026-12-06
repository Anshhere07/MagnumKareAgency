'use client';

import { type ReactNode } from 'react';
import { SceneCanvas, type SceneCanvasProps } from '../components/SceneCanvas';
import { SceneLighting } from '../components/SceneLighting';
import { SceneCamera, type SceneCameraProps } from '../components/SceneCamera';

interface BaseSceneProps extends Omit<SceneCanvasProps, 'camera'> {
  children: ReactNode;
  cameraConfig?: SceneCameraProps;
  ambientIntensity?: number;
}

/**
 * High-level reusable 3D scene wrapper combining SceneCanvas, SceneCamera, and SceneLighting.
 */
export function BaseScene({
  children,
  cameraConfig,
  ambientIntensity,
  ...canvasProps
}: BaseSceneProps) {
  return (
    <SceneCanvas {...canvasProps}>
      <SceneCamera {...cameraConfig} />
      <SceneLighting ambientIntensity={ambientIntensity} />
      {children}
    </SceneCanvas>
  );
}
