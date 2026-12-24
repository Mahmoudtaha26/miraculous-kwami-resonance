"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { STANDARD_KWAMIS } from "@/data/kwamis";
import { soundEngine } from "@/lib/audio";
import type { AppPhase, Kwami } from "@/types/miraculous";

export interface MiracleBoxSceneProps {
  phase: AppPhase;
  activeKwami: Kwami;
  progress: number; // 0 to 1
  isGimmi: boolean;
  pulseKey: number;
  pulseColor: string;
  onWebGLError?: (msg: string) => void;
}

const ZODIAC_COUNT = 12;

/**
 * Tracks mouse pointer globally (even when hovering over translucent UI cards)
 * so camera parallax and orb interaction never stall behind foreground panels.
 */
function useGlobalPointer() {
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;
    };
    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  return pointerRef;
}

/**
 * Smooth camera rig with live mouse parallax across all phases so the
 * Miracle Box, golden zodiac rings, volumetric shafts, and 20 Kwami orbs
 * boldly frame the UI at all times.
 */
function CameraRig({
  phase,
  progress,
  globalPointer,
}: {
  phase: AppPhase;
  progress: number;
  globalPointer: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const { camera } = useThree();
  const targetPos = useMemo(() => new THREE.Vector3(), []);
  const lookAtTarget = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const smooth = Math.min(1, delta * 3.0);

    // Blend global pointer with R3F pointer for seamless parallax everywhere
    const mx = globalPointer.current.x || state.pointer.x;
    const my = globalPointer.current.y || state.pointer.y;

    const parallaxX = mx * 1.15;
    const parallaxY = my * 0.65;

    if (phase === "landing") {
      targetPos.set(
        Math.sin(t * 0.22) * 0.55 + parallaxX,
        2.15 + parallaxY,
        6.1
      );
      lookAtTarget.set(parallaxX * 0.15, 0.25, 0);
    } else if (phase === "opening") {
      targetPos.set(parallaxX * 0.6, 2.75 + parallaxY * 0.4, 4.9);
      lookAtTarget.set(0, 0.55, 0);
    } else if (phase === "quiz") {
      const actSwing = Math.sin(progress * Math.PI * 2) * 0.9;
      targetPos.set(
        actSwing + parallaxX * 1.25,
        2.1 + Math.sin(t * 0.35) * 0.16 + parallaxY * 0.75,
        6.35
      );
      lookAtTarget.set(parallaxX * 0.18, 0.25, 0);
    } else if (phase === "revealing") {
      targetPos.set(Math.sin(t * 1.6) * 0.45, 1.55, 4.5);
      lookAtTarget.set(0, 0.75, 0);
    } else {
      targetPos.set(
        Math.sin(t * 0.25) * 0.9 + parallaxX * 1.0,
        1.95 + parallaxY * 0.6,
        5.8
      );
      lookAtTarget.set(0, 0.65, 0);
    }

    camera.position.lerp(targetPos, smooth);
    camera.lookAt(lookAtTarget);
  });

  return null;
}

/**
 * Dramatic expanding 3D shockwave ring & flash triggered whenever the user
 * chooses an answer (A/B/C/D) or advances to the next question.
 */
function AnswerShockwave({
  pulseKey,
  pulseColor,
}: {
  pulseKey: number;
  pulseColor: string;
}) {
  const ringRef = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const flashLightRef = useRef<THREE.PointLight>(null);
  const mat1Ref = useRef<THREE.MeshBasicMaterial>(null);
  const mat2Ref = useRef<THREE.MeshBasicMaterial>(null);
  const progressRef = useRef(1);
  const lastKeyRef = useRef(pulseKey);

  useEffect(() => {
    if (pulseKey !== lastKeyRef.current) {
      lastKeyRef.current = pulseKey;
      progressRef.current = 0;
    }
  }, [pulseKey]);

  useFrame((_, delta) => {
    if (progressRef.current < 1) {
      progressRef.current = Math.min(1, progressRef.current + delta * 1.35);
    }
    const p = progressRef.current;
    const eased = 1 - Math.pow(1 - p, 3);
    const fade = p < 1 ? Math.pow(1 - p, 1.6) : 0;

    if (ringRef.current && mat1Ref.current) {
      const s = 0.6 + eased * 8.2;
      ringRef.current.scale.set(s, s, 1);
      mat1Ref.current.opacity = fade * 0.92;
      mat1Ref.current.color.set(pulseColor);
    }
    if (ring2Ref.current && mat2Ref.current) {
      const s2 = 0.4 + eased * 6.0;
      ring2Ref.current.scale.set(s2, s2, 1);
      mat2Ref.current.opacity = fade * 0.7;
      mat2Ref.current.color.set("#FFE082");
    }
    if (flashLightRef.current) {
      flashLightRef.current.intensity = fade * 16;
      flashLightRef.current.color.set(pulseColor);
    }
  });

  return (
    <group position={[0, 0.35, 0]}>
      <pointLight
        ref={flashLightRef}
        color={pulseColor}
        intensity={0}
        distance={18}
      />
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.88, 1.05, 64]} />
        <meshBasicMaterial
          ref={mat1Ref}
          color={pulseColor}
          transparent
          opacity={0}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh ref={ring2Ref} rotation={[Math.PI / 3, 0, 0]}>
        <ringGeometry args={[0.92, 1.03, 64]} />
        <meshBasicMaterial
          ref={mat2Ref}
          color="#FFE082"
          transparent
          opacity={0}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

/**
 * Generates a soft radial glowing orb texture for smooth round stardust particles
 * (eliminating default square WebGL point sprites).
 */
function useGlowParticleTexture() {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, "rgba(255,255,255,1)");
      grad.addColorStop(0.35, "rgba(255,245,220,0.85)");
      grad.addColorStop(0.7, "rgba(255,220,180,0.22)");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 64, 64);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);
}

/**
 * Generates a soft feathered vertical gradient texture for cinematic volumetric light shafts.
 */
function useBeamAlphaTexture() {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const grad = ctx.createLinearGradient(0, 0, 0, 256);
      grad.addColorStop(0, "rgba(255,255,255,0)");
      grad.addColorStop(0.25, "rgba(255,255,255,0.45)");
      grad.addColorStop(0.75, "rgba(255,255,255,0.85)");
      grad.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 64, 256);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);
}

/**
 * Volumetric Parisian Guardian temple light shafts rising from the Miracle Box
 * and angled celestial beams framing the sanctuary.
 */
function VolumetricTempleBeams({
  primaryHex,
  accentHex,
  phase,
}: {
  primaryHex: string;
  accentHex: string;
  phase: AppPhase;
}) {
  const coreBeamRef = useRef<THREE.Mesh>(null);
  const beamMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const leftMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const rightMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const targetPrimary = useMemo(() => new THREE.Color(primaryHex), [primaryHex]);
  const targetAccent = useMemo(() => new THREE.Color(accentHex), [accentHex]);
  const beamAlpha = useBeamAlphaTexture();

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const smooth = Math.min(1, delta * 2.5);
    const pulse = 0.85 + Math.sin(t * 1.8) * 0.15;
    const openBoost = phase === "landing" ? 0.55 : phase === "revealing" ? 1.5 : 1.0;

    if (coreBeamRef.current) {
      coreBeamRef.current.rotation.y = t * 0.25;
    }
    if (beamMatRef.current) {
      beamMatRef.current.color.lerp(targetPrimary, smooth);
      beamMatRef.current.opacity = 0.16 * pulse * openBoost;
    }
    if (leftMatRef.current) {
      leftMatRef.current.color.lerp(targetAccent, smooth);
      leftMatRef.current.opacity = 0.11 * pulse;
    }
    if (rightMatRef.current) {
      rightMatRef.current.color.lerp(targetPrimary, smooth);
      rightMatRef.current.opacity = 0.11 * pulse;
    }
  });

  return (
    <group>
      {/* Central Rising Energy Pillar */}
      <mesh ref={coreBeamRef} position={[0, 3.2, 0]}>
        <cylinderGeometry args={[2.4, 0.55, 7.6, 32, 1, true]} />
        <meshBasicMaterial
          ref={beamMatRef}
          color={primaryHex}
          alphaMap={beamAlpha}
          transparent
          opacity={0.22}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Left Angled Temple God-Ray */}
      <mesh position={[-4.2, 2.2, -2.5]} rotation={[0, 0, -0.38]}>
        <coneGeometry args={[2.1, 10, 24, 1, true]} />
        <meshBasicMaterial
          ref={leftMatRef}
          color={accentHex}
          alphaMap={beamAlpha}
          transparent
          opacity={0.14}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Right Angled Temple God-Ray */}
      <mesh position={[4.2, 2.2, -2.5]} rotation={[0, 0, 0.38]}>
        <coneGeometry args={[2.1, 10, 24, 1, true]} />
        <meshBasicMaterial
          ref={rightMatRef}
          color={primaryHex}
          alphaMap={beamAlpha}
          transparent
          opacity={0.14}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

/**
 * 20 Colored Orbiting Kwami Energy Orbs (representing every standard canon Kwami)
 * arranged in a wide constellation framing the UI cards, with mouse attraction,
 * hover glow, and spatial pentatonic chimes.
 */
function OrbitingKwamiOrbs({
  activeKwamiId,
  globalPointer,
  phase,
  pulseKey,
}: {
  activeKwamiId: string;
  globalPointer: React.MutableRefObject<{ x: number; y: number }>;
  phase: AppPhase;
  pulseKey: number;
}) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const meshRefs = useRef<(THREE.Group | null)[]>([]);
  const pulseTimerRef = useRef(0);
  const lastPulseRef = useRef(pulseKey);

  useEffect(() => {
    if (pulseKey !== lastPulseRef.current) {
      lastPulseRef.current = pulseKey;
      pulseTimerRef.current = 1.0;
    }
  }, [pulseKey]);

  const orbConfigs = useMemo(() => {
    return STANDARD_KWAMIS.map((kwami, i) => {
      const goldenAngle = i * 2.39996;
      const tierRadius = i < 7 ? 3.25 + (i % 3) * 0.48 : 4.25 + (i % 4) * 0.42;
      const baseY = ((i % 7) - 3) * 0.58 + (i % 2 === 0 ? 0.35 : -0.15);
      const speed = (i % 2 === 0 ? 1 : -1) * (0.14 + (i % 5) * 0.032);
      const size = i < 7 ? 0.165 : 0.135;
      return { kwami, goldenAngle, tierRadius, baseY, speed, size };
    });
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (pulseTimerRef.current > 0) {
      pulseTimerRef.current = Math.max(0, pulseTimerRef.current - delta * 1.4);
    }

    const mx = globalPointer.current.x * 4.5;
    const my = globalPointer.current.y * 2.8;
    const spreadBoost = phase === "revealing" ? 1.25 : 1.0;
    const surge = 1 + pulseTimerRef.current * 0.32;

    orbConfigs.forEach((cfg, i) => {
      const grp = meshRefs.current[i];
      if (!grp) return;

      const angle = cfg.goldenAngle + t * cfg.speed;
      const r = cfg.tierRadius * spreadBoost * surge;
      let targetX = Math.cos(angle) * r;
      let targetY = cfg.baseY + Math.sin(t * 1.1 + i) * 0.35;
      const targetZ = Math.sin(angle) * (r * 0.65) - 0.5;

      // Subtle cursor attraction/repulsion for nearby orbs
      const dx = mx - targetX;
      const dy = my - targetY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 2.6 && dist > 0.01) {
        const pull = (1 - dist / 2.6) * 0.65;
        targetX += dx * pull * 0.45;
        targetY += dy * pull * 0.45;
      }

      grp.position.x = THREE.MathUtils.lerp(grp.position.x, targetX, Math.min(1, delta * 4));
      grp.position.y = THREE.MathUtils.lerp(grp.position.y, targetY, Math.min(1, delta * 4));
      grp.position.z = THREE.MathUtils.lerp(grp.position.z, targetZ, Math.min(1, delta * 4));

      const isLeader = cfg.kwami.id === activeKwamiId;
      const isHovered = hoveredIdx === i;
      const desiredScale = isHovered ? 1.8 : isLeader ? 1.45 : 1.0;
      const nextS = THREE.MathUtils.lerp(grp.scale.x, desiredScale, Math.min(1, delta * 7));
      grp.scale.setScalar(nextS);
    });
  });

  return (
    <group>
      {orbConfigs.map((cfg, i) => {
        const isHovered = hoveredIdx === i;
        const isLeader = cfg.kwami.id === activeKwamiId;
        return (
          <group
            key={cfg.kwami.id}
            ref={(el) => {
              meshRefs.current[i] = el;
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHoveredIdx(i);
              const pan = Math.max(-1, Math.min(1, (e.point.x || 0) / 4));
              soundEngine.playOrbHoverChime(i, pan);
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              setHoveredIdx((prev) => (prev === i ? null : prev));
              document.body.style.cursor = "auto";
            }}
          >
            {/* Glowing Kwami Orb Core */}
            <mesh>
              <sphereGeometry args={[cfg.size, 20, 20]} />
              <meshStandardMaterial
                color={cfg.kwami.colors.primary}
                emissive={cfg.kwami.colors.glow}
                emissiveIntensity={isHovered ? 3.8 : isLeader ? 2.6 : 1.75}
                roughness={0.1}
                metalness={0.2}
              />
            </mesh>
            {/* Translucent Aura Halo */}
            <mesh>
              <sphereGeometry args={[cfg.size * 1.9, 16, 16]} />
              <meshBasicMaterial
                color={cfg.kwami.colors.accent}
                transparent
                opacity={isHovered ? 0.42 : isLeader ? 0.28 : 0.16}
                blending={THREE.AdditiveBlending}
                depthWrite={false}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

/**
 * Spiraling mystical energy particle field reacting to Kwami color & answer surges.
 */
function KwamiEnergyParticles({
  primaryHex,
  accentHex,
  phase,
  isGimmi,
  pulseKey,
}: {
  primaryHex: string;
  accentHex: string;
  phase: AppPhase;
  isGimmi: boolean;
  pulseKey: number;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.PointsMaterial>(null);
  const targetColor = useMemo(() => new THREE.Color(primaryHex), [primaryHex]);
  const accentColor = useMemo(() => new THREE.Color(accentHex), [accentHex]);
  const particleMap = useGlowParticleTexture();
  const surgeRef = useRef(0);
  const lastPulseRef = useRef(pulseKey);

  useEffect(() => {
    if (pulseKey !== lastPulseRef.current) {
      lastPulseRef.current = pulseKey;
      surgeRef.current = 1.0;
    }
  }, [pulseKey]);

  const count = 420;

  const { positions, baseRadii, angles, heights, speeds } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const rad = new Float32Array(count);
    const ang = new Float32Array(count);
    const hgt = new Float32Array(count);
    const spd = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const frac = i / count;
      const r = 1.6 + (i % 23) * 0.24;
      const a = frac * Math.PI * 26;
      const y = (frac - 0.5) * 6.8;

      rad[i] = r;
      ang[i] = a;
      hgt[i] = y;
      spd[i] = 0.22 + (i % 7) * 0.075;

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
    if (surgeRef.current > 0) {
      surgeRef.current = Math.max(0, surgeRef.current - delta * 1.5);
    }

    const posAttr = pointsRef.current.geometry.attributes
      .position as THREE.BufferAttribute;

    const burstMultiplier =
      (phase === "opening"
        ? 1.35
        : phase === "revealing"
          ? 1.65
          : phase === "results"
            ? 1.15
            : 1.05) +
      surgeRef.current * 0.45;

    const spinMultiplier =
      (phase === "revealing" ? 2.2 : phase === "opening" ? 1.7 : 0.65) +
      surgeRef.current * 1.2;

    for (let i = 0; i < count; i++) {
      const a = angles[i] + t * speeds[i] * spinMultiplier;
      const r =
        baseRadii[i] * burstMultiplier + Math.sin(t * 1.2 + i * 0.3) * 0.16;
      const y =
        ((heights[i] + t * (0.28 + (i % 5) * 0.05) + 3.5) % 7.0) - 3.3;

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
        map={particleMap}
        size={0.18}
        color={primaryHex}
        transparent
        opacity={0.95}
        alphaTest={0.01}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/**
 * Large, bright Octagonal 3D Chinese Miracle Box with red-and-gold lacquer shaders,
 * animated lid + radial zodiac drawers with interactive hover runes, floating golden
 * sanctuary zodiac rings, and the radiant 3D Kwami Energy Core.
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
  const outerZodiacRingRef = useRef<THREE.Group>(null);
  const outerTiltRingRef = useRef<THREE.Mesh>(null);
  const coreMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const coreLightRef = useRef<THREE.PointLight>(null);
  const [hoveredRune, setHoveredRune] = useState<number | null>(null);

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

  const cornerAngles = useMemo(
    () => Array.from({ length: 8 }, (_, i) => (i * Math.PI) / 4 + Math.PI / 8),
    []
  );

  const zodiacAngles = useMemo(
    () =>
      Array.from(
        { length: ZODIAC_COUNT },
        (_, i) => (i * Math.PI * 2) / ZODIAC_COUNT
      ),
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const smooth = Math.min(1, delta * 3.2);

    if (rootRef.current) {
      const rotSpeed =
        phase === "revealing"
          ? 1.05
          : phase === "opening"
            ? 0.72
            : phase === "landing"
              ? 0.28
              : 0.2;
      rootRef.current.rotation.y += delta * rotSpeed;

      const targetScale =
        phase === "landing" ? 1.24 : phase === "quiz" ? 1.15 : 1.18;
      rootRef.current.scale.setScalar(
        THREE.MathUtils.lerp(rootRef.current.scale.x, targetScale, smooth)
      );
    }

    const isOpen = phase !== "landing";
    if (lidRef.current) {
      const targetY =
        phase === "landing"
          ? 0.64
          : phase === "opening"
            ? 2.25
            : phase === "quiz"
              ? 2.05
              : 2.75;
      const targetScale =
        phase === "results" || phase === "revealing" ? 0.65 : 1.0;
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

    if (drawersRef.current) {
      const targetExpand =
        phase === "landing" ? 1.0 : phase === "opening" ? 1.26 : 1.2;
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

    if (orbGroupRef.current) {
      const targetOrbY =
        phase === "landing"
          ? 0.25
          : phase === "opening"
            ? 1.2
            : phase === "quiz"
              ? 1.15
              : 1.4;
      const targetOrbScale =
        phase === "landing"
          ? 0.45
          : phase === "quiz"
            ? 0.85
            : phase === "revealing"
              ? 1.3
              : 1.12;

      orbGroupRef.current.position.y = THREE.MathUtils.lerp(
        orbGroupRef.current.position.y,
        targetOrbY + Math.sin(t * 2.1) * 0.1,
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
    if (outerZodiacRingRef.current) {
      outerZodiacRingRef.current.rotation.y = -t * 0.25;
      outerZodiacRingRef.current.rotation.z = Math.sin(t * 0.4) * 0.12;
    }
    if (outerTiltRingRef.current) {
      outerTiltRingRef.current.rotation.x = Math.PI / 2.4 + Math.sin(t * 0.5) * 0.15;
      outerTiltRingRef.current.rotation.z = t * 0.18;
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
          ? 12.0
          : phase === "results"
            ? 8.5
            : phase === "opening"
              ? 9.0
              : 6.5;
      coreLightRef.current.intensity = THREE.MathUtils.lerp(
        coreLightRef.current.intensity,
        targetIntensity,
        smooth
      );
    }
  });

  return (
    <Float
      speed={phase === "landing" ? 1.8 : 1.2}
      rotationIntensity={phase === "landing" ? 0.14 : 0.06}
      floatIntensity={0.28}
    >
      <group ref={rootRef} position={[0, -0.35, 0]}>
        {/* ===== OCTAGONAL MIRACLE BOX BASE ===== */}
        <mesh castShadow receiveShadow position={[0, 0, 0]}>
          <cylinderGeometry args={[1.68, 1.82, 1.15, 8]} />
          <meshPhysicalMaterial
            color="#260A14"
            emissive="#4A0716"
            emissiveIntensity={0.35}
            roughness={0.16}
            metalness={0.3}
            clearcoat={1}
            clearcoatRoughness={0.08}
          />
        </mesh>

        {/* Crimson Lacquer Inner Rim Collar */}
        <mesh position={[0, 0.54, 0]}>
          <cylinderGeometry args={[1.6, 1.66, 0.18, 8]} />
          <meshPhysicalMaterial
            color="#B9122B"
            emissive="#6B0818"
            emissiveIntensity={0.45}
            roughness={0.15}
            metalness={0.22}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>

        {/* Gold Base & Top Trim Rings */}
        <mesh position={[0, -0.56, 0]}>
          <cylinderGeometry args={[1.86, 1.88, 0.11, 8]} />
          <meshStandardMaterial
            color="#F5D061"
            emissive="#B8860B"
            emissiveIntensity={0.45}
            metalness={0.88}
            roughness={0.18}
          />
        </mesh>
        <mesh position={[0, 0.59, 0]}>
          <cylinderGeometry args={[1.73, 1.73, 0.08, 8]} />
          <meshStandardMaterial
            color="#FFE082"
            emissive="#D4AF37"
            emissiveIntensity={0.55}
            metalness={0.9}
            roughness={0.16}
          />
        </mesh>

        {/* 8 Gold Corner Filigree Pillars */}
        {cornerAngles.map((ang, idx) => (
          <mesh
            key={idx}
            position={[Math.cos(ang) * 1.74, 0, Math.sin(ang) * 1.74]}
            rotation={[0, -ang, 0]}
          >
            <boxGeometry args={[0.11, 1.18, 0.11]} />
            <meshStandardMaterial
              color="#F5D061"
              emissive="#B8860B"
              emissiveIntensity={0.45}
              metalness={0.92}
              roughness={0.16}
            />
          </mesh>
        ))}

        {/* ===== RADIAL ZODIAC DRAWER RING (12 INTERACTIVE RUNES) ===== */}
        <group ref={drawersRef} position={[0, 0.02, 0]}>
          {zodiacAngles.map((ang, idx) => {
            const r = 1.7;
            const isHovered = hoveredRune === idx;
            return (
              <group
                key={idx}
                position={[Math.cos(ang) * r, 0, Math.sin(ang) * r]}
                rotation={[0, -ang + Math.PI / 2, 0]}
                onPointerOver={(e) => {
                  e.stopPropagation();
                  setHoveredRune(idx);
                  soundEngine.playOrbHoverChime(idx + 3);
                  document.body.style.cursor = "pointer";
                }}
                onPointerOut={() => {
                  setHoveredRune((prev) => (prev === idx ? null : prev));
                  document.body.style.cursor = "auto";
                }}
              >
                <mesh>
                  <boxGeometry args={[0.45, 0.48, 0.16]} />
                  <meshPhysicalMaterial
                    color="#9E1027"
                    emissive="#4A0714"
                    emissiveIntensity={isHovered ? 0.9 : 0.35}
                    roughness={0.18}
                    metalness={0.22}
                    clearcoat={0.95}
                  />
                </mesh>
                <mesh
                  position={[0, 0, 0.1]}
                  scale={isHovered ? 1.55 : 1.0}
                >
                  <octahedronGeometry args={[0.1, 0]} />
                  <meshStandardMaterial
                    color="#FFF3C4"
                    emissive={isHovered ? "#FFFFFF" : activeKwami.colors.accent}
                    emissiveIntensity={isHovered ? 3.8 : 2.1}
                    metalness={0.45}
                    roughness={0.15}
                  />
                </mesh>
              </group>
            );
          })}
        </group>

        {/* ===== ANIMATED OCTAGONAL MIRACLE BOX LID ===== */}
        <group ref={lidRef} position={[0, 0.64, 0]}>
          <mesh position={[0, 0.15, 0]}>
            <cylinderGeometry args={[1.46, 1.72, 0.3, 8]} />
            <meshPhysicalMaterial
              color="#B9122B"
              emissive="#580614"
              emissiveIntensity={0.45}
              roughness={0.14}
              metalness={0.22}
              clearcoat={1}
              clearcoatRoughness={0.08}
            />
          </mesh>
          <mesh position={[0, 0.32, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.5, 0.72, 8]} />
            <meshStandardMaterial
              color="#FFE082"
              emissive="#F5D061"
              emissiveIntensity={0.85}
              metalness={0.9}
              roughness={0.15}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh position={[0, 0.33, 0]}>
            <cylinderGeometry args={[0.4, 0.44, 0.07, 24]} />
            <meshStandardMaterial
              color="#1A0E16"
              emissive={activeKwami.colors.primary}
              emissiveIntensity={1.1}
              metalness={0.7}
              roughness={0.18}
            />
          </mesh>
        </group>

        {/* ===== WIDE FLOATING GOLDEN ZODIAC RINGS (FRAMING THE QUIZ CARD) ===== */}
        <group ref={outerZodiacRingRef} position={[0, 0.55, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[2.95, 0.036, 16, 96]} />
            <meshStandardMaterial
              color="#FFE082"
              emissive="#D4AF37"
              emissiveIntensity={1.25}
              metalness={0.92}
              roughness={0.15}
            />
          </mesh>
          {zodiacAngles.map((ang, idx) => (
            <mesh
              key={`outer-gem-${idx}`}
              position={[Math.cos(ang) * 2.95, 0, Math.sin(ang) * 2.95]}
            >
              <octahedronGeometry args={[0.09, 0]} />
              <meshStandardMaterial
                color="#FFF7D6"
                emissive={activeKwami.colors.glow}
                emissiveIntensity={2.2}
              />
            </mesh>
          ))}
        </group>

        <mesh ref={outerTiltRingRef} position={[0, 0.75, 0]}>
          <torusGeometry args={[3.55, 0.026, 16, 96]} />
          <meshStandardMaterial
            color={activeKwami.colors.accent}
            emissive={activeKwami.colors.glow}
            emissiveIntensity={1.35}
            metalness={0.85}
            roughness={0.18}
          />
        </mesh>

        {/* ===== INNER RADIANT KWAMI ENERGY ORB / EMBLEM ===== */}
        <group ref={orbGroupRef} position={[0, 0.25, 0]}>
          <pointLight
            ref={coreLightRef}
            color={activeKwami.colors.glow}
            intensity={7}
            distance={16}
          />

          <mesh>
            <icosahedronGeometry args={[0.56, 4]} />
            <meshStandardMaterial
              ref={coreMatRef}
              color={activeKwami.colors.primary}
              emissive={activeKwami.colors.glow}
              emissiveIntensity={2.2}
              roughness={0.1}
              metalness={0.3}
            />
          </mesh>

          {isGimmi && (
            <>
              <mesh position={[-0.72, 0.14, 0]}>
                <sphereGeometry args={[0.22, 24, 24]} />
                <meshStandardMaterial
                  color="#FF2E63"
                  emissive="#FF2E63"
                  emissiveIntensity={2.8}
                />
              </mesh>
              <mesh position={[0.72, -0.14, 0]}>
                <sphereGeometry args={[0.22, 24, 24]} />
                <meshStandardMaterial
                  color="#08D9D6"
                  emissive="#08D9D6"
                  emissiveIntensity={2.8}
                />
              </mesh>
            </>
          )}

          <mesh ref={ring1Ref}>
            <torusGeometry args={[0.96, 0.032, 16, 64]} />
            <meshStandardMaterial
              color="#FFE082"
              emissive="#F5D061"
              emissiveIntensity={1.1}
              metalness={0.95}
              roughness={0.12}
            />
          </mesh>
          <mesh ref={ring2Ref}>
            <torusGeometry args={[1.22, 0.024, 16, 64]} />
            <meshStandardMaterial
              color={activeKwami.colors.accent}
              emissive={activeKwami.colors.glow}
              emissiveIntensity={1.25}
              metalness={0.85}
              roughness={0.18}
            />
          </mesh>
        </group>

        {/* Illuminated Sanctuary Pedestal Halo on Floor */}
        <mesh position={[0, -0.72, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.0, 2.55, 8]} />
          <meshBasicMaterial
            color="#F5D061"
            transparent
            opacity={0.42}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
    </Float>
  );
}

/**
 * Dynamic ambient sanctuary lighting shifting smoothly with Kwami resonance.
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
  const fillLightRef = useRef<THREE.PointLight>(null);
  const targetKey = useMemo(() => new THREE.Color(primaryHex), [primaryHex]);
  const targetRim = useMemo(() => new THREE.Color(accentHex), [accentHex]);

  useFrame((_, delta) => {
    const smooth = Math.min(1, delta * 2.8);
    if (keyLightRef.current) {
      keyLightRef.current.color.lerp(targetKey, smooth);
    }
    if (rimLightRef.current) {
      rimLightRef.current.color.lerp(targetRim, smooth);
    }
    if (fillLightRef.current) {
      fillLightRef.current.color.lerp(targetKey, smooth);
    }
  });

  return (
    <>
      <ambientLight intensity={0.75} color="#FFF3DC" />
      <hemisphereLight args={["#FFE4B5", "#240C30", 0.85]} />
      <directionalLight position={[4, 8, 6]} intensity={2.1} color="#FFE9C2" />
      <spotLight
        ref={keyLightRef}
        position={[-5, 6, 5]}
        angle={0.65}
        penumbra={0.75}
        intensity={4.5}
        color={primaryHex}
      />
      <pointLight
        ref={rimLightRef}
        position={[4.5, 1.5, -3.5]}
        intensity={4.2}
        color={accentHex}
      />
      <pointLight
        ref={fillLightRef}
        position={[-4.5, -0.5, 3.5]}
        intensity={3.5}
        color={primaryHex}
      />
    </>
  );
}

function SceneContents({
  phase,
  activeKwami,
  progress,
  isGimmi,
  pulseKey,
  pulseColor,
}: Omit<MiracleBoxSceneProps, "onWebGLError">) {
  const globalPointer = useGlobalPointer();

  return (
    <>
      <fog attach="fog" args={["#070510", 9, 26]} />
      <SanctuaryLights
        primaryHex={activeKwami.colors.primary}
        accentHex={activeKwami.colors.accent}
      />
      <CameraRig
        phase={phase}
        progress={progress}
        globalPointer={globalPointer}
      />
      <VolumetricTempleBeams
        primaryHex={activeKwami.colors.primary}
        accentHex={activeKwami.colors.accent}
        phase={phase}
      />
      <MiracleBoxCenterpiece
        phase={phase}
        activeKwami={activeKwami}
        isGimmi={isGimmi}
      />
      <OrbitingKwamiOrbs
        activeKwamiId={activeKwami.id}
        globalPointer={globalPointer}
        phase={phase}
        pulseKey={pulseKey}
      />
      <AnswerShockwave pulseKey={pulseKey} pulseColor={pulseColor} />
      <KwamiEnergyParticles
        primaryHex={activeKwami.colors.primary}
        accentHex={activeKwami.colors.accent}
        phase={phase}
        isGimmi={isGimmi}
        pulseKey={pulseKey}
      />
      <Sparkles
        count={95}
        scale={11}
        size={3.0}
        speed={0.45}
        color={activeKwami.colors.accent}
        opacity={0.75}
      />
    </>
  );
}

export default function MiracleBoxScene({
  phase,
  activeKwami,
  progress,
  isGimmi,
  pulseKey,
  pulseColor,
  onWebGLError,
}: MiracleBoxSceneProps) {
  return (
    <div className="fixed inset-0 w-screen h-screen z-0 pointer-events-auto">
      <Canvas
        className="w-full h-full block"
        dpr={[1, 1.75]}
        camera={{ position: [0, 2.15, 6.1], fov: 46, near: 0.1, far: 60 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
          const canvas = gl.domElement;
          canvas.addEventListener("webglcontextlost", (evt) => {
            evt.preventDefault();
            const msg = "WebGL context lost in MiracleBoxScene.";
            console.error("[MiracleBoxScene]", msg);
            onWebGLError?.(msg);
          });
        }}
      >
        <SceneContents
          phase={phase}
          activeKwami={activeKwami}
          progress={progress}
          isGimmi={isGimmi}
          pulseKey={pulseKey}
          pulseColor={pulseColor}
        />
      </Canvas>
    </div>
  );
}
