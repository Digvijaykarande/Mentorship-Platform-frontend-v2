"use client";

import { useEffect, useRef } from "react";

/* Small decorative shapes: x/y in %, size in px, depth = how strongly they follow the pointer. */
const SHAPES = [
  { x: 8, y: 18, size: 14, kind: "square", depth: 14, delay: 0 },
  { x: 90, y: 14, size: 10, kind: "dot", depth: 22, delay: 1.2 },
  { x: 14, y: 62, size: 10, kind: "dot", depth: 18, delay: 2.4 },
  { x: 84, y: 56, size: 18, kind: "square", depth: 10, delay: 0.6 },
  { x: 48, y: 86, size: 12, kind: "square", depth: 16, delay: 3 },
  { x: 70, y: 32, size: 8, kind: "dot", depth: 26, delay: 1.8 },
  { x: 30, y: 38, size: 8, kind: "dot", depth: 20, delay: 2.8 },
];

const GRID =
  "linear-gradient(var(--glow-line) 1px, transparent 1px), linear-gradient(90deg, var(--glow-line) 1px, transparent 1px)";

/**
 * Interactive layer on top of the static grid:
 *  - grid squares light up around the cursor (a brighter copy of the grid revealed by a soft mask)
 *  - small squares and dots float and drift slightly with the pointer
 * Pointer effects are skipped on touch devices and for reduced-motion users.
 */
export default function InteractiveBackground() {
  const glowRef = useRef(null);
  const shapesRef = useRef(null);

  useEffect(() => {
    const glow = glowRef.current;
    const shapes = shapesRef.current;
    if (!glow || !shapes) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let raf = 0;
    let last = null;

    const apply = () => {
      raf = 0;
      if (!last) return;
      const host = glow.parentElement.getBoundingClientRect();
      glow.style.setProperty("--mx", `${last.x - host.left}px`);
      glow.style.setProperty("--my", `${last.y - host.top}px`);
      glow.style.opacity = "1";
      shapes.style.setProperty("--px", `${last.x / window.innerWidth - 0.5}`);
      shapes.style.setProperty("--py", `${last.y / window.innerHeight - 0.5}`);
    };
    const onMove = (e) => {
      last = { x: e.clientX, y: e.clientY };
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      glow.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const mask = "radial-gradient(220px circle at var(--mx, -400px) var(--my, -400px), #000 0%, transparent 100%)";

  return (
    <>
      {/* Brighter grid revealed around the cursor. Lives on the page-height layer so it scrolls with the content. */}
      <div
        ref={glowRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 [--glow-line:rgba(45,91,255,0.22)] dark:[--glow-line:rgba(96,144,255,0.26)]"
        style={{ backgroundImage: GRID, backgroundSize: "56px 56px", maskImage: mask, WebkitMaskImage: mask }}
      />

      {/* Floating shapes, fixed to the viewport so they stay in view while scrolling. */}
      <div ref={shapesRef} aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {SHAPES.map(({ x, y, size, kind, depth, delay }, i) => (
          <div
            key={i}
            className="absolute transition-transform duration-500 ease-out"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              transform: `translate(calc(var(--px, 0) * ${depth}px), calc(var(--py, 0) * ${depth}px))`,
            }}
          >
            <span
              className={
                kind === "square"
                  ? "block rotate-12 rounded-[3px] border border-primary-300/70 bg-primary-100/40 anim-float dark:border-primary-400/40 dark:bg-primary-500/10"
                  : "block rounded-full bg-tertiary-400/70 anim-float dark:bg-tertiary-300/60"
              }
              style={{ width: size, height: size, animationDelay: `${delay}s` }}
            />
          </div>
        ))}
      </div>
    </>
  );
}
