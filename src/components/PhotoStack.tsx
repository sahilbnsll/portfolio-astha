"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

const INTERVAL = 4200; // ms each photo stays on top
const TOSS = 520; // ms the top photo takes to slide away before going to the back

/**
 * The hero card as a stack of photos. Every few seconds the top photo is tossed aside and slides
 * to the back, and the next one comes forward. It pauses while hovered or focused and when
 * the tab is hidden, and with reduced motion it stays on the first photo. The dots switch photos
 * by hand.
 */
export function PhotoStack({ className = "" }: { className?: string }) {
  const photos = site.heroPhotos;
  const n = photos.length;
  const [active, setActive] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const paused = useRef(false);
  const tossTimer = useRef<ReturnType<typeof setTimeout>>();

  const goTo = useCallback(
    (next: number) => {
      if (n < 2 || leaving) return;
      setLeaving(true);
      tossTimer.current = setTimeout(() => {
        setActive(next % n);
        setLeaving(false);
      }, TOSS);
    },
    [n, leaving],
  );

  useEffect(() => {
    if (n < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (!paused.current && document.visibilityState === "visible") goTo(active + 1);
    }, INTERVAL);
    return () => clearInterval(id);
  }, [active, goTo, n]);

  useEffect(() => () => clearTimeout(tossTimer.current), []);

  if (n === 0) return null;

  return (
    <div
      className={`relative ${className}`}
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
    >
      {/* The tomato block from the reference, behind the whole stack. */}
      <div className="absolute -left-4 -top-4 h-[88%] w-[88%] rounded-[1.25rem] bg-tomato" aria-hidden />

      {/* `isolate` keeps the cards' z-order inside the stack, so the hero sticker stays on top. */}
      <div className="relative isolate aspect-[4/5]">
        {photos.map((p, i) => {
          // 0 = on top, 1 = just behind, …
          const depth = (i - active + n) % n;
          const tossing = depth === 0 && leaving;
          const transform = tossing
            ? "translate(-38%, 6%) rotate(-14deg) scale(0.92)"
            : depth === 0
              ? "none"
              : `translate(${depth * 5}%, ${depth * -2}%) rotate(${depth * 5}deg) scale(${1 - depth * 0.04})`;
          return (
            <div
              key={p.src}
              aria-hidden={depth !== 0}
              className="absolute inset-0 overflow-hidden rounded-[1.25rem] bg-sand shadow-[0_18px_40px_-18px_rgb(0_0_0/0.55)] ring-1 ring-black/10 transition-[transform,opacity,filter] ease-out motion-reduce:transition-none"
              style={{
                zIndex: n - depth,
                transform,
                opacity: tossing ? 0 : depth > 2 ? 0 : 1,
                filter: depth === 0 ? "none" : "brightness(0.82)",
                transitionDuration: `${TOSS}ms`,
              }}
            >
              <Image
                src={p.src}
                alt={depth === 0 ? p.alt : ""}
                fill
                priority={i === 0}
                sizes="(min-width: 1024px) 30vw, 80vw"
                className="object-cover"
                style={{ objectPosition: p.focus }}
              />
            </div>
          );
        })}
      </div>

      {n > 1 && (
        <div className="absolute -bottom-7 left-1/2 flex -translate-x-1/2 gap-2" role="group" aria-label="Choose photo">
          {photos.map((p, i) => (
            <button
              key={p.src}
              type="button"
              onClick={() => i !== active && goTo(i)}
              aria-label={`Show photo ${i + 1} of ${n}`}
              aria-current={i === active}
              className={`h-2 rounded-full transition-all duration-300 ${i === active ? "w-6 bg-mustard" : "w-2 bg-paper/50 hover:bg-paper"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
