export {
  organicBlobVertexShader,
  organicBlobFragmentShader,
  createOrganicShaderUniforms,
} from './organicBlobShader';

export const shaderUniformDefaults = {
  uTime: 0,
  uIntensity: 1.0,
} as const;
