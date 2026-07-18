"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { MotionValue } from "motion/react";
import * as THREE from "three";

const LAYERS = 28;
const LAYER_H = 0.03;
const LAYER_GAP = 0.8; // slice fills 80% of its layer → visible layer lines
const HELIX = 0.008; // radians per layer (helical-gear twist)
const BUILD_SECONDS = 2.2;
const TOTAL_H = LAYERS * LAYER_H;

// Exploded-assembly grouping: layers separate into a few rigid pieces.
const NUM_CHUNKS = 6;
const CHUNK_SIZE = Math.ceil(LAYERS / NUM_CHUNKS);
const CHUNK_MID = (NUM_CHUNKS - 1) / 2;
const EXPLODE_GAP = 0.62; // axial separation per chunk (primary — clean stack)
const EXPLODE_RADIAL = 0.07; // faint outward drift so pieces read as separate
const EXPLODE_ROT = 0.24; // counter-rotation per chunk

const TEETH = 16;
const R_ROOT = 1.08;
const R_TIP = 1.32;
const R_BORE = 0.4;
const R_HOLE = 0.15;
const R_HOLE_RING = 0.72;
const N_HOLES = 6;

const smoothstep = (t: number) => t * t * (3 - 2 * t);
const clamp01 = (t: number) => Math.min(Math.max(t, 0), 1);

/** A gear / machined-hub cross-section: teeth, central bore, lightening holes. */
function makeGearShape() {
  const shape = new THREE.Shape();
  const per = (Math.PI * 2) / TEETH;
  const polar = (ang: number, r: number) =>
    [Math.cos(ang) * r, Math.sin(ang) * r] as const;

  const prof: [number, number][] = [
    [0.0, R_ROOT],
    [0.06, R_ROOT],
    [0.16, R_TIP],
    [0.34, R_TIP],
    [0.44, R_ROOT],
    [0.5, R_ROOT],
    [0.75, R_ROOT],
  ];

  for (let i = 0; i < TEETH; i++) {
    for (const [f, r] of prof) {
      const [x, y] = polar((i + f) * per, r);
      if (i === 0 && f === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
  }
  shape.closePath();

  const bore = new THREE.Path();
  bore.absarc(0, 0, R_BORE, 0, Math.PI * 2, true);
  shape.holes.push(bore);

  for (let i = 0; i < N_HOLES; i++) {
    const a = (i / N_HOLES) * Math.PI * 2 + Math.PI / N_HOLES;
    const h = new THREE.Path();
    h.absarc(
      Math.cos(a) * R_HOLE_RING,
      Math.sin(a) * R_HOLE_RING,
      R_HOLE,
      0,
      Math.PI * 2,
      true
    );
    shape.holes.push(h);
  }
  return shape;
}

type LayerInfo = { baseY: number; chunk: number; angle: number };

function GearStack({ scroll }: { scroll?: MotionValue<number> }) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRefs = useRef<THREE.Mesh[]>([]);
  const headRef = useRef<THREE.Mesh>(null);
  const clock = useRef(0);
  const dragRef = useRef({ active: false, x: 0, vel: 0, rot: 0 });

  const sliceGeom = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(makeGearShape(), {
      depth: LAYER_H * LAYER_GAP,
      bevelEnabled: false,
      curveSegments: 20,
    });
    g.rotateX(-Math.PI / 2); // extrude along +Y
    return g;
  }, []);

  const layers = useMemo<LayerInfo[]>(
    () =>
      Array.from({ length: LAYERS }, (_, i) => {
        const chunk = Math.min(Math.floor(i / CHUNK_SIZE), NUM_CHUNKS - 1);
        return {
          baseY: i * LAYER_H - TOTAL_H / 2,
          chunk,
          angle: (chunk / NUM_CHUNKS) * Math.PI * 2 + Math.PI / 7,
        };
      }),
    []
  );

  useFrame((_, delta) => {
    clock.current += delta;

    // Phase 1: print-in over BUILD_SECONDS. Phase 2 (after): scroll explodes.
    const loadP = Math.min(clock.current / BUILD_SECONDS, 1);
    const eased = 1 - Math.pow(1 - loadP, 3);
    const frontier = eased * LAYERS;

    const scrollP = scroll ? clamp01(scroll.get()) : 0;
    // explode ramps once we begin leaving the hero, holds fully apart near end
    const explode = loadP < 1 ? 0 : smoothstep(clamp01((scrollP - 0.04) / 0.36));

    meshRefs.current.forEach((m, i) => {
      if (!m) return;
      const L = layers[i];

      // build reveal (height grows in as the frontier passes)
      const appear = clamp01(frontier - i);
      const s = smoothstep(appear);
      m.scale.y += (s - m.scale.y) * 0.4;
      m.visible = m.scale.y > 0.01;

      // exploded-assembly transform (rigid per chunk, clean linear paths)
      const cOff = L.chunk - CHUNK_MID;
      const ex = explode;
      m.position.x = Math.cos(L.angle) * EXPLODE_RADIAL * ex;
      m.position.z = Math.sin(L.angle) * EXPLODE_RADIAL * ex;
      m.position.y = L.baseY + cOff * EXPLODE_GAP * ex;
      m.rotation.y = i * HELIX + cOff * EXPLODE_ROT * ex;
    });

    // Print-head ring rides the build frontier (only during the print-in).
    if (headRef.current) {
      const idx = Math.min(Math.max(Math.floor(frontier), 0), LAYERS - 1);
      const active = loadP < 1;
      headRef.current.position.y = layers[idx].baseY + LAYER_H;
      headRef.current.visible = active;
      const mat = headRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = active ? 0.5 + Math.sin(clock.current * 6) * 0.22 : 0;
    }

    // Rotation: drag momentum, else slow auto-rotate. Fixed display tilt.
    if (groupRef.current) {
      const d = dragRef.current;
      if (!d.active) {
        d.vel *= 0.94;
        d.rot += d.vel + 0.0035;
      }
      groupRef.current.rotation.y = d.rot;
      groupRef.current.rotation.x = -0.52;
    }
  });

  const onDown = (e: any) => {
    dragRef.current.active = true;
    dragRef.current.x = e.clientX;
    (e.target as HTMLElement)?.setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: any) => {
    const d = dragRef.current;
    if (!d.active) return;
    const dx = (e.clientX - d.x) * 0.008;
    d.rot += dx;
    d.vel = dx;
    d.x = e.clientX;
  };
  const onUp = () => {
    dragRef.current.active = false;
  };

  return (
    <group
      ref={groupRef}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerLeave={onUp}
    >
      {layers.map((l, i) => (
        <mesh
          key={i}
          ref={(el) => {
            if (el) meshRefs.current[i] = el;
          }}
          geometry={sliceGeom}
          position={[0, l.baseY, 0]}
          rotation={[0, i * HELIX, 0]}
          scale={[1, 0.001, 1]}
        >
          <meshStandardMaterial
            color="#2c4570"
            metalness={0.15}
            roughness={0.66}
            flatShading
          />
        </mesh>
      ))}

      {/* Print-head frontier ring (accent) */}
      <mesh ref={headRef} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[R_TIP * 1.03, 0.014, 8, 64]} />
        <meshBasicMaterial color="#C8878F" transparent opacity={0} />
      </mesh>
    </group>
  );
}

export default function LayerObject({
  scroll,
}: {
  scroll?: MotionValue<number>;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  // Pause the render loop entirely while the hero is scrolled off-screen —
  // no wasted GPU under the rest of the page.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { threshold: 0.01 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className="h-full w-full">
      <Canvas
        frameloop={active ? "always" : "never"}
        dpr={[1, 1.75]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        camera={{ position: [0, 0.5, 6.4], fov: 42 }}
        style={{ touchAction: "pan-y" }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener(
            "webglcontextlost",
            (e) => e.preventDefault(),
            false
          );
        }}
      >
        <hemisphereLight args={["#dfe4ee", "#3a3038", 0.6]} />
        <directionalLight position={[3, 10, 5]} intensity={1.6} color="#fff4e8" />
        <directionalLight
          position={[-6, 2, -2]}
          intensity={0.35}
          color="#C8878F"
        />
        <GearStack scroll={scroll} />
      </Canvas>
    </div>
  );
}
