"use client";

import { useEffect, useState } from "react";
import { siLinkedin, siWhatsapp, siX } from "simple-icons";
import { Icon } from "./Icon";

/** light: on cream. dark: on ink/forest. red: on the tomato sections (full-strength cream for contrast). */
type Tone = "light" | "dark" | "red";

/**
 * Share links for a page: the phone's own share sheet where it exists, plus LinkedIn, WhatsApp,
 * X, email and copy-link. Plain links, so nothing third-party loads until someone taps one.
 */
export function ShareBar({ url, title, text, tone = "light", label = "Share", className = "" }: { url: string; title: string; text?: string; tone?: Tone; label?: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);

  useEffect(() => setCanShare(typeof navigator !== "undefined" && typeof navigator.share === "function"), []);

  const blurb = text ?? title;
  const e = encodeURIComponent;
  const links = [
    { name: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${e(url)}`, icon: siLinkedin },
    { name: "WhatsApp", href: `https://wa.me/?text=${e(`${blurb} ${url}`)}`, icon: siWhatsapp },
    { name: "X", href: `https://x.com/intent/post?text=${e(blurb)}&url=${e(url)}`, icon: siX },
  ];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this link", url);
    }
  };

  const native = async () => {
    try {
      await navigator.share({ title, text: blurb, url });
    } catch {
      /* closed the share sheet */
    }
  };

  const btn =
    tone !== "light"
      ? `${tone === "red" ? "border-paper/60" : "border-paper/25"} text-paper hover:border-paper hover:bg-paper/10`
      : "border-ink/20 text-ink hover:border-ink hover:bg-ink/[0.04]";

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <span className={`mr-1 text-[12px] font-semibold uppercase tracking-[0.16em] ${tone === "red" ? "text-paper" : tone === "dark" ? "text-paper/60" : "text-ink-2"}`}>{label}</span>
      {canShare && (
        <button type="button" onClick={native} className={`pill min-h-10 border px-4 ${btn}`}>
          <Icon name="send" className="h-4 w-4" /> Share…
        </button>
      )}
      {links.map((l) => (
        <a
          key={l.name}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share on ${l.name} (opens in a new tab)`}
          title={`Share on ${l.name}`}
          className={`grid h-10 w-10 place-items-center rounded-full border transition duration-200 hover:-translate-y-0.5 ${btn}`}
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
            <path d={l.icon.path} />
          </svg>
        </a>
      ))}
      <a
        href={`mailto:?subject=${e(title)}&body=${e(`${blurb}\n\n${url}`)}`}
        aria-label="Share by email"
        title="Share by email"
        className={`grid h-10 w-10 place-items-center rounded-full border transition duration-200 hover:-translate-y-0.5 ${btn}`}
      >
        <Icon name="mail" className="h-4 w-4" />
      </a>
      <button type="button" onClick={copy} className={`pill min-h-10 border px-4 ${btn}`} aria-live="polite">
        <Icon name={copied ? "check" : "copy"} className="h-4 w-4" />
        {copied ? "Link copied" : "Copy link"}
      </button>
    </div>
  );
}
