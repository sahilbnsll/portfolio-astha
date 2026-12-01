"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { Icon, Sparkle } from "./Icon";
import { ResumeButton } from "./ResumeButton";

const nav = [
  { href: "/#about", label: "About" },
  { href: "/#playbook", label: "Platforms" },
  { href: "/#work", label: "Work" },
  { href: "/#content", label: "Content" },
  { href: "/#process", label: "Process" },
  { href: "/#resume", label: "Resume" },
];

/** `solid`: pages without the dark hero start with the cream bar instead of a transparent one. */
export function Header({ solid: alwaysSolid = false }: { solid?: boolean } = {}) {
  const [scrolled, setSolid] = useState(false);
  const solid = alwaysSolid || scrolled;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const onDark = !solid && !open;

  return (
    <header
      id="top"
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ease-out ${
        onDark ? "bg-transparent text-paper" : "border-b border-ink/10 bg-paper/90 text-ink backdrop-blur-md"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-full focus:bg-mustard focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <a href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <Sparkle className="h-6 w-6 text-tomato" />
          <span className="display text-xl tracking-tight">{site.name}</span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-sm font-medium opacity-85 transition hover:opacity-100">
              {n.label}
            </a>
          ))}
          <ResumeButton variant={onDark ? "outlineDark" : "outline"} label="Download CV" className="hidden min-h-9 px-4 lg:inline-flex" />
          <a href="/#contact" className="pill min-h-9 bg-mustard px-4 text-ink hover:-translate-y-0.5 hover:shadow-[0_6px_0_rgb(var(--ink))]">
            Get in touch!
          </a>
        </nav>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} className="h-6 w-6" />
        </button>
      </div>

      <div id="mobile-nav" hidden={!open} className="border-t border-ink/10 bg-paper md:hidden">
        <nav aria-label="Mobile" className="container-page flex flex-col py-4">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="display border-b border-ink/10 py-4 text-3xl">
              {n.label}
            </a>
          ))}
          <a href="/#contact" onClick={() => setOpen(false)} className="pill mt-6 bg-mustard text-ink">
            Get in touch!
          </a>
          <ResumeButton onClick={() => setOpen(false)} className="mt-3" />
        </nav>
      </div>
    </header>
  );
}
