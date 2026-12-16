"use client";

import { useEffect, useRef } from "react";

/**
 * Layered grey hills that step down from fog-white into the black footer,
 * like the horizon in the reference. Each layer drifts at its own rate as
 * you scroll, for a gentle parallax.
 */
const LAYERS = [
  { fill: "#d9d9d9", d: "M0 60 C 180 20, 360 20, 540 50 S 900 90, 1080 50 S 1320 10, 1440 40 V 220 H 0 Z", rate: 0.1 },
  { fill: "#b2b2b2", d: "M0 90 C 200 50, 380 70, 560 95 S 940 120, 1120 80 S 1340 55, 1440 75 V 220 H 0 Z", rate: 0.16 },
  { fill: "#989898", d: "M0 110 C 160 85, 340 100, 520 120 S 880 150, 1060 115 S 1320 90, 1440 105 V 220 H 0 Z", rate: 0.22 },
  { fill: "#808080", d: "M0 130 C 220 110, 420 125, 620 140 S 980 165, 1180 135 S 1380 120, 1440 128 V 220 H 0 Z", rate: 0.28 },
  { fill: "#4b4b4b", d: "M0 150 C 180 135, 380 145, 580 160 S 940 185, 1140 158 S 1360 145, 1440 152 V 220 H 0 Z", rate: 0.34 },
  { fill: "#2b2b2b", d: "M0 170 C 240 158, 460 168, 680 178 S 1040 198, 1240 178 S 1400 168, 1440 172 V 220 H 0 Z", rate: 0.4 },
  { fill: "#000000", d: "M0 192 C 200 184, 420 190, 640 198 S 1000 212, 1220 198 S 1400 190, 1440 194 V 220 H 0 Z", rate: 0 },
];

export default function Hills() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const paths = Array.from(el.querySelectorAll<SVGPathElement>("path"));
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      // 0 when the hills enter at the bottom of the screen, 1 when they reach the top
      const t = Math.max(0, Math.min(1, 1 - r.top / window.innerHeight));
      paths.forEach((p, i) => {
        const rate = LAYERS[i].rate;
        p.style.transform = `translateY(${((1 - t) * rate * 120).toFixed(1)}px)`;
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className="hills" aria-hidden="true">
      <svg viewBox="0 0 1440 220" preserveAspectRatio="none">
        {LAYERS.map((l) => (
          <path key={l.fill} d={l.d} fill={l.fill} />
        ))}
      </svg>
    </div>
  );
}
