"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import type { AppPhase, Kwami } from "@/types/miraculous";

export interface MiracleBoxSceneProps {
  phase: AppPhase;
  activeKwami: Kwami;
  progress: number; // 0 to 1
  isGimmi: boolean;
}

const ZODIAC_COUNT = 12;

/**
 * Smooth camera choreographer that shifts angles organically across
 * Landing -> Box Opening -> Quiz Sanctuary -> Dramatic Kwami Reveal.
 */
function CameraRig({
  phase,
  progress,
}: {
  phase: AppPhase;
  progress: number;
}) {
  const { camera } = useThree();
  const targetPos = useMemo(() => new THREE.Vector3(), []);
  const lookAtTarget = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const smooth = Math.min(1, delta * 2.4);

    if (phase === "landing") {
      targetPos.set(Math.sin(t * 0.2) * 0.6, 2.35, 6.2);
      lookAtTarget.set(0, 0.1, 0);
    } else if (phase === "opening") {
      targetPos.set(0, 3.1, 4.7);
      lookAtTarget.set(0, 0.5, 0);
    } else if (phase === "quiz") {
      // Gently orbit angle based on quiz Act progress
      const angle = progress * Math.PI * 0.75 - 0.35;
      targetPos.set(Math.sin(angle) * 2.4, 2.6 + Math.sin(t * 0.3) * 0.15, 6.8);
      lookAtTarget.set(0, 0.15, 0);
    } else if (phase === "revealing") {
      targetPos.set(Math.sin(t * 1.4) * 0.4, 1.5, 4.4);
      lookAtTarget.set(0, 0.8, 0);
    } else {
      // Results sanctuary showcase
      targetPos.set(Math.sin(t * 0.25) * 1.2, 1.85, 5.6);
      lookAtTarget.set(0, 0.85, 0);
    }

    camera.position.lerp(targetPos, smooth);
    camera.lookAt(lookAtTarget);
  });

  return null;
}

/**
 * Spiraling mystical energy particle field whose colors smoothly shift
 * to the currently dominant Kwami's canon palette.
 */
function KwamiEnergyParticles({
  primaryHex,
  accentHex,
  phase,
  isGimmi,
}: {
  primaryHex: string;
  accentHex: string;
  phase: AppPhase;
  isGimmi: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.PointsMaterial>(null);
  const targetColor = useMemo(() => new THREE.Color(primaryHex), [primaryHex]);
  const accentColor = useMemo(() => new THREE.Color(accentHex), [accentHex]);

  const count = 360;

  const { positions, baseRadii, angles, heights, speeds } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const rad = new Float32Array(count);
    const ang = new Float32Array(count);
    const hgt = new Float32Array(count);
    const spd = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      // Deterministic golden-ratio spiral distribution
      const frac = i / count;
      const r = 1.3 + (i % 19) * 0.26;
      const a = frac * Math.PI * 24;
      const y = (frac - 0.5) * 6.0;

      rad[i] = r;
      ang[i] = a;
      hgt[i] = y;
      spd[i] = 0.25 + (i % 7) * 0.08;

      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(a) * r;
    }

    return {
      positions: pos,
      baseRadii: rad,
      angles: ang,
      heights: hgt,
      speeds: spd,
    };
  }, []);

  useFrame((state, delta) => {
    if (!pointsRef.current || !materialRef.current) return;
    const t = state.clock.elapsedTime;
    const posAttr = pointsRef.current.geometry.attributes
      .position as THREE.BufferAttribute;

    const burstMultiplier =
      phase === "opening"
        ? 1.35
        : phase === "revealing"
          ? 1.75
          : phase === "results"
            ? 1.15
            : 1.0;

    const spinMultiplier =
      phase === "revealing" ? 2.4 : phase === "opening" ? 1.8 : 0.7;

    for (let i = 0; i < count; i++) {
      const a = angles[i] + t * speeds[i] * spinMultiplier;
      const r =
        baseRadii[i] * burstMultiplier + Math.sin(t * 1.2 + i * 0.3) * 0.14;
      const y =
        ((heights[i] + t * (0.28 + (i % 5) * 0.05) + 3.2) % 6.4) - 3.0;

      posAttr.setXYZ(i, Math.cos(a) * r, y, Math.sin(a) * r);
    }
    posAttr.needsUpdate = true;

    const desired = isGimmi
      ? targetColor.clone().lerp(accentColor, (Math.sin(t * 2.0) + 1) * 0.5)
      : targetColor;
    materialRef.current.color.lerp(desired, Math.min(1, delta * 3.0));
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        ref={materialRef}
        size={0.075}
        color={primaryHex}
        transparent
        opacity={0.85}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/**
 * The Octagonal 3D Chinese Miracle Box with red-and-gold lacquer shaders,
 * animated lid + radial zodiac drawers, glowing zodiac runes, and the
 * revealed 3D Miraculous Energy Orb / Cosmic Fusion core.
 */
function MiracleBoxCenterpiece({
  phase,
  activeKwami,
  isGimmi,
}: {
  phase: AppPhase;
  activeKwami: Kwami;
  isGimmi: boolean;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const lidRef = useRef<THREE.Group>(null);
  const drawersRef = useRef<THREE.Group>(null);
  const orbGroupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const coreMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const coreLightRef = useRef<THREE.PointLight>(null);

  const primaryColor = useMemo(
    () => new THREE.Color(activeKwami.colors.primary),
    [activeKwami.colors.primary]
  );
  const secondaryColor = useMemo(
    () => new THREE.Color(activeKwami.colors.secondary),
    [activeKwami.colors.secondary]
  );
  const glowColor = useMemo(
    () => new THREE.Color(activeKwami.colors.glow),
    [activeKwami.colors.glow]
  );

  // Octagonal corner rib angles
  const cornerAngles = useMemo(
    () => Array.from({ length: 8 }, (_, i) => (i * Math.PI) / 4 + Math.PI / 8),
    []
  );

  const zodiacAngles = useMemo(
    () => Array.from({ length: ZODIAC_COUNT }, (_, i) => (i * Math.PI * 2) / ZODIAC_COUNT),
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const smooth = Math.min(1, delta * 3.2);

    if (rootRef.current) {
      const rotSpeed =
        phase === "revealing"
          ? 1.15
          : phase === "opening"
            ? 0.75
            : phase === "landing"
              ? 0.28
              : 0.16;
      rootRef.current.rotation.y += delta * rotSpeed;
    }

    // Lid opening height & rotation
    const isOpen = phase !== "landing";
    if (lidRef.current) {
      const targetY =
        phase === "landing"
          ? 0.62
          : phase === "opening"
            ? 2.1
            : phase === "quiz"
              ? 1.85
              : 2.65;
      const targetScale = phase === "results" || phase === "revealing" ? 0.55 : 1.0;
      lidRef.current.position.y = THREE.MathUtils.lerp(
        lidRef.current.position.y,
        targetY,
        smooth
      );
      lidRef.current.scale.setScalar(
        THREE.MathUtils.lerp(lidRef.current.scale.x, targetScale, smooth)
      );
      lidRef.current.rotation.y = THREE.MathUtils.lerp(
        lidRef.current.rotation.y,
        isOpen ? Math.PI / 4 : 0,
        smooth
      );
    }

    // Radial zodiac drawers expanding out when opened
    if (drawersRef.current) {
      const targetExpand =
        phase === "landing" ? 1.0 : phase === "opening" ? 1.24 : 1.18;
      drawersRef.current.scale.x = THREE.MathUtils.lerp(
        drawersRef.current.scale.x,
        targetExpand,
        smooth
      );
      drawersRef.current.scale.z = THREE.MathUtils.lerp(
        drawersRef.current.scale.z,
        targetExpand,
        smooth
      );
    }

    // Floating Kwami Energy Orb / Emblem
    if (orbGroupRef.current) {
      const targetOrbY =
        phase === "landing"
          ? 0.15
          : phase === "opening"
            ? 1.05
            : phase === "quiz"
              ? 0.95
              : 1.35;
      const targetOrbScale =
        phase === "landing"
          ? 0.28
          : phase === "quiz"
            ? 0.68
            : phase === "revealing"
              ? 1.22
              : 1.05;

      orbGroupRef.current.position.y = THREE.MathUtils.lerp(
        orbGroupRef.current.position.y,
        targetOrbY + Math.sin(t * 2.1) * 0.08,
        smooth
      );
      const nextScale = THREE.MathUtils.lerp(
        orbGroupRef.current.scale.x,
        targetOrbScale,
        smooth
      );
      orbGroupRef.current.scale.setScalar(nextScale);
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = t * 0.9;
      ring1Ref.current.rotation.y = t * 0.55;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = -t * 0.65;
      ring2Ref.current.rotation.z = t * 0.85;
    }

    if (coreMatRef.current) {
      const liveColor = isGimmi
        ? primaryColor
            .clone()
            .lerp(secondaryColor, (Math.sin(t * 2.6) + 1) * 0.5)
        : primaryColor;
      coreMatRef.current.color.lerp(liveColor, smooth);
      coreMatRef.current.emissive.lerp(glowColor, smooth);
    }

    if (coreLightRef.current) {
      coreLightRef.current.color.lerp(glowColor, smooth);
      const targetIntensity =
        phase === "revealing"
          ? 9.5
          : phase === "results"
            ? 6.2
            : phase === "opening"
              ? 7.0
              : 3.4;
      coreLightRef.current.intensity = THREE.MathUtils.lerp(
        coreLightRef.current.intensity,
        targetIntensity,
        smooth
      );
    }
  });

  return (
    <Float
      speed={phase === "landing" ? 1.8 : 1.1}
      rotationIntensity={phase === "landing" ? 0.16 : 0.05}
      floatIntensity={0.32}
    >
      <group ref={rootRef} position={[0, -0.35, 0]}>
        {/* ===== OCTAGONAL MIRACLE BOX BASE ===== */}
        <mesh castShadow receiveShadow position={[0, 0, 0]}>
          <cylinderGeometry args={[1.65, 1.78, 1.12, 8]} />
          <meshPhysicalMaterial
            color="#170B12"
            roughness={0.18}
            metalness={0.25}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>

        {/* Crimson Lacquer Inner Rim Collar */}
        <mesh position={[0, 0.52, 0]}>
          <cylinderGeometry args={[1.56, 1.62, 0.16, 8]} />
          <meshPhysicalMaterial
            color="#8F0E22"
            roughness={0.16}
            metalness={0.22}
            clearcoat={1}
            clearcoatRoughness={0.12}
          />
        </mesh>

        {/* Gold Base & Top Trim Rings */}
        <mesh position={[0, -0.54, 0]}>
          <cylinderGeometry args={[1.82, 1.84, 0.09, 8]} />
          <meshStandardMaterial
            color="#D4AF37"
            metalness={0.88}
            roughness={0.22}
          />
        </mesh>
        <mesh position={[0, 0.56, 0]}>
          <cylinderGeometry args={[1.69, 1.69, 0.07, 8]} />
          <meshStandardMaterial
            color="#E5C158"
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>

        {/* 8 Gold Corner Filigree Pillars */}
        {cornerAngles.map((ang, idx) => (
          <mesh
            key={idx}
            position={[Math.cos(ang) * 1.69, 0, Math.sin(ang) * 1.69]}
            rotation={[0, -ang, 0]}
          >
            <boxGeometry args={[0.09, 1.14, 0.09]} />
            <meshStandardMaterial
              color="#D4AF37"
              metalness={0.92}
              roughness={0.18}
            />
          </mesh>
        ))}

        {/* ===== RADIAL ZODIAC DRAWER RING (12 GLOWING RUNES) ===== */}
        <group ref={drawersRef} position={[0, 0.02, 0]}>
          {zodiacAngles.map((ang, idx) => {
            const r = 1.66;
            return (
              <group
                key={idx}
                position={[Math.cos(ang) * r, 0, Math.sin(ang) * r]}
                rotation={[0, -ang + Math.PI / 2, 0]}
              >
                {/* Crimson lacquered drawer face */}
                <mesh>
                  <boxGeometry args={[0.42, 0.44, 0.14]} />
                  <meshPhysicalMaterial
                    color="#7A0C1D"
                    roughness={0.2}
                    metalness={0.2}
                    clearcoat={0.9}
                  />
                </mesh>
                {/* Glowing Zodiac Rune Sigil */}
                <mesh position={[0, 0, 0.08]}>
                  <octahedronGeometry args={[0.085, 0]} />
                  <meshStandardMaterial
                    color="#FFE082"
                    emissive={activeKwami.colors.accent}
                    emissiveIntensity={1.6}
                    metalness={0.5}
                    roughness={0.2}
                  />
                </mesh>
              </group>
            );
          })}
        </group>

        {/* ===== ANIMATED OCTAGONAL MIRACLE BOX LID ===== */}
        <group ref={lidRef} position={[0, 0.62, 0]}>
          {/* Outer Lacquer Dome Lid */}
          <mesh position={[0, 0.14, 0]}>
            <cylinderGeometry args={[1.42, 1.68, 0.28, 8]} />
            <meshPhysicalMaterial
              color="#9B0F24"
              roughness={0.15}
              metalness={0.2}
              clearcoat={1}
              clearcoatRoughness={0.08}
            />
          </mesh>
          {/* Gold Guardian Crest on Lid Top */}
          <mesh position={[0, 0.3, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.48, 0.66, 8]} />
            <meshStandardMaterial
              color="#F5D061"
              emissive="#D4AF37"
              emissiveIntensity={0.45}
              metalness={0.9}
              roughness={0.18}
              side={THREE.DoubleSide}
            />
          </mesh>
          {/* Yin-Yang Center Gem on Lid */}
          <mesh position={[0, 0.31, 0]}>
            <cylinderGeometry args={[0.38, 0.42, 0.06, 24]} />
            <meshStandardMaterial
              color="#1A0E16"
              emissive="#E61E3A"
              emissiveIntensity={0.4}
              metalness={0.7}
              roughness={0.2}
            />
          </mesh>
        </group>

        {/* ===== INNER RADIANT KWAMI ENERGY ORB / EMBLEM ===== */}
        <group ref={orbGroupRef} position={[0, 0.15, 0]}>
          <pointLight
            ref={coreLightRef}
            color={activeKwami.colors.glow}
            intensity={4}
            distance={12}
          />

          {/* Primary Energy Core */}
          <mesh>
            <icosahedronGeometry args={[0.52, 4]} />
            <meshStandardMaterial
              ref={coreMatRef}
              color={activeKwami.colors.primary}
              emissive={activeKwami.colors.glow}
              emissiveIntensity={1.65}
              roughness={0.12}
              metalness={0.35}
            />
          </mesh>

          {/* Cosmic Fusion Twin Orbiting Cores for Gimmi */}
          {isGimmi && (
            <>
              <mesh position={[-0.65, 0.12, 0]}>
                <sphereGeometry args={[0.2, 24, 24]} />
                <meshStandardMaterial
                  color="#FF2E63"
                  emissive="#FF2E63"
                  emissiveIntensity={2.2}
                />
              </mesh>
              <mesh position={[0.65, -0.12, 0]}>
                <sphereGeometry args={[0.2, 24, 24]} />
                <meshStandardMaterial
                  color="#08D9D6"
                  emissive="#08D9D6"
                  emissiveIntensity={2.2}
                />
              </mesh>
            </>
          )}

          {/* Dual Spinning Gold Astrolabe Rings */}
          <mesh ref={ring1Ref}>
            <torusGeometry args={[0.88, 0.028, 16, 64]} />
            <meshStandardMaterial
              color="#F5D061"
              emissive="#D4AF37"
              emissiveIntensity={0.7}
              metalness={0.95}
              roughness={0.15}
            />
          </mesh>
          <mesh ref={ring2Ref}>
            <torusGeometry args={[1.1, 0.02, 16, 64]} />
            <meshStandardMaterial
              color={activeKwami.colors.accent}
              emissive={activeKwami.colors.glow}
              emissiveIntensity={0.85}
              metalness={0.85}
              roughness={0.2}
            />
          </mesh>
        </group>

        {/* Subtle Sanctuary Pedestal Halo on Floor */}
        <mesh position={[0, -0.68, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.95, 2.35, 8]} />
          <meshBasicMaterial
            color="#D4AF37"
            transparent
            opacity={0.28}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
    </Float>
  );
}

/**
 * Dynamic ambient sanctuary lighting smoothly transitioning with Kwami resonance.
 */
function SanctuaryLights({
  primaryHex,
  accentHex,
}: {
  primaryHex: string;
  accentHex: string;
}) {
  const keyLightRef = useRef<THREE.SpotLight>(null);
  const rimLightRef = useRef<THREE.PointLight>(null);
  const targetKey = useMemo(() => new THREE.Color(primaryHex), [primaryHex]);
  const targetRim = useMemo(() => new THREE.Color(accentHex), [accentHex]);

  useFrame((_, delta) => {
    const smooth = Math.min(1, delta * 2.5);
    if (keyLightRef.current) {
      keyLightRef.current.color.lerp(targetKey, smooth);
    }
    if (rimLightRef.current) {
      rimLightRef.current.color.lerp(targetRim, smooth);
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} color="#FFF3DC" />
      <directionalLight
        position={[4, 7, 5]}
        intensity={1.35}
        color="#FFE4B5"
      />
      <spotLight
        ref={keyLightRef}
        position={[-4, 5, 4]}
        angle={0.55}
        penumbra={0.8}
        intensity={2.4}
        color={primaryHex}
      />
      <pointLight
        ref={rimLightRef}
        position={[3.5, -1, -4]}
        intensity={2.2}
        color={accentHex}
      />
    </>
  );
}

export default function MiracleBoxScene({
  phase,
  activeKwami,
  progress,
  isGimmi,
}: MiracleBoxSceneProps) {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 2.35, 6.2], fov: 45, near: 0.1, far: 60 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <fog attach="fog" args={["#0A0612", 7, 22]} />
        <SanctuaryLights
          primaryHex={activeKwami.colors.primary}
          accentHex={activeKwami.colors.accent}
        />
        <CameraRig phase={phase} progress={progress} />
        <MiracleBoxCenterpiece
          phase={phase}
          activeKwami={activeKwami}
          isGimmi={isGimmi}
        />
        <KwamiEnergyParticles
          primaryHex={activeKwami.colors.primary}
          accentHex={activeKwami.colors.accent}
          phase={phase}
          isGimmi={isGimmi}
        />
        <Sparkles
          count={65}
          scale={9}
          size={2.2}
          speed={0.35}
          color={activeKwami.colors.accent}
          opacity={0.55}
        />
      </Canvas>
    </div>
  );
}
