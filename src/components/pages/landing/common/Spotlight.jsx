"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Client-only pointer spotlight. Kept out of LandingBits so LandingBits
 * stays server-safe and can keep accepting Lucide icon props.
 */
export function Spotlight({ children, className, dark = false, ...rest }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <div ref={ref} onMouseMove={onMove} className={cn("relative", className)} {...rest}>
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100",
          dark
            ? "bg-[radial-gradient(300px_circle_at_var(--mx,50%)_var(--my,50%),rgba(0,209,255,0.10),transparent_70%)]"
            : "bg-[radial-gradient(300px_circle_at_var(--mx,50%)_var(--my,50%),rgba(45,91,255,0.10),transparent_70%)]",
        )}
      />
      {children}
    </div>
  );
}