"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Scales a fixed-width page (the A4 resume) down to fit narrow screens, like a document viewer.
 * Uses CSS `zoom` so the layout height shrinks with it; print always uses the real size.
 */
export function FitToWidth({ width, gutter = 32, children }: { width: number; gutter?: number; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const update = () => setScale(Math.min(1, (window.innerWidth - gutter) / width));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [width, gutter]);

  return (
    <div ref={ref} className="fit-to-width shrink-0" style={{ zoom: scale } as React.CSSProperties}>
      {children}
    </div>
  );
}
