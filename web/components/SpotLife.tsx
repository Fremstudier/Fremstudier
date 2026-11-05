"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Wakes a drawing when it scrolls into view: small loops run only while it is on
// screen, and one-time moves play once. Without JS the drawings are simply still.
export function SpotLife() {
  const pathname = usePathname();

  useEffect(() => {
    const spots = [...document.querySelectorAll<SVGElement>(".spot")];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const el = e.target as SVGElement;
          if (e.isIntersecting) {
            el.dataset.live = "true";
            el.dataset.seen = "true";
          } else {
            delete el.dataset.live;
          }
        }
      },
      { threshold: 0.3 },
    );
    for (const el of spots) {
      if (el.getBoundingClientRect().top > window.innerHeight) el.dataset.wait = "true";
      else el.dataset.seen = "true";
      io.observe(el);
    }
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
