"use client";

import { useEffect, useRef } from "react";

export default function HeroVisual() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf;
    const parent = el.parentElement;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.transform = `perspective(1200px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
      });
    };
    const onLeave = () => {
      el.style.transform = "perspective(1200px) rotateX(0) rotateY(0)";
    };
    parent?.addEventListener("mousemove", onMove);
    parent?.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      parent?.removeEventListener("mousemove", onMove);
      parent?.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div
        ref={ref}
        className="relative overflow-hidden rounded-2xl border border-primary-200/80 bg-primary-950 shadow-2xl shadow-primary-950/30 transition-transform duration-300 ease-out dark:border-primary-400/20"
      >
        <div
          className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[5/6] lg:aspect-[4/5]"
          style={{ height: "min(62vh, 560px)" }}
        >
          <img
            src="https://as1.ftcdn.net/v2/jpg/03/85/14/92/1000_F_385149225_sIyp2w53q28n0ihuNw4ms82AxcHhDHRw.jpg"
            alt="Intern collaborating on a project"
            className="h-full w-full object-cover object-[center_28%] transition-transform duration-[1200ms] hover:scale-[1.05]"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-primary-950/90 via-primary-950/10 to-primary-900/10"
          />

          <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/20 bg-primary-950/55 p-4 text-white shadow-xl backdrop-blur-md sm:inset-x-6 sm:bottom-6 sm:p-5">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primary-200">
                  Loyanox workspace
                </p>
                <h2 className="mt-1 text-lg font-bold tracking-tight sm:text-xl">
                  Build. Submit. Grow.
                </h2>
              </div>
              <span className="hidden rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[10px] font-semibold sm:inline-flex">
                Real project experience
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
