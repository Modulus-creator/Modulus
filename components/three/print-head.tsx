"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { PausableCanvas } from "./pausable-canvas";

const LAYERS = 12;
const LAYER_H = 0.05;
const TOTAL_H = LAYERS * LAYER_H;
const BUILD_SECONDS = 2.4;
const NOZZLE_GAP = 0.34;

const smoothstep = (t: number) => t * t * (3 - 2 * t);
const clamp01 = (t: number) => Math.min(Math.max(t, 0), 1);

function PrintScene() {
  const layerRefs = useRef<THREE.Mesh[]>([]);
  const nozzleRef = useRef<THREE.Group>(null);
  const tipRef = useRef<THREE.Mesh>(null);
  const objRef = useRef<THREE.Group>(null);
  const clock = useRef(0);

  // one shared thin disc; each layer is a scaled instance (echoes the hero)
  const disc = useMemo(() => new THREE.CylinderGeometry(1, 1, 1, 40), []);

  const layerY = useMemo(
    () => Array.from({ length: LAYERS }, (_, i) => i * LAYER_H - TOTAL_H / 2),
    []
  );
  // gentle domed puck profile
  const radius = (i: number) => {
    const t = i / (LAYERS - 1);
    return 0.9 - Math.pow(t, 2) * 0.16;
  };

  useFrame((_, delta) => {
    clock.current += delta;
    const p = Math.min(clock.current / BUILD_SECONDS, 1);
    const built = smoothstep(p);
    const frontier = built * LAYERS;
    const topIdx = Math.min(Math.floor(frontier), LAYERS - 1);
    const topY = layerY[topIdx] + LAYER_H;

    layerRefs.current.forEach((m, i) => {
      if (!m) return;
      const appear = clamp01(frontier - i);
      const s = smoothstep(appear);
      m.scale.x = radius(i) * s;
      m.scale.z = m.scale.x;
      m.scale.y = LAYER_H * 0.9;
      m.visible = s > 0.01;
    });

    // nozzle rides the build frontier, tracing a small circle; then lifts away
    if (nozzleRef.current) {
      const done = p >= 1;
      const lift = done ? (clock.current - BUILD_SECONDS) * 0.6 : 0;
      const trace = done ? 0 : 0.12;
      nozzleRef.current.position.set(
        Math.cos(clock.current * 6) * trace,
        topY + NOZZLE_GAP + Math.min(lift, 0.5),
        Math.sin(clock.current * 6) * trace
      );
      if (tipRef.current) {
        const mat = tipRef.current.material as THREE.MeshStandardMaterial;
        mat.emissiveIntensity = done ? 0.15 : 0.9 + Math.sin(clock.current * 12) * 0.3;
      }
    }

    // finished puck drifts to a slow idle rotation once printed
    if (objRef.current) {
      objRef.current.rotation.y = p >= 1 ? (clock.current - BUILD_SECONDS) * 0.18 : 0;
    }
  });

  return (
    <group rotation={[-0.32, 0, 0]}>
      {/* build plate */}
      <mesh position={[0, -TOTAL_H / 2 - 0.06, 0]} receiveShadow>
        <cylinderGeometry args={[1.35, 1.35, 0.08, 48]} />
        <meshStandardMaterial color="#0f1830" metalness={0.2} roughness={0.85} />
      </mesh>

      {/* printed puck */}
      <group ref={objRef}>
        {layerY.map((y, i) => (
          <mesh
            key={i}
            ref={(el) => {
              if (el) layerRefs.current[i] = el;
            }}
            geometry={disc}
            position={[0, y, 0]}
            scale={[0.001, LAYER_H * 0.9, 0.001]}
          >
            <meshStandardMaterial
              color="#2c4570"
              metalness={0.12}
              roughness={0.72}
            />
          </mesh>
        ))}
      </group>

      {/* nozzle */}
      <group ref={nozzleRef}>
        <mesh position={[0, 0.28, 0]}>
          <cylinderGeometry args={[0.14, 0.14, 0.3, 24]} />
          <meshStandardMaterial color="#2a2f3a" metalness={0.7} roughness={0.28} />
        </mesh>
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.14, 0.03, 0.18, 24]} />
          <meshStandardMaterial color="#3a4150" metalness={0.7} roughness={0.3} />
        </mesh>
        {/* rose extrusion glow at the tip */}
        <mesh ref={tipRef} position={[0, -0.05, 0]}>
          <sphereGeometry args={[0.04, 16, 16]} />
          <meshStandardMaterial
            color="#C8878F"
            emissive="#C8878F"
            emissiveIntensity={0.9}
          />
        </mesh>
      </group>
    </group>
  );
}

export default function PrintHead() {
  return (
    <PausableCanvas
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0.9, 3.6], fov: 40 }}
    >
      <hemisphereLight args={["#dfe4ee", "#161c2b", 0.7]} />
      <directionalLight position={[3, 6, 4]} intensity={1.3} color="#fff4e8" />
      <directionalLight position={[-4, 1, -2]} intensity={0.4} color="#C8878F" />
      <PrintScene />
    </PausableCanvas>
  );
}
