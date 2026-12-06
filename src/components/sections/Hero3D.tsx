'use client';

import { useState, useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, MeshDistortMaterial, ContactShadows } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';

// 3D holographic Software Products Mesh (Holographic glass cyan box with rotating rings)
function SoftwareMesh({ active, onClick, hover, setHover }: { active: boolean; onClick: () => void; hover: boolean; setHover: (h: boolean) => void }) {
  const meshRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      // Gentle floating and auto-rotation
      meshRef.current.rotation.y = t * 0.4;
      meshRef.current.rotation.x = Math.sin(t * 0.2) * 0.15;
      
      // Cursor magnetic tracking when hovered
      if (hover && !active) {
        const mouseX = state.pointer.x * 0.5;
        const mouseY = state.pointer.y * 0.5;
        meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, mouseX * 1.5, 0.1);
        meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, -mouseY * 1.5, 0.1);
      }
    }
    
    if (ringRef.current) {
      ringRef.current.rotation.x = t * 1.2;
      ringRef.current.rotation.z = -t * 0.8;
    }

    if (coreRef.current) {
      coreRef.current.rotation.y = -t * 0.8;
    }
  });

  const scale = active ? 2.5 : hover ? 1.4 : 1.1;

  return (
    <group
      ref={meshRef}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onPointerOver={() => setHover(true)}
      onPointerOut={() => setHover(false)}
      position={active ? [0, 0.5, 2] : [-2.5, 0, 0]}
      scale={scale}
    >
      {/* Outer Holographic Rings */}
      <mesh ref={ringRef}>
        <torusGeometry args={[1.3, 0.04, 16, 64]} />
        <meshPhysicalMaterial
          color="#06b6d4"
          emissive="#06b6d4"
          emissiveIntensity={1.5}
          roughness={0.1}
          metalness={0.9}
          transparent
          opacity={0.6}
          wireframe
        />
      </mesh>

      {/* Main Glass Box Core */}
      <mesh ref={coreRef} scale={0.7}>
        <boxGeometry args={[1.2, 1.2, 1.2]} />
        <meshPhysicalMaterial
          color="#06b6d4"
          emissive="#0891b2"
          emissiveIntensity={0.6}
          roughness={0.05}
          metalness={0.1}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
          transmission={0.9} // High transmission for high-end glass look
          thickness={1.5}
          ior={1.6}
        />
      </mesh>

      {/* Inner Glowing Point */}
      <mesh scale={0.15}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshBasicMaterial color="#38bdf8" />
      </mesh>

      {/* Extra floating nodes */}
      <mesh position={[0.9, 0.9, 0]} scale={0.08}>
        <sphereGeometry />
        <meshBasicMaterial color="#06b6d4" />
      </mesh>
      <mesh position={[-0.9, -0.9, 0]} scale={0.08}>
        <sphereGeometry />
        <meshBasicMaterial color="#0ea5e9" />
      </mesh>
    </group>
  );
}

// 3D organic Marketing Services Mesh (Organic violet torus/sphere with fluid distortion)
function MarketingMesh({ active, onClick, hover, setHover }: { active: boolean; onClick: () => void; hover: boolean; setHover: (h: boolean) => void }) {
  const meshRef = useRef<THREE.Group>(null);
  const sphereRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = -t * 0.3;
      meshRef.current.rotation.z = Math.sin(t * 0.15) * 0.1;
      
      // Cursor magnetic tracking when hovered
      if (hover && !active) {
        const mouseX = state.pointer.x * 0.5;
        const mouseY = state.pointer.y * 0.5;
        meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, mouseX * 1.5, 0.1);
        meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, -mouseY * 1.5, 0.1);
      }
    }
  });

  const scale = active ? 2.5 : hover ? 1.4 : 1.1;

  return (
    <group
      ref={meshRef}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onPointerOver={() => setHover(true)}
      onPointerOut={() => setHover(false)}
      position={active ? [0, 0.5, 2] : [2.5, 0, 0]}
      scale={scale}
    >
      {/* Fluid organic sphere using MeshDistortMaterial */}
      <mesh ref={sphereRef} scale={0.9}>
        <sphereGeometry args={[1, 64, 64]} />
        <MeshDistortMaterial
          color="#8b5cf6"
          emissive="#7c3aed"
          emissiveIntensity={0.5}
          roughness={0.1}
          metalness={0.2}
          distort={0.4} // Adds organic wobbly movement
          speed={3}
          clearcoat={1.0}
          transmission={0.85}
          thickness={1.2}
        />
      </mesh>

      {/* Floating Saturn-like Ring */}
      <mesh rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[1.5, 0.03, 8, 48]} />
        <meshPhysicalMaterial
          color="#a78bfa"
          emissive="#8b5cf6"
          emissiveIntensity={1.0}
          transparent
          opacity={0.7}
        />
      </mesh>
    </group>
  );
}

// Camera dynamic controller based on active mesh
function SceneController({ activeCategory }: { activeCategory: 'software' | 'marketing' | null }) {
  useFrame((state) => {
    // Smooth camera interpolation
    let targetZ = 7;
    const targetY = 0;
    let targetX = 0;

    if (activeCategory === 'software') {
      targetZ = 4.5;
      targetX = -2.5; // Zoom into left mesh position
    } else if (activeCategory === 'marketing') {
      targetZ = 4.5;
      targetX = 2.5;  // Zoom into right mesh position
    }

    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, 0.08);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.08);
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.08);
  });

  return null;
}

interface Hero3DProps {
  activeCategory: 'software' | 'marketing' | null;
  setActiveCategory: (cat: 'software' | 'marketing' | null) => void;
}

export function Hero3D({ activeCategory, setActiveCategory }: Hero3DProps) {
  const [hoverLeft, setHoverLeft] = useState(false);
  const [hoverRight, setHoverRight] = useState(false);

  return (
    <div className="relative w-full min-h-screen bg-background flex flex-col justify-between overflow-hidden">
      {/* 3D Canvas Background Container */}
      <div className="absolute inset-0 z-0 w-full h-full">
        <Canvas camera={{ position: [0, 0, 7], fov: 45 }} shadows>
          <ambientLight intensity={0.4} />
          <pointLight position={[10, 10, 10]} intensity={1.5} color="#ffffff" castShadow />
          <directionalLight position={[-10, 10, 5]} intensity={1.0} color="#06b6d4" />
          <directionalLight position={[10, -10, 5]} intensity={0.8} color="#8b5cf6" />
          
          <Suspense fallback={null}>
            {/* Render meshes unless the other mesh is expanded */}
            {activeCategory !== 'marketing' && (
              <SoftwareMesh
                active={activeCategory === 'software'}
                onClick={() => setActiveCategory('software')}
                hover={hoverLeft}
                setHover={setHoverLeft}
              />
            )}
            {activeCategory !== 'software' && (
              <MarketingMesh
                active={activeCategory === 'marketing'}
                onClick={() => setActiveCategory('marketing')}
                hover={hoverRight}
                setHover={setHoverRight}
              />
            )}
            
            <SceneController activeCategory={activeCategory} />
            <ContactShadows position={[0, -2.5, 0]} opacity={0.4} scale={10} blur={2.5} far={4} />
          </Suspense>
          
          {/* Prevent rotation in active zoom state */}
          {!activeCategory && <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 2} minPolarAngle={Math.PI / 3} />}
        </Canvas>
      </div>

      {/* Grid Floor mask overlay */}
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-1"
        style={{ maskImage: 'radial-gradient(ellipse 60% 50% at 50% 50%, #000 40%, transparent 100%)' }}
      />

      {/* Ambient background glows */}
      <div className="absolute inset-0 pointer-events-none z-1">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-accent-cyan/5 rounded-full filter blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent-violet/5 rounded-full filter blur-[120px] animate-float" />
      </div>

      {/* Header and Title Overlays */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-32 text-center pointer-events-none select-none flex flex-col items-center">
        <AnimatePresence mode="wait">
          {!activeCategory && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center"
            >
              <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-5 py-2 mb-8 backdrop-blur-md">
                <span className="flex h-2 w-2 rounded-full bg-accent-cyan animate-pulse" />
                <span className="text-xs font-bold text-accent-cyan uppercase tracking-[0.2em] font-sans">Strictly Healthcare Tech & Marketing</span>
              </div>
              <h1 className="text-4xl sm:text-6xl md:text-8xl font-nevera font-bold tracking-tight leading-[1.0] mb-6 text-white text-center">
                Magnum<span className="text-gradient">Kare</span>
              </h1>
              <p className="max-w-xl text-white/50 text-base md:text-lg font-sans font-medium mb-12">
                Engineering next-generation healthcare platforms & clinical patient acquisition engines with high-end premium aesthetics.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom HTML Navigation / Cards Overlay */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pb-20 grid grid-cols-1 md:grid-cols-2 gap-8 pointer-events-none">
        
        {/* Left Card: Software Products */}
        <AnimatePresence>
          {activeCategory !== 'marketing' && (
            <motion.div
              layoutId="software-card"
              onClick={() => setActiveCategory('software')}
              onMouseEnter={() => setHoverLeft(true)}
              onMouseLeave={() => setHoverLeft(false)}
              className={`p-8 rounded-3xl glass-panel border transition-all duration-500 cursor-pointer pointer-events-auto flex flex-col justify-between h-72 md:h-80 ${
                activeCategory === 'software'
                  ? 'border-accent-cyan bg-accent-cyan/10 col-span-2 h-[20rem] md:h-[22rem]'
                  : hoverLeft
                  ? 'border-accent-cyan/40 bg-white/[0.03] translate-y-[-8px]'
                  : 'border-white/5 bg-white/[0.01]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-accent-cyan uppercase tracking-[0.25em] font-sans">01 / TECH DIVISION</span>
                  {activeCategory === 'software' && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveCategory(null);
                      }}
                      className="px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-xs font-semibold text-white pointer-events-auto transition-colors font-sans"
                    >
                      ← Back to Overview
                    </button>
                  )}
                </div>
                <h2 className="text-2xl sm:text-4xl font-nevera font-bold text-white mb-3">
                  Clinical Software Products
                </h2>
                <p className="text-white/50 text-sm md:text-base font-sans max-w-lg">
                  Next-generation EMRs, simplified pharmacy systems, and cloud-native Hospital ERP architectures designed with zero-learning curves.
                </p>
              </div>

              {!activeCategory && (
                <div className="flex items-center space-x-2 text-accent-cyan text-sm font-bold font-sans">
                  <span>Explore Software Solutions</span>
                  <motion.span animate={{ x: hoverLeft ? 5 : 0 }} className="text-lg">⟶</motion.span>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Right Card: Digital Marketing */}
        <AnimatePresence>
          {activeCategory !== 'software' && (
            <motion.div
              layoutId="marketing-card"
              onClick={() => setActiveCategory('marketing')}
              onMouseEnter={() => setHoverRight(true)}
              onMouseLeave={() => setHoverRight(false)}
              className={`p-8 rounded-3xl glass-panel border transition-all duration-500 cursor-pointer pointer-events-auto flex flex-col justify-between h-72 md:h-80 ${
                activeCategory === 'marketing'
                  ? 'border-accent-violet bg-accent-violet/10 col-span-2 h-[20rem] md:h-[22rem]'
                  : hoverRight
                  ? 'border-accent-violet/40 bg-white/[0.03] translate-y-[-8px]'
                  : 'border-white/5 bg-white/[0.01]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-accent-violet uppercase tracking-[0.25em] font-sans">02 / MARKETING DIVISION</span>
                  {activeCategory === 'marketing' && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveCategory(null);
                      }}
                      className="px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-xs font-semibold text-white pointer-events-auto transition-colors font-sans"
                    >
                      ← Back to Overview
                    </button>
                  )}
                </div>
                <h2 className="text-2xl sm:text-4xl font-nevera font-bold text-white mb-3">
                  Healthcare Marketing
                </h2>
                <p className="text-white/50 text-sm md:text-base font-sans max-w-lg">
                  Intent-driven Patient Acquisition funnels, Geo-specific Medical SEO (GEO), and compliance-secure clinical branding strategies.
                </p>
              </div>

              {!activeCategory && (
                <div className="flex items-center space-x-2 text-accent-violet text-sm font-bold font-sans">
                  <span>Explore Growth Solutions</span>
                  <motion.span animate={{ x: hoverRight ? 5 : 0 }} className="text-lg">⟶</motion.span>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
