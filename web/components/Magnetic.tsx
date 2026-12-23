"use client";

import { useEffect } from "react";

const BUTTONS = ".btn, .world-btn, .film-poster-play, .chat-field button";
/** How far outside the edge a button starts to feel the pointer, and how far it may move. */
const REACH = 28;
const PULL = 9;

/**
 * Buttons lean towards the mouse when it comes close, and spring back when it leaves.
 * One listener for the whole site. Touch screens and reduced motion are left alone.
 * It uses `translate`, not `transform`, so press effects and placement keep working.
 */
export function Magnetic() {
  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const moving = new Map<HTMLElement, { x: number; y: number; vx: number; vy: number }>();
    let mouse: { x: number; y: number } | null = null;
    let frame = 0;
    let last = 0;

    /** The nearest button within reach, and where it wants to go. */
    const target = () => {
      if (!mouse || calm.matches) return null;
      // Behind an open dialog nothing should move.
      const root = document.querySelector("dialog[open]") ?? document;
      let best: { el: HTMLElement; x: number; y: number } | null = null;
      let near = REACH;
      for (const el of root.querySelectorAll<HTMLElement>(BUTTONS)) {
        if (el.matches(":disabled")) continue;
        const r = el.getBoundingClientRect();
        if (!r.width) continue;
        const now = moving.get(el);
        const left = r.left - (now?.x ?? 0), top = r.top - (now?.y ?? 0);
        const dx = mouse.x - (left + r.width / 2), dy = mouse.y - (top + r.height / 2);
        const gap = Math.hypot(Math.max(0, Math.abs(dx) - r.width / 2), Math.max(0, Math.abs(dy) - r.height / 2));
        if (gap >= near) continue;
        near = gap;
        // Full pull at the edge, fading to nothing at the end of the reach.
        const force = PULL * (1 - gap / REACH);
        const clamp = (n: number) => Math.max(-1, Math.min(1, n));
        best = { el, x: clamp(dx / (r.width / 2)) * force, y: clamp(dy / (r.height / 2)) * force * 0.7 };
      }
      return best;
    };

    const tick = (time: number) => {
      // Small fixed steps, so it takes the same time on a slow machine as on a fast one.
      const steps = Math.max(1, Math.min(30, Math.round((time - last) / 8)));
      const dt = 0.008;
      last = time;
      const to = target();
      if (to && !moving.has(to.el)) moving.set(to.el, { x: 0, y: 0, vx: 0, vy: 0 });
      let busy = false;
      for (const [el, m] of moving) {
        const x = to?.el === el ? to.x : 0, y = to?.el === el ? to.y : 0;
        // A spring with a hint of bounce.
        for (let i = 0; i < steps; i++) {
          m.vx += ((x - m.x) * 260 - m.vx * 22) * dt;
          m.vy += ((y - m.y) * 260 - m.vy * 22) * dt;
          m.x += m.vx * dt;
          m.y += m.vy * dt;
        }
        const still = Math.abs(x - m.x) + Math.abs(y - m.y) < 0.05 && Math.abs(m.vx) + Math.abs(m.vy) < 0.5;
        if (!still) busy = true;
        if (!el.isConnected || (still && !x && !y)) {
          el.style.removeProperty("translate");
          moving.delete(el);
        } else el.style.setProperty("translate", `${m.x.toFixed(2)}px ${m.y.toFixed(2)}px`);
      }
      frame = busy ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const move = (e: PointerEvent) => {
      mouse = e.pointerType === "mouse" ? { x: e.clientX, y: e.clientY } : null;
      if (mouse || moving.size) wake();
    };
    const leave = () => { mouse = null; wake(); };
    const scroll = () => { if (mouse) wake(); };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
      document.documentElement.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(frame);
      for (const el of moving.keys()) el.style.removeProperty("translate");
    };
  }, []);
  return null;
}
