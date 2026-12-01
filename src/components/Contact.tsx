"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { ResumeButton } from "./ResumeButton";
import { Icon, Sparkle, platformLabel } from "./Icon";
import { Marquee } from "./Marquee";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-tomato text-paper">
      <div className="border-b border-paper/25 py-4 text-paper">
        <Marquee items={["Let's talk", "Let's create", "Let's grow"]} itemClassName="text-[clamp(1.75rem,4vw,3rem)]" duration={30} />
      </div>

      <div className="container-page py-24 sm:py-28">
        <p className="eyebrow text-paper/80" data-reveal>
          {site.availability}
        </p>
        <h2 id="contact-title" className="display mt-4 max-w-5xl text-[clamp(3rem,9vw,7.5rem)] leading-[0.92]" data-reveal>
          Let&rsquo;s make your feed impossible to scroll past.
        </h2>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col gap-8 lg:col-span-5" data-reveal>
          <div className="flex flex-col items-start gap-3">
            <a
              href={`mailto:${site.email}`}
              className="display break-all text-[clamp(1.5rem,3.2vw,2.25rem)] underline decoration-mustard decoration-[3px] underline-offset-[10px] hover:decoration-paper"
            >
              {site.email}
            </a>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={copy}
                className="pill min-h-10 border border-paper/40 px-4 hover:border-paper hover:bg-paper/10"
                aria-live="polite"
              >
                <Icon name={copied ? "check" : "copy"} className="h-4 w-4" />
                {copied ? "Copied!" : "Copy email"}
              </button>
              <ResumeButton variant="outlineDark" label="Download resume (PDF)" className="min-h-10 px-4" />
            </div>
          </div>

          {site.bookingUrl && (
            <a
              href={site.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="pill min-h-14 self-start bg-mustard px-7 text-base text-ink shadow-[0_6px_0_rgb(var(--ink))] hover:-translate-y-0.5 hover:shadow-[0_8px_0_rgb(var(--ink))]"
            >
              <Icon name="calendar" className="h-5 w-5" /> Book a free 20-min call
            </a>
          )}

        <ul className="grid gap-px overflow-hidden rounded-2xl bg-paper/25">
          {site.socials.map((s) => (
            <li key={s.platform} className="bg-tomato">
              <a href={s.url} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-4 p-6 transition-colors hover:bg-paper/10">
                <span className="flex items-center gap-3">
                  <Icon name={s.platform} className="h-6 w-6" />
                  <span>
                    <span className="block text-sm text-paper/75">{platformLabel[s.platform]}</span>
                    <span className="block font-semibold">{s.handle}</span>
                  </span>
                </span>
                <Icon name="arrow" className="h-5 w-5 -rotate-45 transition group-hover:rotate-0" />
              </a>
            </li>
          ))}
        </ul>
        </div>

        <div className="lg:col-span-7" data-reveal style={{ ["--reveal-delay" as string]: "100ms" }}>
          <BriefForm />
        </div>
        </div>
        <Sparkle className="absolute right-[6%] top-40 hidden h-14 w-14 text-mustard lg:block" animated />
      </div>
    </section>
  );
}

const REASONS = ["Full-time role", "Freelance project", "Reels & on-camera", "Just saying hi"];

/**
 * A short brief that opens the visitor's email app with everything filled in. No server and no
 * stored data: the message goes from their inbox to hers.
 */
function BriefForm() {
  const [reason, setReason] = useState(REASONS[0]);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const company = String(f.get("company") ?? "").trim();
    const message = String(f.get("message") ?? "").trim();
    const subject = `${reason}: ${name}${company ? ` (${company})` : ""}`;
    const body = [`Hi ${site.firstName},`, "", message, "", `${name}${company ? `, ${company}` : ""}`].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const field =
    "mt-2 block w-full rounded-xl border border-ink/15 bg-paper px-4 py-3 text-[16px] text-ink placeholder:text-ink-2/60 focus:border-ink focus:outline-none focus:ring-2 focus:ring-mustard";

  return (
    <form onSubmit={onSubmit} className="rounded-[1.75rem] bg-paper p-6 text-ink shadow-[0_10px_0_rgb(var(--ink))] sm:p-8" aria-labelledby="brief-title">
      <p id="brief-title" className="display text-3xl">
        Send a quick brief
      </p>
      <fieldset className="mt-6">
        <legend className="text-sm font-semibold">What&rsquo;s this about?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {REASONS.map((r) => (
            <label key={r} className={`pill min-h-10 cursor-pointer border px-4 ${reason === r ? "border-ink bg-ink text-paper" : "border-ink/20 hover:border-ink"}`}>
              <input type="radio" name="reason" value={r} checked={reason === r} onChange={() => setReason(r)} className="sr-only" />
              {r}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold">
          Your name
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block text-sm font-semibold">
          Company or brand <span className="font-normal text-ink-2">(optional)</span>
          <input name="company" autoComplete="organization" className={field} />
        </label>
      </div>
      <label className="mt-5 block text-sm font-semibold">
        Message
        <textarea name="message" required rows={4} placeholder="A line or two about the role, brand or project." className={`${field} resize-y`} />
      </label>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] text-ink-2">Opens your email app with this message ready to send.</p>
        <button type="submit" className="pill min-h-12 bg-tomato px-6 text-paper hover:-translate-y-0.5 hover:shadow-[0_6px_0_rgb(var(--ink))]">
          Write the email <Icon name="send" className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
