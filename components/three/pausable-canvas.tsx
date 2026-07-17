"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";

type CanvasProps = React.ComponentProps<typeof Canvas>;

/**
 * Shared R3F canvas wrapper used by every 3D moment on the page (hero,
 * Materials, CTA). Pauses the render loop entirely (`frameloop: never`) while
 * scrolled off-screen, and recovers gracefully from GPU context loss. Keeps the
 * three WebGL instances cheap and consistent.
 */
export function PausableCanvas({ children, ...props }: CanvasProps) {
  const { onCreated, frameloop: _ignore, ...rest } = props;
  const wrapRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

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
        {...rest}
        frameloop={active ? "always" : "never"}
        onCreated={(state) => {
          state.gl.domElement.addEventListener(
            "webglcontextlost",
            (e) => e.preventDefault(),
            false
          );
          onCreated?.(state);
        }}
      >
        {children}
      </Canvas>
    </div>
  );
}
