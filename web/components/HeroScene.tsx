"use client";

import { useEffect, useRef } from "react";

// Scroll speed and pointer drift per layer. Far layers move more on scroll, near
// layers more with the pointer, which is what reads as depth.
const SCROLL: Record<string, number> = { sky: 0.35, birds: 0.3, far: 0.25, mid: 0.18, near: 0.1, water: 0.05, fore: 0 };
const POINTER: Record<string, number> = { sky: 4, birds: 12, far: 8, mid: 14, near: 22, water: 10, fore: 34 };

export function HeroScene({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = ref.current;
    if (!scene) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const layers = [...scene.querySelectorAll<SVGElement>("[data-ly]")];
    // Scroll is tracked 1:1. Pointer drift eases toward its target from wherever
    // it currently is, so a pointer entering the window never makes layers jump.
    // On phones, anchor the ground layers left so the figure stays in frame.
    const narrow = window.matchMedia("(max-width: 860px)");
    const fit = () => {
      for (const l of layers) {
        if (l.classList.contains("gl")) l.setAttribute("preserveAspectRatio", `${narrow.matches ? "xMinYMax" : "xMidYMax"} slice`);
      }
    };
    fit();
    narrow.addEventListener("change", fit);

    let target = 0;
    let mx = 0;
    let frame = 0;

    const draw = () => {
      frame = 0;
      if (reduce.matches) {
        layers.forEach((l) => (l.style.transform = ""));
        return;
      }
      mx += (target - mx) * 0.12;
      if (Math.abs(target - mx) < 0.0005) mx = target;
      const y = Math.min(window.scrollY, 1200);
      for (const l of layers) {
        const k = l.dataset.ly!;
        l.style.transform = `translate3d(${(mx * -POINTER[k]).toFixed(1)}px,${(y * SCROLL[k]).toFixed(1)}px,0)`;
      }
      if (mx !== target) schedule();
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const onPointer = (e: PointerEvent) => {
      if (!finePointer.matches) return;
      target = e.clientX / window.innerWidth - 0.5;
      schedule();
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    reduce.addEventListener("change", schedule);
    draw();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("pointermove", onPointer);
      reduce.removeEventListener("change", schedule);
      narrow.removeEventListener("change", fit);
    };
  }, []);

  return (
    <div className="scene" ref={ref}>
      {children}
    </div>
  );
}
