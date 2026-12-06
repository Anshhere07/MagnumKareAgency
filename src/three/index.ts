import dynamic from 'next/dynamic';
import type { ComponentType } from 'react';

export { SceneCanvas, type SceneCanvasProps } from './components/SceneCanvas';
export { SceneLighting, type SceneLightingProps } from './components/SceneLighting';
export { SceneCamera, type SceneCameraProps } from './components/SceneCamera';
export { BaseScene } from './scenes/BaseScene';
export { shaderUniformDefaults } from './shaders';

/**
 * Lazy-loading helper for heavy Three.js scenes so WebGL bundles never execute during SSR.
 */
export function createLazyScene<P extends object>(
  loader: () => Promise<{ default: ComponentType<P> }>
) {
  return dynamic(loader, {
    ssr: false,
    loading: () => null,
  });
}
