"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { CountUp } from "@/components/pages/mentor/MentorMotion";

export { CountUp };

/**
 * Renders a stat value, counting up when it is a whole number ("12", "76%", "$40").
 * Anything else (decimals, "4.8/5", text) is shown as-is.
 */
export function AnimatedValue({ value, className, duration = 900, delay = 150 }) {
  const raw = typeof value === "number" ? String(value) : value;
  const match = typeof raw === "string" ? raw.match(/^(\D*)(\d+)(\D*)$/) : null;
  if (!match) return <span className={className}>{value}</span>;
  const [, prefix, digits, suffix] = match;
  return (
    <span className={className}>
      {prefix}
      <CountUp value={Number(digits)} suffix={suffix} duration={duration} delay={delay} />
    </span>
  );
}

const INITIAL = {
  up:    "translate-y-8 opacity-0",
  down:  "-translate-y-8 opacity-0",
  left:  "translate-x-8 opacity-0",
  right: "-translate-x-8 opacity-0",
  scale: "scale-[0.94] opacity-0",
  blur:  "scale-[0.98] blur-[6px] opacity-0",
  fade:  "opacity-0",
};

/**
 * Scroll-triggered reveal.
 * Backwards-compatible: `fade`, `delay`, `as`, `className` all behave as before.
 * New: `direction` ("up" | "down" | "left" | "right" | "scale" | "blur" | "fade").
 */
export function Reveal({
  as: Tag = "div",
  children,
  className,
  delay = 0,
  fade = false,
  direction,
  duration = 700,
  once = true,
  threshold = 0.12,
  ...rest
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const dir = fade ? "fade" : direction || "up";

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          if (once) obs.disconnect();
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold, rootMargin: "0px 0px -60px 0px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [once, threshold]);

  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay}ms`, transitionDuration: `${duration}ms` }}
      className={cn(
        "transition-all ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform motion-reduce:transition-none",
        visible
          ? "translate-x-0 translate-y-0 scale-100 opacity-100 blur-0"
          : INITIAL[dir],
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}