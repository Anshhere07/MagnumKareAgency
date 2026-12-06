'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { BaseScene } from './BaseScene';
import {
  organicBlobVertexShader,
  organicBlobFragmentShader,
  createOrganicShaderUniforms,
} from '../shaders/organicBlobShader';
import { useIsMobile } from '@/hooks/useMediaQuery';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { designTokens } from '@/config/design-tokens';

interface PointerState {
  x: number;
  y: number;
}

/**
 * Glowing purple-to-electric-blue organic sphere/blob (left-upper depth focal).
 */
function PurpleOrganicBlob({
  pointerRef,
  isMobile,
  reducedMotion,
}: {
  pointerRef: React.MutableRefObject<PointerState>;
  isMobile: boolean;
  reducedMotion: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () =>
      createOrganicShaderUniforms({
        colorA: '#3B0764',
        colorB: designTokens.colors.brand.purple,
        colorC: designTokens.colors.brand.electricBlue,
        noiseScale: 1.15,
        distortion: isMobile ? 0.16 : 0.22,
        fresnelPower: 2.1,
        opacity: 0.92,
      }),
    [isMobile]
  );

  useFrame((state) => {
    const t = reducedMotion ? 0 : state.clock.getElapsedTime();
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = t;
      materialRef.current.uniforms.uMouse.value.set(
        THREE.MathUtils.lerp(materialRef.current.uniforms.uMouse.value.x, pointerRef.current.x, 0.06),
        THREE.MathUtils.lerp(materialRef.current.uniforms.uMouse.value.y, pointerRef.current.y, 0.06)
      );
    }
    if (meshRef.current && !reducedMotion) {
      meshRef.current.rotation.y = t * 0.16 + pointerRef.current.x * 0.25;
      meshRef.current.rotation.x = Math.sin(t * 0.22) * 0.18 - pointerRef.current.y * 0.18;
    }
  });

  const segments = isMobile ? 36 : 84;
  const position: [number, number, number] = isMobile ? [-1.75, 2.05, -1.9] : [-3.85, 0.75, -1.4];
  const scale = isMobile ? 0.98 : 1.72;

  return (
    <Float speed={reducedMotion ? 0 : 1.4} rotationIntensity={0.2} floatIntensity={0.45}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <icosahedronGeometry args={[1, isMobile ? 4 : 6]} />
        <shaderMaterial
          ref={materialRef}
          vertexShader={organicBlobVertexShader}
          fragmentShader={organicBlobFragmentShader}
          uniforms={uniforms}
          transparent
        />
        {/* Subtle inner core mesh for rich silhouette */}
        <mesh scale={0.78}>
          <sphereGeometry args={[1, segments, segments]} />
          <meshStandardMaterial
            color={designTokens.colors.brand.purple}
            emissive={designTokens.colors.brand.purple}
            emissiveIntensity={0.55}
            roughness={0.35}
            metalness={0.2}
          />
        </mesh>
      </mesh>
    </Float>
  );
}

/**
 * Large cyan & turquoise gradient sculptural form (right-lower depth focal).
 */
function CyanGradientSculpture({
  pointerRef,
  isMobile,
  reducedMotion,
}: {
  pointerRef: React.MutableRefObject<PointerState>;
  isMobile: boolean;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () =>
      createOrganicShaderUniforms({
        colorA: '#1E1B4B',
        colorB: designTokens.colors.brand.electricBlue,
        colorC: designTokens.colors.brand.cyan,
        noiseScale: 0.95,
        distortion: isMobile ? 0.12 : 0.18,
        fresnelPower: 2.0,
        opacity: 0.95,
      }),
    [isMobile]
  );

  useFrame((state) => {
    const t = reducedMotion ? 0 : state.clock.getElapsedTime();
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = t * 0.85;
      materialRef.current.uniforms.uMouse.value.set(
        THREE.MathUtils.lerp(materialRef.current.uniforms.uMouse.value.x, pointerRef.current.x, 0.05),
        THREE.MathUtils.lerp(materialRef.current.uniforms.uMouse.value.y, pointerRef.current.y, 0.05)
      );
    }
    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y = -t * 0.14 + pointerRef.current.x * 0.3;
      groupRef.current.rotation.z = Math.cos(t * 0.2) * 0.14 + pointerRef.current.y * 0.15;
    }
  });

  const position: [number, number, number] = isMobile ? [1.75, -2.1, -1.6] : [3.65, -0.55, -1.0];
  const scale = isMobile ? 0.82 : 1.32;

  return (
    <Float speed={reducedMotion ? 0 : 1.2} rotationIntensity={0.25} floatIntensity={0.5}>
      <group ref={groupRef} position={position} scale={scale}>
        <mesh>
          <torusKnotGeometry args={[0.92, 0.36, isMobile ? 96 : 180, isMobile ? 20 : 36, 2, 3]} />
          <shaderMaterial
            ref={materialRef}
            vertexShader={organicBlobVertexShader}
            fragmentShader={organicBlobFragmentShader}
            uniforms={uniforms}
            transparent
          />
        </mesh>

        {/* Secondary translucent glass accent ring */}
        <mesh rotation={[Math.PI / 3, 0.4, 0]} scale={1.38}>
          <torusGeometry args={[1.15, 0.025, 16, isMobile ? 48 : 96]} />
          <meshPhysicalMaterial
            color={designTokens.colors.brand.cyan}
            emissive={designTokens.colors.brand.cyan}
            emissiveIntensity={0.9}
            roughness={0.1}
            metalness={0.6}
            transparent
            opacity={0.45}
          />
        </mesh>
      </group>
    </Float>
  );
}

/**
 * Floating secondary gradient accents and ambient depth particles.
 */
function FloatingAmbientParticles({
  pointerRef,
  isMobile,
  reducedMotion,
}: {
  pointerRef: React.MutableRefObject<PointerState>;
  isMobile: boolean;
  reducedMotion: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const count = isMobile ? 42 : 130;

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color(designTokens.colors.brand.purple),
      new THREE.Color(designTokens.colors.brand.electricBlue),
      new THREE.Color(designTokens.colors.brand.cyan),
    ];

    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random distribution for clean hydration/render stability
      const seed1 = Math.sin(i * 12.9898) * 43758.5453;
      const seed2 = Math.sin(i * 78.233) * 43758.5453;
      const seed3 = Math.sin(i * 39.425) * 43758.5453;
      const r1 = seed1 - Math.floor(seed1);
      const r2 = seed2 - Math.floor(seed2);
      const r3 = seed3 - Math.floor(seed3);

      pos[i * 3] = (r1 - 0.5) * 14;
      pos[i * 3 + 1] = (r2 - 0.5) * 8;
      pos[i * 3 + 2] = (r3 - 0.5) * 6 - 1.5;

      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, [count]);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return geo;
  }, [positions, colors]);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  useFrame((state) => {
    if (!pointsRef.current || reducedMotion) return;
    const t = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = t * 0.025 + pointerRef.current.x * 0.08;
    pointsRef.current.rotation.x = pointerRef.current.y * 0.06;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={isMobile ? 0.045 : 0.04}
        vertexColors
        transparent
        opacity={0.75}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/**
 * Subtle floating glass orb for layered mid-ground depth.
 */
function MidgroundOrb({
  position,
  color,
  scale,
  reducedMotion,
}: {
  position: [number, number, number];
  color: string;
  scale: number;
  reducedMotion: boolean;
}) {
  return (
    <Float speed={reducedMotion ? 0 : 1.8} floatIntensity={0.6} rotationIntensity={0.2}>
      <mesh position={position} scale={scale}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshPhysicalMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.45}
          roughness={0.08}
          metalness={0.15}
          clearcoat={1}
          transmission={0.7}
          thickness={0.8}
        />
      </mesh>
    </Float>
  );
}

export default function HeroOrganicScene() {
  const isMobile = useIsMobile();
  const reducedMotion = useReducedMotion();
  const pointerRef = useRef<PointerState>({ x: 0, y: 0 });

  useEffect(() => {
    if (reducedMotion || isMobile) return;
    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [reducedMotion, isMobile]);

  return (
    <BaseScene
      className="w-full h-full pointer-events-none"
      cameraConfig={{
        desktopPosition: [0, 0, 7.2],
        mobilePosition: [0, 0, 8.6],
        desktopFov: 44,
        mobileFov: 52,
      }}
      ambientIntensity={0.35}
    >
      {/* Procedural offline-safe studio reflections */}
      <Environment resolution={128}>
        <Lightformer
          form="ring"
          intensity={2.2}
          color={designTokens.colors.brand.cyan}
          scale={[6, 6, 1]}
          position={[4, 2, 4]}
        />
        <Lightformer
          form="circle"
          intensity={2.4}
          color={designTokens.colors.brand.purple}
          scale={[5, 5, 1]}
          position={[-4, 3, 2]}
        />
        <Lightformer
          form="rect"
          intensity={1.5}
          color={designTokens.colors.brand.electricBlue}
          scale={[8, 2, 1]}
          position={[0, -4, 3]}
        />
      </Environment>

      <PurpleOrganicBlob
        pointerRef={pointerRef}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
      />

      <CyanGradientSculpture
        pointerRef={pointerRef}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
      />

      {!isMobile && (
        <>
          <MidgroundOrb
            position={[-2.75, -2.1, -2.2]}
            color={designTokens.colors.brand.electricBlue}
            scale={0.34}
            reducedMotion={reducedMotion}
          />
          <MidgroundOrb
            position={[2.15, 2.0, -2.4]}
            color={designTokens.colors.brand.purple}
            scale={0.28}
            reducedMotion={reducedMotion}
          />
        </>
      )}

      <FloatingAmbientParticles
        pointerRef={pointerRef}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
      />
    </BaseScene>
  );
}
