import * as THREE from 'three';

export const organicBlobVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uNoiseScale;
  uniform float uDistortion;
  uniform vec2 uMouse;

  varying vec3 vNormal;
  varying vec3 vWorldPosition;
  varying float vDisplacement;
  varying vec2 vUv;

  // Compact 3D Simplex-inspired trigonometric organic noise
  float organicNoise(vec3 p) {
    float n = sin(p.x * 1.4 + uTime * 0.55) * cos(p.y * 1.3 - uTime * 0.45) * sin(p.z * 1.5 + uTime * 0.35);
    n += 0.5 * sin(p.x * 2.7 - uTime * 0.7 + p.y * 2.1) * cos(p.z * 2.4 + uTime * 0.5);
    n += 0.25 * cos(p.y * 4.2 + p.z * 3.8 - uTime * 0.9);
    return n;
  }

  void main() {
    vUv = uv;

    vec3 samplePos = position * uNoiseScale;
    float noise = organicNoise(samplePos);

    // Subtle mouse influence along view plane
    float mouseWave = sin(position.x * 1.8 + uMouse.x * 2.5) * cos(position.y * 1.8 + uMouse.y * 2.5) * 0.08;
    float displacement = (noise * uDistortion) + mouseWave;

    vDisplacement = displacement;

    vec3 displacedPosition = position + normal * displacement;

    // Approximate perturbed normal via small offset
    float eps = 0.08;
    float nx = organicNoise((position + vec3(eps, 0.0, 0.0)) * uNoiseScale) - noise;
    float ny = organicNoise((position + vec3(0.0, eps, 0.0)) * uNoiseScale) - noise;
    float nz = organicNoise((position + vec3(0.0, 0.0, eps)) * uNoiseScale) - noise;
    vec3 perturbedNormal = normalize(normal - vec3(nx, ny, nz) * (uDistortion * 1.6));

    vec4 worldPosition = modelMatrix * vec4(displacedPosition, 1.0);
    vWorldPosition = worldPosition.xyz;
    vNormal = normalize(mat3(modelMatrix) * perturbedNormal);

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

export const organicBlobFragmentShader = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  uniform float uFresnelPower;
  uniform float uOpacity;
  uniform float uTime;

  varying vec3 vNormal;
  varying vec3 vWorldPosition;
  varying float vDisplacement;
  varying vec2 vUv;

  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPosition);
    vec3 normal = normalize(vNormal);

    float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), uFresnelPower);

    // Multi-stop gradient blend across surface curvature and organic displacement
    float gradFactor = clamp((normal.x * 0.45 + normal.y * 0.35 + 0.5) + vDisplacement * 0.9, 0.0, 1.0);
    vec3 baseGradient = mix(uColorA, uColorB, smoothstep(0.0, 0.58, gradFactor));
    baseGradient = mix(baseGradient, uColorC, smoothstep(0.45, 1.0, gradFactor));

    // Iridescent specular highlight
    vec3 lightDir = normalize(vec3(0.6, 0.8, 0.5));
    vec3 halfDir = normalize(lightDir + viewDir);
    float spec = pow(max(dot(normal, halfDir), 0.0), 36.0);

    vec3 rimColor = mix(uColorB, uColorC, 0.65 + 0.35 * sin(uTime * 0.4));
    vec3 finalColor = baseGradient * 0.72 + rimColor * fresnel * 1.25 + vec3(1.0) * spec * 0.45;

    gl_FragColor = vec4(finalColor, uOpacity);
  }
`;

export function createOrganicShaderUniforms(params: {
  colorA: string;
  colorB: string;
  colorC: string;
  noiseScale?: number;
  distortion?: number;
  fresnelPower?: number;
  opacity?: number;
}) {
  return {
    uTime: { value: 0 },
    uNoiseScale: { value: params.noiseScale ?? 1.15 },
    uDistortion: { value: params.distortion ?? 0.24 },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uColorA: { value: new THREE.Color(params.colorA) },
    uColorB: { value: new THREE.Color(params.colorB) },
    uColorC: { value: new THREE.Color(params.colorC) },
    uFresnelPower: { value: params.fresnelPower ?? 2.4 },
    uOpacity: { value: params.opacity ?? 0.94 },
  };
}
