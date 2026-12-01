"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { ResumeButton } from "./ResumeButton";
import { Icon, Sparkle, platformLabel } from "./Icon";
import { Marquee } from "./Marquee";
import { sendBrief } from "@/app/actions";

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

type Status = { state: "idle" } | { state: "sending" } | { state: "sent"; name: string } | { state: "error"; message: string };

/**
 * A short brief sent straight to Astha's inbox through Formspree (see src/app/actions.ts).
 * If sending fails, the visitor gets a one-click email link with their message filled in.
 */
function BriefForm() {
  const [reason, setReason] = useState(REASONS[0]);
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [fallback, setFallback] = useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status.state === "sending") return;
    const form = e.currentTarget;
    const f = new FormData(form);
    const input = {
      reason,
      name: String(f.get("name") ?? ""),
      email: String(f.get("email") ?? ""),
      company: String(f.get("company") ?? ""),
      message: String(f.get("message") ?? ""),
      website: String(f.get("website") ?? ""),
    };

    // Prepared in case sending fails: the same brief as a ready-to-send email.
    const subject = `${reason}: ${input.name.trim()}${input.company.trim() ? ` (${input.company.trim()})` : ""}`;
    const body = [`Hi ${site.firstName},`, "", input.message.trim(), "", `${input.name.trim()}${input.company.trim() ? `, ${input.company.trim()}` : ""}`].join("\n");
    setFallback(`mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);

    setStatus({ state: "sending" });
    const res = await sendBrief(input).catch(() => ({ ok: false as const, error: "The message couldn't be sent." }));
    if (res.ok) {
      setStatus({ state: "sent", name: input.name.trim().split(" ")[0] });
      form.reset();
      setReason(REASONS[0]);
    } else {
      setStatus({ state: "error", message: res.error });
    }
  };

  const field =
    "mt-2 block w-full rounded-xl border border-ink/15 bg-paper px-4 py-3 text-[16px] text-ink placeholder:text-ink-2/60 focus:border-ink focus:outline-none focus:ring-2 focus:ring-mustard";

  if (status.state === "sent") {
    return (
      <div className="rounded-[1.75rem] bg-paper p-6 text-ink shadow-[0_10px_0_rgb(var(--ink))] sm:p-8" role="status">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-forest text-paper">
          <Icon name="check" className="h-6 w-6" />
        </span>
        <p className="display mt-5 text-3xl">Thanks, {status.name}!</p>
        <p className="mt-2 text-ink-2">Your brief is in {site.firstName}&rsquo;s inbox. She usually replies within a day or two.</p>
        <button type="button" onClick={() => setStatus({ state: "idle" })} className="pill mt-6 min-h-11 border border-ink/20 px-5 hover:border-ink">
          Send another
        </button>
      </div>
    );
  }

  const sending = status.state === "sending";

  return (
    <form onSubmit={onSubmit} className="rounded-[1.75rem] bg-paper p-6 text-ink shadow-[0_10px_0_rgb(var(--ink))] sm:p-8" aria-labelledby="brief-title" aria-busy={sending}>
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
          Your email
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
      </div>
      <label className="mt-5 block text-sm font-semibold">
        Company or brand <span className="font-normal text-ink-2">(optional)</span>
        <input name="company" autoComplete="organization" className={field} />
      </label>
      <label className="mt-5 block text-sm font-semibold">
        Message
        <textarea name="message" required rows={4} placeholder="A line or two about the role, brand or project." className={`${field} resize-y`} />
      </label>
      {/* Honeypot: hidden from people, irresistible to bots. */}
      <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {status.state === "error" && (
        <p role="alert" className="mt-5 rounded-xl bg-tomato/10 px-4 py-3 text-sm text-ink">
          {status.message}{" "}
          <a href={fallback} className="font-semibold underline decoration-tomato decoration-2 underline-offset-2">
            Send it by email instead
          </a>{" "}
          or write to {site.email}.
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] text-ink-2">Goes straight to {site.firstName}&rsquo;s inbox.</p>
        <button
          type="submit"
          disabled={sending}
          className="pill min-h-12 bg-tomato px-6 text-paper hover:-translate-y-0.5 hover:shadow-[0_6px_0_rgb(var(--ink))] disabled:translate-y-0 disabled:cursor-wait disabled:opacity-70 disabled:shadow-none"
        >
          {sending ? "Sending…" : "Send brief"} <Icon name="send" className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
