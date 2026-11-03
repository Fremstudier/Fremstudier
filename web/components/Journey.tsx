"use client";

import { useEffect, useRef } from "react";

// Draws the flight path from Norway to the USA as the section scrolls into view.
export function Journey({ svg }: { svg: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    const path = box?.querySelector<SVGPathElement>("#jp");
    const drawn = box?.querySelector<SVGPathElement>("#jpd");
    const plane = box?.querySelector<SVGGElement>("#plane");
    if (!box || !path || !drawn || !plane) return;
    const len = path.getTotalLength();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    // Phones crop to the span between the two shores so both Norge and USA stay in view.
    const narrow = window.matchMedia("(max-width: 860px)");
    const svgs = [...box.querySelectorAll<SVGSVGElement>("svg")];
    const fit = () => {
      const vb = narrow.matches ? "120 0 1360 560" : "0 0 1600 560";
      svgs.forEach((s) => s.setAttribute("viewBox", vb));
      box.style.aspectRatio = narrow.matches ? "1360 / 560" : "";
    };
    fit();
    narrow.addEventListener("change", fit);

    const draw = () => {
      frame = 0;
      const r = box.getBoundingClientRect();
      const vh = window.innerHeight;
      const t = reduce.matches ? 1 : Math.max(0, Math.min(1, (vh * 0.85 - r.top) / (vh * 0.85 + r.height * 0.2)));
      const a = path.getPointAtLength(len * t);
      const b = path.getPointAtLength(Math.min(len, len * t + 2));
      drawn.setAttribute("stroke-dasharray", `${len * t} 9999`);
      plane.setAttribute("transform", `translate(${a.x} ${a.y}) rotate(${(Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI})`);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    draw();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      narrow.removeEventListener("change", fit);
    };
  }, []);

  return <div className="journey" ref={ref} aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />;
}
