"use client";

import { useEffect } from "react";

/**
 * Turns on scroll reveals for every [data-reveal] element. Elements already on screen are
 * marked shown before the hiding class goes on, so there is no flash and no content is ever
 * hidden when JavaScript is off.
 */
export function RevealObserver() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const vh = window.innerHeight;
    for (const el of els) {
      if (el.getBoundingClientRect().top < vh * 0.95) el.dataset.shown = "true";
    }
    document.documentElement.classList.add("js-reveal");

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).dataset.shown = "true";
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    els.filter((el) => el.dataset.shown !== "true").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
