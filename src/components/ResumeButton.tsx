"use client";

import { site } from "@/content/site";
import { Icon } from "./Icon";

const styles = {
  /** Mustard pill with the hard ink shadow, for dark sections. */
  primary: "bg-mustard text-ink hover:-translate-y-0.5 hover:shadow-[0_6px_0_rgb(var(--ink))]",
  /** Outlined, for cream sections. */
  outline: "border border-ink/25 text-ink hover:border-ink",
  /** Outlined, for dark sections. */
  outlineDark: "border border-paper/40 text-paper hover:border-paper hover:bg-paper/10",
  /** Ink pill, for the header. */
  ink: "bg-ink text-paper hover:bg-forest",
};

const fileName = `${site.name.replace(/\s+/g, "_")}_Resume.pdf`;

/**
 * One click does both: opens the resume PDF in a new tab (the link itself) and saves a copy
 * (a second, programmatic link with `download`). Without JavaScript it still opens the PDF.
 * Renders nothing when no resume is set.
 */
export function ResumeButton({
  variant = "outline",
  label = "Download resume",
  className = "",
  onClick,
}: {
  variant?: keyof typeof styles;
  label?: string;
  className?: string;
  onClick?: () => void;
}) {
  if (!site.cvUrl) return null;
  const url = site.cvUrl;

  const startDownload = () => {
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    a.rel = "noopener";
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    a.remove();
    onClick?.();
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={startDownload}
      className={`pill ${styles[variant]} ${className}`}
    >
      <Icon name="download" className="h-4 w-4" />
      {label}
    </a>
  );
}
