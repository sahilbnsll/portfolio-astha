"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { ResumeButton } from "./ResumeButton";
import { Icon, Sparkle, platformLabel } from "./Icon";
import { Marquee } from "./Marquee";
import { sendBrief } from "@/app/actions";
import { PaperPlane, type PaperPlaneData } from "@/components/ui/paper-plane";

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
          <LetterForm />
        </div>
        </div>
        <Sparkle className="absolute right-[6%] top-40 hidden h-14 w-14 text-mustard lg:block" animated />
      </div>
    </section>
  );
}

const REASONS = ["Full-time role", "Freelance project", "Reels & on-camera", "Just saying hi"];

/**
 * A letter to Astha that folds into a paper plane and flies off when sent (src/components/ui/paper-plane.tsx).
 * It goes to her inbox through Formspree (src/app/actions.ts); if that fails, the card offers the
 * same letter as a ready-to-send email.
 */
function LetterForm() {
  const [reason, setReason] = useState(REASONS[0]);

  const submit = async (d: PaperPlaneData) => {
    const res = await sendBrief({ reason, name: d.name, email: d.email, company: d.company, message: d.message, website: d.website });
    return res.ok ? { ok: true as const } : { ok: false as const, error: res.error };
  };

  const mailto = (d: PaperPlaneData) => {
    const company = d.company?.trim();
    const subject = `${reason}: ${d.name.trim()}${company ? ` (${company})` : ""}`;
    const body = [`Hi ${site.firstName},`, "", d.message.trim(), "", `${d.name.trim()}${company ? `, ${company}` : ""}`].join("\n");
    return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div>
      <fieldset className="mx-auto max-w-[460px]">
        <legend className="text-sm font-semibold text-paper/90">What&rsquo;s this about?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {REASONS.map((r) => (
            <label
              key={r}
              className={`pill min-h-10 cursor-pointer border px-4 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-paper ${
                reason === r ? "border-ink bg-ink text-paper" : "border-paper/45 text-paper hover:border-paper hover:bg-paper/10"
              }`}
            >
              <input type="radio" name="reason" value={r} checked={reason === r} onChange={() => setReason(r)} className="sr-only" />
              {r}
            </label>
          ))}
        </div>
      </fieldset>
      <PaperPlane
        to={site.firstName}
        className="mt-6"
        onSubmit={submit}
        fallbackHref={mailto}
        sentTitle="Your letter is in the air"
        sentText={(d) => (
          <>
            {site.firstName} will read it soon and reply to <strong className="font-semibold text-ink">{d.email}</strong>, usually within a day or two.
          </>
        )}
      />
      <p className="mx-auto mt-6 max-w-[460px] text-center text-[13px] text-paper/80">Write it, sign it, hit send: it goes straight to {site.firstName}&rsquo;s inbox.</p>
    </div>
  );
}
