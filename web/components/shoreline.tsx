"use client";

import { useEffect, useState } from "react";

/** The hero's bottom backdrop: a misty shoreline that drifts slightly with the mouse. */
export function Shoreline() {
  const [o, setO] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setO({ x: Number((-nx * 3).toFixed(2)), y: Number((-ny * 1.5).toFixed(2)) });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div className="shore" aria-hidden="true">
      <div className="shore-inner" style={{ transform: `translate3d(${o.x}px, ${o.y}px, 0)` }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative, masked, no layout shift */}
        <img src="/shoreline.jpg" alt="" />
        <div className="shore-shimmer" />
      </div>
    </div>
  );
}
