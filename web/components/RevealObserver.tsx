"use client";

import { useEffect } from "react";

// Fades `.rv` elements in once as they enter the viewport. Without JS they are
// simply visible; elements already on screen at load are left alone.
export function RevealObserver() {
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>(".rv")].filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight,
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).dataset.visible = "true";
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el, i) => {
      el.dataset.visible = "false";
      el.style.transitionDelay = `${el.dataset.delay ?? (i % 4) * 60}ms`;
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return null;
}
