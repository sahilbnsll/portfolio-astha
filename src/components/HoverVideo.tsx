"use client";

import { useRef } from "react";

/**
 * A muted clip that plays while the tile is hovered or focused and rests on its poster otherwise.
 * Nothing loads until the first hover (preload="none"), and reduced-motion users get the poster.
 */
export function HoverVideo({ src, poster, label }: { src: string; poster?: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const play = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    ref.current?.play().catch(() => {});
  };
  const stop = () => {
    const v = ref.current;
    if (!v) return;
    v.pause();
    v.currentTime = 0;
  };
  return (
    <div className="absolute inset-0" onMouseEnter={play} onMouseLeave={stop} onFocus={play} onBlur={stop} tabIndex={0} aria-label={`${label} (video preview)`}>
      <video ref={ref} src={src} poster={poster} muted loop playsInline preload="none" className="h-full w-full object-cover" aria-hidden />
    </div>
  );
}
