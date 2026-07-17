/**
 * Static, dependency-free representation of the printed part (a gear / hub).
 * Shown for prefers-reduced-motion, low-power/mobile, and while the 3D scene
 * lazy-loads — so the "layer by layer" moment is never simply skipped.
 */
export function HeroFallback() {
  const cx = 200;
  const cy = 210;
  const teeth = 16;
  const rRoot = 118;
  const rTip = 150;
  const per = (Math.PI * 2) / teeth;

  const prof: [number, number][] = [
    [0.0, rRoot],
    [0.06, rRoot],
    [0.16, rTip],
    [0.34, rTip],
    [0.44, rRoot],
    [0.5, rRoot],
    [0.75, rRoot],
  ];

  const pts: string[] = [];
  for (let i = 0; i < teeth; i++) {
    for (const [f, r] of prof) {
      const a = (i + f) * per - Math.PI / 2;
      pts.push(`${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`);
    }
  }

  const holes = Array.from({ length: 6 }, (_, i) => {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    return { x: cx + Math.cos(a) * 72, y: cy + Math.sin(a) * 72 };
  });

  // faint stacked layer ellipses beneath (implies the print build)
  const layers = Array.from({ length: 9 }, (_, i) => cy + 150 + i * 9);

  return (
    <svg
      viewBox="0 0 400 460"
      className="h-full w-full"
      role="img"
      aria-label="A precision-printed gear shown in plan view"
    >
      {layers.map((y, i) => (
        <ellipse
          key={i}
          cx={cx}
          cy={y}
          rx={150 - i * 4}
          ry={38 - i * 3}
          fill="none"
          stroke="#1B2A48"
          strokeWidth="1"
          opacity={0.12 - i * 0.012}
        />
      ))}

      {/* gear body */}
      <polygon
        points={pts.join(" ")}
        fill="none"
        stroke="#1B2A48"
        strokeWidth="1.4"
      />
      <circle cx={cx} cy={cy} r={100} fill="none" stroke="#1B2A48" strokeWidth="1" opacity={0.5} />
      {/* central bore */}
      <circle cx={cx} cy={cy} r={44} fill="none" stroke="#1B2A48" strokeWidth="1.4" />
      {/* lightening holes */}
      {holes.map((h, i) => (
        <circle key={i} cx={h.x} cy={h.y} r={17} fill="none" stroke="#1B2A48" strokeWidth="1.2" />
      ))}
      {/* rose print-head sweep on the top tooth */}
      <line
        x1={cx - 150}
        y1={cy - 60}
        x2={cx + 150}
        y2={cy - 60}
        stroke="#C8878F"
        strokeWidth="1.5"
        opacity={0.9}
      />
      {/* centre cross-hair */}
      <line x1={cx - 10} y1={cy} x2={cx + 10} y2={cy} stroke="#DBCDBA" strokeWidth="1" />
      <line x1={cx} y1={cy - 10} x2={cx} y2={cy + 10} stroke="#DBCDBA" strokeWidth="1" />
    </svg>
  );
}
