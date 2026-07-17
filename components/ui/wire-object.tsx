"use client";

import { useEffect, useRef } from "react";

type V3 = [number, number, number];

/**
 * Lightweight rotating wireframe object rendered on a 2D canvas.
 * No WebGL / three.js — projects a nested cube lattice with a soft depth
 * fade. Reacts subtly to the pointer and honours prefers-reduced-motion.
 */
export function WireObject({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let raf = 0;
    let t = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    }
    resize();
    window.addEventListener("resize", resize);

    // Build a cube lattice: outer cube, inner cube, and connecting struts.
    const S = 1;
    const cube = (s: number): V3[] => [
      [-s, -s, -s],
      [s, -s, -s],
      [s, s, -s],
      [-s, s, -s],
      [-s, -s, s],
      [s, -s, s],
      [s, s, s],
      [-s, s, s],
    ];
    const edges: [number, number][] = [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
      [4, 5],
      [5, 6],
      [6, 7],
      [7, 4],
      [0, 4],
      [1, 5],
      [2, 6],
      [3, 7],
    ];

    const outer = cube(S);
    const inner = cube(S * 0.46);

    function rotate([x, y, z]: V3, ax: number, ay: number): V3 {
      // rotate Y then X
      let c = Math.cos(ay),
        s = Math.sin(ay);
      let x1 = c * x + s * z;
      let z1 = -s * x + c * z;
      c = Math.cos(ax);
      s = Math.sin(ax);
      const y1 = c * y - s * z1;
      const z2 = s * y + c * z1;
      return [x1, y1, z2];
    }

    function draw() {
      if (!canvas || !ctx) return;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // ease pointer very slowly — heavy, weighted drift rather than tracking
      pointer.current.x += (pointer.current.tx - pointer.current.x) * 0.018;
      pointer.current.y += (pointer.current.ty - pointer.current.y) * 0.018;

      // slow, deliberate base rotation with only a subtle response to the pointer
      const ax = t * 0.16 + pointer.current.y * 0.16;
      const ay = t * 0.22 + pointer.current.x * 0.2;

      const cx = w / 2;
      const cy = h / 2;
      const scale = Math.min(w, h) * 0.27;
      const camZ = 4.2;

      const project = (p: V3) => {
        const r = rotate(p, ax, ay);
        const persp = 1 / (camZ - r[2]);
        return {
          x: cx + r[0] * persp * scale * camZ,
          y: cy + r[1] * persp * scale * camZ,
          depth: r[2],
        };
      };

      const drawFrame = (verts: V3[], baseAlpha: number, color: string) => {
        for (const [a, b] of edges) {
          const pa = project(verts[a]);
          const pb = project(verts[b]);
          const d = (pa.depth + pb.depth) / 2;
          const alpha = baseAlpha * (0.35 + (d + S) / (2 * S) * 0.65);
          ctx.strokeStyle = color.replace("ALPHA", alpha.toFixed(3));
          ctx.lineWidth = (0.6 + (d + S) / (2 * S) * 1.3) * dpr;
          ctx.beginPath();
          ctx.moveTo(pa.x, pa.y);
          ctx.lineTo(pb.x, pb.y);
          ctx.stroke();
        }
      };

      // struts connecting outer→inner vertices
      ctx.strokeStyle = "rgba(201,168,108,ALPHA)";
      for (let i = 0; i < 8; i++) {
        const pa = project(outer[i]);
        const pb = project(inner[i]);
        const d = (pa.depth + pb.depth) / 2;
        const alpha = 0.22 * (0.4 + (d + S) / (2 * S) * 0.6);
        ctx.strokeStyle = `rgba(201,168,108,${alpha.toFixed(3)})`;
        ctx.lineWidth = 0.7 * dpr;
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
      }

      drawFrame(outer, 0.9, "rgba(27,41,81,ALPHA)");
      drawFrame(inner, 0.8, "rgba(212,146,154,ALPHA)");

      // vertex nodes on outer cube
      for (const v of outer) {
        const p = project(v);
        const alpha = 0.4 + (p.depth + S) / (2 * S) * 0.6;
        ctx.fillStyle = `rgba(201,168,108,${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.2 * dpr, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduce) t += 0.0016;
      raf = requestAnimationFrame(draw);
    }

    draw();

    function onPointer(e: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      pointer.current.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.current.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    }
    window.addEventListener("pointermove", onPointer);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden />;
}
