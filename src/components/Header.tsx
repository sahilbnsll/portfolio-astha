"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { Icon } from "./Icon";
import { ResumeButton } from "./ResumeButton";

const nav = [
  { href: "/#about", label: "About" },
  { href: "/#playbook", label: "Platforms" },
  { href: "/#work", label: "Work" },
  { href: "/#content", label: "Content" },
  { href: "/#process", label: "Process" },
  { href: "/#resume", label: "Resume" },
];

/**
 * Site header. It turns solid after the hero, slides away while scrolling down and returns on
 * the way up, shows reading progress along its bottom edge, and on the home page underlines the
 * section in view. `solid`: pages without the dark hero start with the cream bar.
 */
export function Header({ solid: alwaysSolid = false }: { solid?: boolean } = {}) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const solid = alwaysSolid || scrolled;

  // Solid state, hide-on-scroll and the progress line, batched into one frame per scroll.
  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(y > 48);
      if (barRef.current) barRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      const focusInside = headerRef.current?.contains(document.activeElement);
      if (y < 200 || focusInside) setHidden(false);
      else if (y > lastY + 6) setHidden(true);
      else if (y < lastY - 6) setHidden(false);
      lastY = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Which home-page section is in view.
  useEffect(() => {
    const sections = nav.map((n) => document.getElementById(n.href.split("#")[1])).filter(Boolean) as HTMLElement[];
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Menu: Escape closes it, and the page behind it doesn't scroll.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const onDark = !solid && !open;
  const isActive = (href: string) => active !== null && href.endsWith(`#${active}`);

  return (
    <header
      ref={headerRef}
      id="top"
      className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,color,border-color] duration-500 ease-out ${
        hidden && !open ? "-translate-y-full" : "translate-y-0"
      } ${onDark ? "border-b border-transparent bg-transparent text-paper" : "border-b border-ink/10 bg-paper/90 text-ink backdrop-blur-md backdrop-saturate-150"}`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-10 focus:rounded-full focus:bg-mustard focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <a href="/" className="group flex items-center gap-2" onClick={() => setOpen(false)} aria-label={`${site.name}, home`}>
          <span className="display text-xl tracking-tight transition-colors group-hover:text-tomato">{site.name}</span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              aria-current={isActive(n.href) ? "location" : undefined}
              className={`nav-link relative py-1 text-sm font-medium transition-opacity ${isActive(n.href) ? "opacity-100" : "opacity-80 hover:opacity-100"}`}
            >
              {n.label}
            </a>
          ))}
          <ResumeButton variant={onDark ? "outlineDark" : "outline"} label="Download CV" className="min-h-9 px-4" />
          <a href="/#contact" className="pill min-h-9 bg-mustard px-4 text-ink hover:-translate-y-0.5 hover:shadow-[0_6px_0_rgb(var(--ink))]">
            Get in touch!
          </a>
        </nav>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full transition hover:bg-ink/5 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} className="h-6 w-6" />
        </button>
      </div>

      {/* Reading progress. */}
      <span ref={barRef} className="absolute inset-x-0 bottom-[-1px] h-[2px] origin-left scale-x-0 bg-tomato" aria-hidden />

      <div id="mobile-nav" hidden={!open} className="mobile-menu max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-ink/10 bg-paper lg:hidden">
        <nav aria-label="Mobile" className="container-page flex flex-col py-4">
          {nav.map((n, i) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              aria-current={isActive(n.href) ? "location" : undefined}
              className="menu-item group flex items-center justify-between border-b border-ink/10 py-4"
              style={{ ["--i" as string]: i }}
            >
              <span className="display text-3xl">{n.label}</span>
              <Icon name="arrow" className="h-5 w-5 -translate-x-1 opacity-40 transition group-hover:translate-x-0 group-hover:opacity-100" />
            </a>
          ))}
          <a href="/about" onClick={() => setOpen(false)} className="menu-item display border-b border-ink/10 py-4 text-3xl" style={{ ["--i" as string]: nav.length }}>
            More about {site.firstName}
          </a>
          <div className="menu-item mt-6 grid gap-3 sm:grid-cols-2" style={{ ["--i" as string]: nav.length + 1 }}>
            <a href="/#contact" onClick={() => setOpen(false)} className="pill min-h-12 bg-mustard text-ink">
              Get in touch!
            </a>
            <ResumeButton onClick={() => setOpen(false)} className="min-h-12" />
          </div>
        </nav>
      </div>
    </header>
  );
}
