"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Billboard, Float, Html, Sparkles, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { KWAMI_MAP, STANDARD_KWAMIS } from "@/data/kwamis";
import { assetUrl } from "@/lib/assets";
import { soundEngine } from "@/lib/audio";
import type { AppPhase, Kwami, KwamiId } from "@/types/miraculous";

export interface MiracleBoxSceneProps {
  phase: AppPhase;
  activeKwami: Kwami;
  topTwoKwamiIds: [KwamiId, KwamiId];
  surgingKwamiIds: KwamiId[];
  progress: number; // 0 to 1
  isGimmi: boolean;
  pulseKey: number;
  pulseColor: string;
  onWebGLError?: (msg: string) => void;
}

/**
 * Tracks mouse pointer globally (even when hovering over translucent UI cards)
 * so camera parallax and Kwami cursor attraction remain silky-smooth everywhere.
 */
function useGlobalPointer() {
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  return pointerRef;
}

/**
 * Soft radial glow sprite texture for Kwami auras & trailing energy motes.
 */
function useGlowTexture() {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, "rgba(255,255,255,1)");
      grad.addColorStop(0.3, "rgba(255,245,220,0.75)");
      grad.addColorStop(0.65, "rgba(255,215,150,0.22)");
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
 * Soft feathered vertical alpha gradient for volumetric temple light shafts.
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
      grad.addColorStop(0.25, "rgba(255,255,255,0.42)");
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
 * Smooth camera choreographer with live mouse parallax so the open Miracle Box
 * and all swirling Kwamis dramatically frame every phase.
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

    const mx = globalPointer.current.x || state.pointer.x;
    const my = globalPointer.current.y || state.pointer.y;

    const parallaxX = mx * 1.15;
    const parallaxY = my * 0.65;

    if (phase === "landing") {
      // Slightly elevated angle so the open Miracle Box compartments & Yin-Yang shine clearly
      targetPos.set(
        Math.sin(t * 0.22) * 0.45 + parallaxX,
        3.25 + parallaxY * 0.6,
        5.9
      );
      lookAtTarget.set(parallaxX * 0.15, 0.15, 0);
    } else if (phase === "opening") {
      targetPos.set(parallaxX * 0.5, 3.6 + parallaxY * 0.4, 4.9);
      lookAtTarget.set(0, 0.35, 0);
    } else if (phase === "quiz") {
      const actSwing = Math.sin(progress * Math.PI * 2) * 0.85;
      targetPos.set(
        actSwing + parallaxX * 1.25,
        2.85 + Math.sin(t * 0.35) * 0.14 + parallaxY * 0.7,
        6.45
      );
      lookAtTarget.set(parallaxX * 0.18, 0.3, 0);
    } else if (phase === "revealing") {
      targetPos.set(Math.sin(t * 1.5) * 0.4, 2.2, 4.8);
      lookAtTarget.set(0, 0.85, 0);
    } else {
      // Results finale: Hero spotlight on the winning Kwami hovering above the Miracle Box
      targetPos.set(
        Math.sin(t * 0.25) * 0.75 + parallaxX * 0.85,
        2.35 + parallaxY * 0.5,
        5.6
      );
      lookAtTarget.set(0, 0.8, 0);
    }

    camera.position.lerp(targetPos, smooth);
    camera.lookAt(lookAtTarget);
  });

  return null;
}

/**
 * Dramatic expanding 3D shockwave ring & light flash triggered whenever
 * the user selects an answer or advances to the next question.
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
    const fade = p < 1 ? Math.pow(1 - p, 1.5) : 0;

    if (ringRef.current && mat1Ref.current) {
      const s = 0.7 + eased * 8.4;
      ringRef.current.scale.set(s, s, 1);
      mat1Ref.current.opacity = fade * 0.88;
      mat1Ref.current.color.set(pulseColor);
    }
    if (ring2Ref.current && mat2Ref.current) {
      const s2 = 0.5 + eased * 6.2;
      ring2Ref.current.scale.set(s2, s2, 1);
      mat2Ref.current.opacity = fade * 0.68;
      mat2Ref.current.color.set("#FFE082");
    }
    if (flashLightRef.current) {
      flashLightRef.current.intensity = fade * 15;
      flashLightRef.current.color.set(pulseColor);
    }
  });

  return (
    <group position={[0, 0.45, 0]}>
      <pointLight
        ref={flashLightRef}
        color={pulseColor}
        intensity={0}
        distance={18}
      />
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.88, 1.04, 64]} />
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
      <mesh ref={ring2Ref} rotation={[Math.PI / 3.2, 0, 0]}>
        <ringGeometry args={[0.92, 1.02, 64]} />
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
 * Volumetric Parisian sanctuary light rays streaming upward out of the open Miracle Box.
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
    const pulse = 0.86 + Math.sin(t * 1.7) * 0.14;
    const openBoost =
      phase === "landing" ? 0.7 : phase === "revealing" ? 1.55 : 1.05;

    if (coreBeamRef.current) {
      coreBeamRef.current.rotation.y = t * 0.22;
    }
    if (beamMatRef.current) {
      beamMatRef.current.color.lerp(targetPrimary, smooth);
      beamMatRef.current.opacity = 0.2 * pulse * openBoost;
    }
    if (leftMatRef.current) {
      leftMatRef.current.color.lerp(targetAccent, smooth);
      leftMatRef.current.opacity = 0.12 * pulse;
    }
    if (rightMatRef.current) {
      rightMatRef.current.color.lerp(targetPrimary, smooth);
      rightMatRef.current.opacity = 0.12 * pulse;
    }
  });

  return (
    <group>
      {/* Rising Miraculous Sanctuary Pillar from Yin-Yang core */}
      <mesh ref={coreBeamRef} position={[0, 4.2, 0]}>
        <cylinderGeometry args={[2.2, 0.72, 11.5, 32, 1, true]} />
        <meshBasicMaterial
          ref={beamMatRef}
          color={primaryHex}
          alphaMap={beamAlpha}
          transparent
          opacity={0.18}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Soft Tall Sanctuary Light Shafts extending seamlessly beyond viewport edges */}
      <mesh position={[-5.2, 1.5, -3.5]} rotation={[0, 0, -0.22]}>
        <cylinderGeometry args={[1.4, 2.2, 18, 24, 1, true]} />
        <meshBasicMaterial
          ref={leftMatRef}
          color={accentHex}
          alphaMap={beamAlpha}
          transparent
          opacity={0.075}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh position={[5.2, 1.5, -3.5]} rotation={[0, 0, 0.22]}>
        <cylinderGeometry args={[1.4, 2.2, 18, 24, 1, true]} />
        <meshBasicMaterial
          ref={rightMatRef}
          color={primaryHex}
          alphaMap={beamAlpha}
          transparent
          opacity={0.075}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

/**
 * The ACTUAL Octagonal Chinese Miracle Box textured with `miracle-box-top.png`
 * & `miracle-box-emissive.png` (showing the Yin-Yang Earrings/Ring center and all 5
 * glowing Miraculous compartments), black lacquer sides with double golden side
 * drawer medallions, metallic gold corner trim, and an animated hinged octagonal lid.
 */
function TexturedMiracleBox({
  phase,
  activeKwami,
}: {
  phase: AppPhase;
  activeKwami: Kwami;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const lidPivotRef = useRef<THREE.Group>(null);
  const boxLightRef = useRef<THREE.PointLight>(null);

  const [topMap, emissiveMap] = useTexture([
    assetUrl("/textures/miracle-box-top.png"),
    assetUrl("/textures/miracle-box-emissive.png"),
  ]);

  useEffect(() => {
    topMap.colorSpace = THREE.SRGBColorSpace;
    topMap.needsUpdate = true;
    emissiveMap.colorSpace = THREE.SRGBColorSpace;
    emissiveMap.needsUpdate = true;
  }, [topMap, emissiveMap]);

  const glowColor = useMemo(
    () => new THREE.Color(activeKwami.colors.glow),
    [activeKwami.colors.glow]
  );

  // 8 side facet angles (aligned with cylinderGeometry 8-segment flat faces)
  const facetAngles = useMemo(
    () => Array.from({ length: 8 }, (_, i) => (i * Math.PI) / 4),
    []
  );
  const cornerAngles = useMemo(
    () => Array.from({ length: 8 }, (_, i) => (i * Math.PI) / 4 + Math.PI / 8),
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const smooth = Math.min(1, delta * 3.0);

    if (rootRef.current) {
      // Gentle breathing float & slow regal sway (keeps compartments facing forward!)
      const sway =
        phase === "landing"
          ? Math.sin(t * 0.35) * 0.22
          : Math.sin(t * 0.28) * 0.16;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        sway,
        smooth
      );
      // Slight forward tilt so viewers always admire the Yin-Yang & 5 compartments clearly
      const targetTiltX = phase === "landing" ? 0.14 : 0.18;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetTiltX,
        smooth
      );

      const targetScale =
        phase === "landing" ? 1.18 : phase === "quiz" ? 1.1 : 1.12;
      rootRef.current.scale.setScalar(
        THREE.MathUtils.lerp(rootRef.current.scale.x, targetScale, smooth)
      );
    }

    // Hinged lid smoothly opens wide from back hinge
    if (lidPivotRef.current) {
      const targetOpenAngle =
        phase === "landing"
          ? -1.18 // Open enough on landing to reveal the iconic Yin-Yang & jewels
          : phase === "opening"
            ? -1.58
            : -1.46;
      lidPivotRef.current.rotation.x = THREE.MathUtils.lerp(
        lidPivotRef.current.rotation.x,
        targetOpenAngle,
        smooth
      );
    }

    if (boxLightRef.current) {
      boxLightRef.current.color.lerp(glowColor, smooth);
      const targetIntensity =
        phase === "revealing" ? 11.0 : phase === "opening" ? 9.5 : 5.5;
      boxLightRef.current.intensity = THREE.MathUtils.lerp(
        boxLightRef.current.intensity,
        targetIntensity,
        smooth
      );
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.06} floatIntensity={0.22}>
      <group ref={rootRef} position={[0, -0.62, 0]}>
        {/* Radiant point light rising from the open Yin-Yang center */}
        <pointLight
          ref={boxLightRef}
          position={[0, 1.15, 0]}
          color={activeKwami.colors.glow}
          intensity={5.5}
          distance={15}
        />

        {/* ===== BLACK LACQUER OCTAGONAL BODY ===== */}
        {/* Rotate cylinder by PI/8 so flat faces align with front/back/left/right */}
        <mesh rotation={[0, Math.PI / 8, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[1.82, 1.9, 1.12, 8]} />
          <meshPhysicalMaterial
            color="#110A12"
            roughness={0.18}
            metalness={0.22}
            clearcoat={1}
            clearcoatRoughness={0.08}
          />
        </mesh>

        {/* Gold Top Rim Molding & Base Foot Ring */}
        <mesh position={[0, 0.57, 0]} rotation={[0, Math.PI / 8, 0]}>
          <cylinderGeometry args={[1.86, 1.86, 0.06, 8]} />
          <meshStandardMaterial
            color="#E8C55A"
            emissive="#A67C00"
            emissiveIntensity={0.45}
            metalness={0.92}
            roughness={0.18}
          />
        </mesh>
        <mesh position={[0, -0.56, 0]} rotation={[0, Math.PI / 8, 0]}>
          <cylinderGeometry args={[1.94, 1.96, 0.09, 8]} />
          <meshStandardMaterial
            color="#D4AF37"
            emissive="#8A6600"
            emissiveIntensity={0.35}
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>

        {/* 8 Metallic Gold Corner Ribs */}
        {cornerAngles.map((ang, idx) => (
          <mesh
            key={`rib-${idx}`}
            position={[Math.cos(ang) * 1.83, 0, Math.sin(ang) * 1.83]}
            rotation={[0, -ang, 0]}
          >
            <boxGeometry args={[0.07, 1.14, 0.07]} />
            <meshStandardMaterial
              color="#E5C158"
              emissive="#8F6B00"
              emissiveIntensity={0.35}
              metalness={0.92}
              roughness={0.18}
            />
          </mesh>
        ))}

        {/* Iconic Double Golden Side Drawer Handles on each octagonal face (matching Image 1) */}
        {facetAngles.map((ang, idx) => {
          const r = 1.72;
          return (
            <group
              key={`drawer-${idx}`}
              position={[Math.sin(ang) * r, 0, Math.cos(ang) * r]}
              rotation={[0, ang, 0]}
            >
              {/* Upper Zodiac Drawer Handle */}
              <mesh position={[0, 0.16, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.14, 0.14, 0.06, 20]} />
                <meshStandardMaterial
                  color="#F5D061"
                  emissive="#B8860B"
                  emissiveIntensity={0.55}
                  metalness={0.92}
                  roughness={0.18}
                />
              </mesh>
              {/* Lower Zodiac Drawer Handle */}
              <mesh position={[0, -0.24, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.14, 0.14, 0.06, 20]} />
                <meshStandardMaterial
                  color="#F5D061"
                  emissive="#B8860B"
                  emissiveIntensity={0.55}
                  metalness={0.92}
                  roughness={0.18}
                />
              </mesh>
            </group>
          );
        })}

        {/* ===== TEXTURED TOP OCTAGONAL MIRACLE BOX FACE (FROM IMAGE 1) ===== */}
        <mesh position={[0, 0.605, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[3.42, 3.42]} />
          <meshStandardMaterial
            map={topMap}
            emissiveMap={emissiveMap}
            emissive="#FFFFFF"
            emissiveIntensity={0.78}
            transparent
            alphaTest={0.05}
            roughness={0.28}
            metalness={0.12}
          />
        </mesh>

        {/* ===== HINGED OCTAGONAL MIRACLE BOX LID ===== */}
        <group ref={lidPivotRef} position={[0, 0.59, -1.7]}>
          {/* Gold Hinge Bar */}
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.05, 0.05, 1.35, 16]} />
            <meshStandardMaterial
              color="#F5D061"
              metalness={0.95}
              roughness={0.15}
            />
          </mesh>

          {/* Lid Body extending forward from hinge */}
          <group position={[0, 0.08, 1.7]}>
            {/* Outer Deep Black & Crimson Lid Shell */}
            <mesh rotation={[0, Math.PI / 8, 0]}>
              <cylinderGeometry args={[1.66, 1.84, 0.2, 8]} />
              <meshPhysicalMaterial
                color="#190B14"
                emissive="#3A0614"
                emissiveIntensity={0.3}
                roughness={0.16}
                metalness={0.25}
                clearcoat={1}
              />
            </mesh>
            {/* Crimson Velvet Underside of Open Lid */}
            <mesh position={[0, -0.105, 0]} rotation={[Math.PI / 2, 0, Math.PI / 8]}>
              <circleGeometry args={[1.68, 8]} />
              <meshStandardMaterial
                color="#3D0614"
                emissive="#1A0208"
                emissiveIntensity={0.25}
                roughness={0.85}
                metalness={0.05}
              />
            </mesh>
            {/* Gold Rim Accent around Lid */}
            <mesh position={[0, -0.09, 0]} rotation={[0, Math.PI / 8, 0]}>
              <cylinderGeometry args={[1.85, 1.85, 0.04, 8]} />
              <meshStandardMaterial
                color="#F5D061"
                emissive="#A67C00"
                emissiveIntensity={0.45}
                metalness={0.92}
                roughness={0.18}
              />
            </mesh>
          </group>
        </group>

        {/* Subtle Glowing Golden Sanctuary Halo beneath the Miracle Box */}
        <mesh position={[0, -0.66, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 8]}>
          <ringGeometry args={[2.05, 2.52, 8]} />
          <meshBasicMaterial
            color="#F5D061"
            transparent
            opacity={0.38}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
    </Float>
  );
}

interface FlyingKwamiProps {
  kwami: Kwami;
  index: number;
  totalCount: number;
  texture: THREE.Texture;
  glowTexture: THREE.Texture;
  phase: AppPhase;
  isWinner: boolean;
  isLeader1: boolean;
  isLeader2: boolean;
  isSurging: boolean;
  pulseKey: number;
  globalPointer: React.MutableRefObject<{ x: number; y: number }>;
}

/**
 * Individual dynamically animated flying Kwami sprite with:
 * - Smooth Figure-8 & Helical 3D orbital trajectories
 * - Velocity-based banking/tilting & organic scale breathing
 * - Colored additive aura glow + 3 lagging comet-trail sparkle motes
 * - Interactive cursor attraction, excited spin/pop on hover, and floating name tag
 * - Answer-boost surge closer to camera + Results hero spotlight finale
 */
function FlyingKwamiSprite({
  kwami,
  index,
  totalCount,
  texture,
  glowTexture,
  phase,
  isWinner,
  isLeader1,
  isLeader2,
  isSurging,
  pulseKey,
  globalPointer,
}: FlyingKwamiProps) {
  const groupRef = useRef<THREE.Group>(null);
  const spriteTiltRef = useRef<THREE.Group>(null);
  const auraMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const trailRefs = useRef<(THREE.Sprite | null)[]>([]);
  const trailHistory = useRef<THREE.Vector3[]>([
    new THREE.Vector3(),
    new THREE.Vector3(),
    new THREE.Vector3(),
    new THREE.Vector3(),
    new THREE.Vector3(),
    new THREE.Vector3(),
  ]);

  const [hovered, setHovered] = useState(false);
  const spinVelocityRef = useRef(0);
  const surgeEnergyRef = useRef(0);
  const lastPulseRef = useRef(pulseKey);
  const prevXRef = useRef(0);

  // Trigger dramatic surge forward whenever this Kwami earned points on the latest answer!
  useEffect(() => {
    if (pulseKey !== lastPulseRef.current) {
      lastPulseRef.current = pulseKey;
      if (isSurging) {
        surgeEnergyRef.current = 1.0;
        spinVelocityRef.current = Math.PI * 2;
      }
    }
  }, [pulseKey, isSurging]);

  // Unique deterministic Figure-8 / Helix flight parameters per Kwami
  const flight = useMemo(() => {
    const golden = index * 2.39996;
    const isTopTier = index < 7;
    const rx = isTopTier ? 3.25 + (index % 3) * 0.45 : 4.25 + (index % 4) * 0.42;
    const rz = isTopTier ? 2.1 + (index % 3) * 0.35 : 2.75 + (index % 4) * 0.35;
    const baseY = 0.25 + ((index % 7) - 3) * 0.56 + (index % 2 === 0 ? 0.45 : 0.05);
    const speed = (index % 2 === 0 ? 1 : -1) * (0.22 + (index % 5) * 0.045);
    const useFigure8 = index % 3 !== 0; // Mix of Lissajous figure-8 & helical spirals
    const bobFreq = 1.15 + (index % 5) * 0.22;
    const bobAmp = 0.28 + (index % 3) * 0.1;
    const baseSize = isTopTier ? 0.92 : 0.82;
    return {
      golden,
      rx,
      rz,
      baseY,
      speed,
      useFigure8,
      bobFreq,
      bobAmp,
      baseSize,
    };
  }, [index]);

  useFrame((state, delta) => {
    const grp = groupRef.current;
    if (!grp) return;

    const t = state.clock.elapsedTime;
    const dt = Math.min(delta, 0.05);
    const smooth = Math.min(1, dt * 4.2);

    if (surgeEnergyRef.current > 0) {
      surgeEnergyRef.current = Math.max(0, surgeEnergyRef.current - dt * 0.85);
    }

    let targetX = 0;
    let targetY = 0;
    let targetZ = 0;
    let targetScale = flight.baseSize;

    const isFinale = phase === "revealing" || phase === "results";

    if (isFinale && isWinner) {
      // Dramatic Hero Spotlight: winning Kwami flies front-and-center above the open Miracle Box
      targetX = Math.sin(t * 1.1) * 0.18;
      targetY = 1.28 + Math.sin(t * 2.1) * 0.14;
      targetZ = 1.65;
      targetScale = phase === "revealing" ? 2.15 : 1.85;
    } else if (isFinale) {
      // Celebratory Halo Ring: all other Kwamis form a luminous ring behind the Miracle Box
      const ringAng = (index / totalCount) * Math.PI * 2 + t * 0.28;
      const ringR = 4.35;
      targetX = Math.cos(ringAng) * ringR;
      targetY = 1.2 + Math.sin(ringAng * 2 + t) * 0.55;
      targetZ = Math.sin(ringAng) * 2.3 - 1.5;
      targetScale = flight.baseSize * 0.9;
    } else {
      // Dynamic Figure-8 & Helix 3D trajectories around & above the Miracle Box
      const a = flight.golden + t * flight.speed;
      const leaderTighten = isLeader1 ? 0.72 : isLeader2 ? 0.82 : 1.0;

      if (flight.useFigure8) {
        targetX = Math.sin(a) * flight.rx * leaderTighten;
        targetZ = Math.sin(a * 2) * flight.rz * 0.72 * leaderTighten - 0.35;
      } else {
        targetX = Math.cos(a) * flight.rx * leaderTighten;
        targetZ = Math.sin(a) * flight.rz * leaderTighten - 0.35;
      }
      targetY = flight.baseY + Math.sin(t * flight.bobFreq + flight.golden) * flight.bobAmp;

      // Quiz answer surge: boosted Kwamis dart forward toward camera & box!
      if (surgeEnergyRef.current > 0) {
        const s = Math.sin(surgeEnergyRef.current * Math.PI);
        targetX *= 1 - s * 0.32;
        targetY += s * 0.55;
        targetZ += s * 2.35;
        targetScale *= 1 + s * 0.45;
      }

      // Top #1 & #2 leading Kwamis orbit noticeably closer & larger
      if (isLeader1) {
        targetZ += 0.75;
        targetScale *= 1.32;
      } else if (isLeader2) {
        targetZ += 0.4;
        targetScale *= 1.16;
      }

      // Interactive cursor swirl: nearby Kwamis playfully drift toward the pointer
      const mx = globalPointer.current.x * 4.8;
      const my = globalPointer.current.y * 2.9 + 0.4;
      const dx = mx - targetX;
      const dy = my - targetY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 2.8 && dist > 0.05) {
        const pull = (1 - dist / 2.8) * 0.75;
        targetX += dx * pull * 0.45;
        targetY += dy * pull * 0.45;
        targetZ += pull * 0.55;
      }
    }

    if (hovered) {
      targetScale *= 1.42;
      targetZ += 0.45;
    }

    // Organic scale breathing
    const breathe = 1 + Math.sin(t * 2.6 + index) * 0.05;
    targetScale *= breathe;

    grp.position.x = THREE.MathUtils.lerp(grp.position.x, targetX, smooth);
    grp.position.y = THREE.MathUtils.lerp(grp.position.y, targetY, smooth);
    grp.position.z = THREE.MathUtils.lerp(grp.position.z, targetZ, smooth);

    const nextS = THREE.MathUtils.lerp(grp.scale.x, targetScale, Math.min(1, dt * 6));
    grp.scale.setScalar(nextS);

    // Banking/tilting into horizontal flight direction + excited spin on hover/surge
    const vx = (grp.position.x - prevXRef.current) / Math.max(dt, 0.001);
    prevXRef.current = grp.position.x;

    if (spriteTiltRef.current) {
      const bankTilt = THREE.MathUtils.clamp(-vx * 0.09, -0.32, 0.32);
      spriteTiltRef.current.rotation.z = THREE.MathUtils.lerp(
        spriteTiltRef.current.rotation.z,
        bankTilt,
        Math.min(1, dt * 7)
      );

      if (spinVelocityRef.current > 0.02) {
        const step = Math.min(spinVelocityRef.current, dt * 11);
        spriteTiltRef.current.rotation.y += step;
        spinVelocityRef.current -= step;
      } else {
        spriteTiltRef.current.rotation.y = THREE.MathUtils.lerp(
          spriteTiltRef.current.rotation.y,
          0,
          Math.min(1, dt * 6)
        );
      }
    }

    // Aura glow brightness reacts to hover, leader status, surge, and finale
    if (auraMatRef.current) {
      const targetOpacity =
        hovered || (isFinale && isWinner)
          ? 0.92
          : surgeEnergyRef.current > 0.1
            ? 0.88
            : isLeader1
              ? 0.72
              : isLeader2
                ? 0.56
                : 0.38;
      auraMatRef.current.opacity = THREE.MathUtils.lerp(
        auraMatRef.current.opacity,
        targetOpacity,
        smooth
      );
    }

    // Update trailing comet sparkle motes smoothly behind the Kwami's world position
    const hist = trailHistory.current;
    for (let k = hist.length - 1; k > 0; k--) {
      hist[k].lerp(hist[k - 1], Math.min(1, dt * 12));
    }
    hist[0].copy(grp.position);

    [1, 3, 5].forEach((histIdx, ti) => {
      const sp = trailRefs.current[ti];
      if (!sp) return;
      sp.position.copy(hist[histIdx]);
      const baseTrailScale =
        (0.32 - ti * 0.08) *
        (surgeEnergyRef.current > 0.1 || isLeader1 || (isFinale && isWinner) ? 1.5 : 1.0);
      sp.scale.setScalar(baseTrailScale);
    });
  });

  return (
    <>
      {/* Trailing Magical Comet Sparkles */}
      {[0, 1, 2].map((ti) => (
        <sprite
          key={`trail-${kwami.id}-${ti}`}
          ref={(el) => {
            trailRefs.current[ti] = el;
          }}
        >
          <spriteMaterial
            map={glowTexture}
            color={ti === 0 ? "#FFE9A3" : kwami.colors.glow}
            transparent
            opacity={0.72 - ti * 0.2}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </sprite>
      ))}

      {/* Flying Kwami Billboard Group */}
      <group ref={groupRef} position={[0, 1.5, -2]}>
        <Billboard follow lockX={false} lockY={false} lockZ={false}>
          <group ref={spriteTiltRef}>
            {/* Soft Colored Energy Aura Halo Behind the Kwami */}
            <mesh position={[0, 0, -0.05]}>
              <planeGeometry args={[1.48, 1.48]} />
              <meshBasicMaterial
                ref={auraMatRef}
                map={glowTexture}
                color={kwami.colors.glow}
                transparent
                opacity={0.42}
                blending={THREE.AdditiveBlending}
                depthWrite={false}
              />
            </mesh>

            {/* Actual Transparent Kwami PNG Texture Plane */}
            <mesh
              onPointerOver={(e) => {
                e.stopPropagation();
                setHovered(true);
                spinVelocityRef.current = Math.PI * 2;
                const pan = Math.max(-1, Math.min(1, (e.point.x || 0) / 4));
                soundEngine.playOrbHoverChime(index, pan);
                document.body.style.cursor = "pointer";
              }}
              onPointerOut={() => {
                setHovered(false);
                document.body.style.cursor = "auto";
              }}
            >
              <planeGeometry args={[1.05, 1.05]} />
              <meshBasicMaterial
                map={texture}
                transparent
                alphaTest={0.04}
                toneMapped={false}
              />
            </mesh>

            {/* Hero Spotlight Rings when Winning Kwami takes Center Stage */}
            {(phase === "revealing" || phase === "results") && isWinner && (
              <mesh position={[0, 0, -0.08]}>
                <ringGeometry args={[0.64, 0.69, 48]} />
                <meshBasicMaterial
                  color="#F5D061"
                  transparent
                  opacity={0.85}
                  blending={THREE.AdditiveBlending}
                  depthWrite={false}
                  side={THREE.DoubleSide}
                />
              </mesh>
            )}

            {/* Floating Hover Name Tag */}
            {hovered && (
              <Html
                position={[0, 0.72, 0]}
                center
                style={{ pointerEvents: "none" }}
              >
                <div className="whitespace-nowrap rounded-full border border-amber-300/60 bg-[#120b1f]/90 px-3 py-1 text-[11px] font-semibold tracking-wide text-amber-100 shadow-[0_0_20px_rgba(245,208,97,0.45)] backdrop-blur-md">
                  <span className="font-serif font-bold text-white">
                    {kwami.name}
                  </span>{" "}
                  <span style={{ color: kwami.colors.accent }}>
                    • {kwami.concept}
                  </span>
                </div>
              </Html>
            )}
          </group>
        </Billboard>
      </group>
    </>
  );
}

/**
 * Loads all 20 standard Kwami PNGs (+ Gimmi when Cosmic Fusion is active)
 * and choreographs the entire animated 3D fleet.
 */
function FlyingKwamisFleet({
  phase,
  activeKwami,
  topTwoKwamiIds,
  surgingKwamiIds,
  isGimmi,
  pulseKey,
  globalPointer,
  glowTexture,
}: {
  phase: AppPhase;
  activeKwami: Kwami;
  topTwoKwamiIds: [KwamiId, KwamiId];
  surgingKwamiIds: KwamiId[];
  isGimmi: boolean;
  pulseKey: number;
  globalPointer: React.MutableRefObject<{ x: number; y: number }>;
  glowTexture: THREE.Texture;
}) {
  const kwamisToRender = useMemo(() => {
    return isGimmi ? [...STANDARD_KWAMIS, KWAMI_MAP.gimmi] : STANDARD_KWAMIS;
  }, [isGimmi]);

  const textureUrls = useMemo(
    () => STANDARD_KWAMIS.map((k) => assetUrl(`/kwamis/${k.id}.png`)).concat(
      assetUrl("/kwamis/gimmi.png")
    ),
    []
  );

  const textures = useTexture(textureUrls);

  useEffect(() => {
    textures.forEach((tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.needsUpdate = true;
    });
  }, [textures]);

  const textureById = useMemo(() => {
    const map: Record<string, THREE.Texture> = {};
    STANDARD_KWAMIS.forEach((k, idx) => {
      map[k.id] = textures[idx];
    });
    map.gimmi = textures[STANDARD_KWAMIS.length];
    return map;
  }, [textures]);

  const surgingSet = useMemo(() => new Set(surgingKwamiIds), [surgingKwamiIds]);

  return (
    <group>
      {kwamisToRender.map((kwami, idx) => (
        <FlyingKwamiSprite
          key={kwami.id}
          kwami={kwami}
          index={idx}
          totalCount={kwamisToRender.length}
          texture={textureById[kwami.id]}
          glowTexture={glowTexture}
          phase={phase}
          isWinner={activeKwami.id === kwami.id}
          isLeader1={topTwoKwamiIds[0] === kwami.id}
          isLeader2={topTwoKwamiIds[1] === kwami.id}
          isSurging={surgingSet.has(kwami.id)}
          pulseKey={pulseKey}
          globalPointer={globalPointer}
        />
      ))}
    </group>
  );
}

/**
 * Soft glowing radial stardust particles swirling gently through the sanctuary.
 */
function SanctuaryStardust({
  primaryHex,
  accentHex,
  phase,
  isGimmi,
  pulseKey,
  glowTexture,
}: {
  primaryHex: string;
  accentHex: string;
  phase: AppPhase;
  isGimmi: boolean;
  pulseKey: number;
  glowTexture: THREE.Texture;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.PointsMaterial>(null);
  const targetColor = useMemo(() => new THREE.Color(primaryHex), [primaryHex]);
  const accentColor = useMemo(() => new THREE.Color(accentHex), [accentHex]);
  const surgeRef = useRef(0);
  const lastPulseRef = useRef(pulseKey);

  useEffect(() => {
    if (pulseKey !== lastPulseRef.current) {
      lastPulseRef.current = pulseKey;
      surgeRef.current = 1.0;
    }
  }, [pulseKey]);

  const count = 260;
  const { positions, baseRadii, angles, heights, speeds } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const rad = new Float32Array(count);
    const ang = new Float32Array(count);
    const hgt = new Float32Array(count);
    const spd = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const frac = i / count;
      const r = 1.8 + (i % 23) * 0.25;
      const a = frac * Math.PI * 24;
      const y = (frac - 0.45) * 6.5;
      rad[i] = r;
      ang[i] = a;
      hgt[i] = y;
      spd[i] = 0.16 + (i % 7) * 0.05;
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
      surgeRef.current = Math.max(0, surgeRef.current - delta * 1.4);
    }

    const posAttr = pointsRef.current.geometry.attributes
      .position as THREE.BufferAttribute;

    const radiusBoost =
      (phase === "revealing" ? 1.35 : 1.0) + surgeRef.current * 0.35;

    for (let i = 0; i < count; i++) {
      const a = angles[i] + t * speeds[i];
      const r = baseRadii[i] * radiusBoost;
      const y = ((heights[i] + t * 0.22 + 3.2) % 6.6) - 3.0;
      posAttr.setXYZ(i, Math.cos(a) * r, y, Math.sin(a) * r);
    }
    posAttr.needsUpdate = true;

    const desired = isGimmi
      ? targetColor.clone().lerp(accentColor, (Math.sin(t * 2) + 1) * 0.5)
      : targetColor;
    materialRef.current.color.lerp(desired, Math.min(1, delta * 3));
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
        map={glowTexture}
        size={0.17}
        color={primaryHex}
        transparent
        opacity={0.85}
        alphaTest={0.01}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/**
 * Dynamic ambient Parisian sanctuary lighting smoothly transitioning with Kwami resonance.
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
    const smooth = Math.min(1, delta * 2.8);
    if (keyLightRef.current) keyLightRef.current.color.lerp(targetKey, smooth);
    if (rimLightRef.current) rimLightRef.current.color.lerp(targetRim, smooth);
  });

  return (
    <>
      <ambientLight intensity={0.95} color="#FFF6E5" />
      <hemisphereLight args={["#FFEBD2", "#240C30", 0.9]} />
      <directionalLight position={[3, 9, 6]} intensity={2.2} color="#FFF0D4" />
      <spotLight
        ref={keyLightRef}
        position={[-5, 6, 5]}
        angle={0.65}
        penumbra={0.75}
        intensity={4.0}
        color={primaryHex}
      />
      <pointLight
        ref={rimLightRef}
        position={[4.5, 2.0, -3.5]}
        intensity={3.6}
        color={accentHex}
      />
    </>
  );
}

function SceneContents({
  phase,
  activeKwami,
  topTwoKwamiIds,
  surgingKwamiIds,
  progress,
  isGimmi,
  pulseKey,
  pulseColor,
}: Omit<MiracleBoxSceneProps, "onWebGLError">) {
  const globalPointer = useGlobalPointer();
  const glowTexture = useGlowTexture();

  return (
    <>
      <fog attach="fog" args={["#070510", 10, 28]} />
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

      {/* Textures load cleanly inside inner Suspense without remounting Canvas */}
      <Suspense fallback={null}>
        <TexturedMiracleBox phase={phase} activeKwami={activeKwami} />
        <FlyingKwamisFleet
          phase={phase}
          activeKwami={activeKwami}
          topTwoKwamiIds={topTwoKwamiIds}
          surgingKwamiIds={surgingKwamiIds}
          isGimmi={isGimmi}
          pulseKey={pulseKey}
          globalPointer={globalPointer}
          glowTexture={glowTexture}
        />
      </Suspense>

      <AnswerShockwave pulseKey={pulseKey} pulseColor={pulseColor} />
      <SanctuaryStardust
        primaryHex={activeKwami.colors.primary}
        accentHex={activeKwami.colors.accent}
        phase={phase}
        isGimmi={isGimmi}
        pulseKey={pulseKey}
        glowTexture={glowTexture}
      />
      <Sparkles
        count={80}
        scale={11}
        size={2.6}
        speed={0.4}
        color={activeKwami.colors.accent}
        opacity={0.7}
      />
    </>
  );
}

export default function MiracleBoxScene({
  phase,
  activeKwami,
  topTwoKwamiIds,
  surgingKwamiIds,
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
        camera={{ position: [0, 3.25, 5.9], fov: 46, near: 0.1, far: 60 }}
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
          topTwoKwamiIds={topTwoKwamiIds}
          surgingKwamiIds={surgingKwamiIds}
          progress={progress}
          isGimmi={isGimmi}
          pulseKey={pulseKey}
          pulseColor={pulseColor}
        />
      </Canvas>
    </div>
  );
}
