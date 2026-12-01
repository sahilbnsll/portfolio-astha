"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { site, type Platform } from "@/content/site";
import { Icon, Sparkle } from "./Icon";

/**
 * One tab per platform: what she owns there, the formats she runs, a few facts, and an
 * illustration of the work itself (a Reel script, a YouTube upload, a LinkedIn / X post).
 */
export function Playbook() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const p = site.playbook[active];

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = site.playbook.length;
    const next = e.key === "ArrowRight" ? (i + 1) % n : e.key === "ArrowLeft" ? (i - 1 + n) % n : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="playbook" aria-labelledby="playbook-title" className="bg-paper py-24 sm:py-28">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end" data-reveal>
          <div>
            <p className="eyebrow text-ink-2">Platform playbook</p>
            <h2 id="playbook-title" className="display mt-3 text-[clamp(3rem,8vw,6.5rem)]">
              Where I <span className="italic text-tomato">grow</span> brands
            </h2>
          </div>
          <p className="max-w-sm text-lg text-ink-2">Each platform has its own rules. Here&rsquo;s what I run on each one.</p>
        </div>

        <div role="tablist" aria-label="Platforms" className="mt-12 flex flex-wrap gap-2" data-reveal>
          {site.playbook.map((t, i) => (
            <button
              key={t.platform}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`tab-${t.platform}`}
              aria-selected={active === i}
              aria-controls={`panel-${t.platform}`}
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={`pill shrink-0 border px-5 text-base ${active === i ? "border-ink bg-ink text-paper" : "border-ink/20 hover:border-ink"}`}
            >
              <Icon name={t.platform} className="h-[18px] w-[18px]" />
              {t.title}
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          id={`panel-${p.platform}`}
          aria-labelledby={`tab-${p.platform}`}
          key={p.platform}
          className="mt-6 grid gap-10 overflow-hidden rounded-[2rem] bg-forest p-6 text-paper sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14"
        >
          <div className="lg:col-span-6">
            <h3 className="display text-[clamp(2.25rem,5vw,3.75rem)] leading-none text-mustard">
              {p.title} <span className="block text-paper">management</span>
            </h3>
            <p className="mt-4 text-xl text-paper/85">{p.tagline}</p>
            <ul className="mt-8 space-y-3">
              {p.does.map((d) => (
                <li key={d} className="flex gap-3 leading-relaxed">
                  <Sparkle className="mt-1.5 h-3.5 w-3.5 shrink-0 text-mustard" />
                  {d}
                </li>
              ))}
            </ul>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Formats">
              {p.formats.map((f) => (
                <li key={f} className="rounded-full border border-paper/30 px-3 py-1.5 text-[13px]">
                  {f}
                </li>
              ))}
            </ul>
            {p.kpis.length > 0 && (
              <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-paper/20 pt-6">
                {p.kpis.map((k) => (
                  <div key={k.label}>
                    <dd className="display num text-[clamp(1.5rem,3vw,2.25rem)] leading-none text-mustard">{k.value}</dd>
                    <dt className="mt-2 text-[13px] leading-snug text-paper/75">{k.label}</dt>
                  </div>
                ))}
              </dl>
            )}
          </div>

          <div className="flex items-center justify-center lg:col-span-6">
            <PlatformMock platform={p.platform} />
          </div>
        </div>
      </div>
    </section>
  );
}

function PlatformMock({ platform }: { platform: Platform }) {
  if (platform === "instagram") return <HooksMock />;
  if (platform === "youtube") return <YouTubeMock />;
  if (platform === "facebook") return <AdsMock />;
  return <LinkedInMock />;
}

/*
 * The three illustrations below are built from her real, published posts (see `work` in
 * site.ts). Each one links to the live post.
 */

const shadow = "shadow-[0_24px_50px_-20px_rgb(0_0_0/0.6)]";

/** BNYPay's real post, with a RegisterKaro video card stacked behind it. */
function LinkedInMock() {
  return (
    <div className="relative w-full max-w-md">
      {/* Back card, in the flow. Its caption sits at the top so the front card only ever
          overlaps the plain lower edge of the video, never text. */}
      <a
        href="https://www.linkedin.com/feed/update/urn:li:ugcPost:7436741409069633536"
        target="_blank"
        rel="noreferrer"
        className={`relative ml-auto block w-[76%] rotate-[3deg] overflow-hidden rounded-2xl bg-white text-[#191919] ${shadow}`}
      >
        <div className="relative aspect-video bg-tomato text-paper">
          <Image src="/images/work/rk-llp.jpg" alt="" fill sizes="320px" className="object-cover object-[50%_30%]" />
          <span className="absolute inset-x-0 top-0 bg-gradient-to-b from-ink/85 via-ink/50 to-transparent px-3 pb-6 pt-2.5">
            <span className="block text-[12px] font-semibold leading-snug">Why so many startups choose an LLP</span>
            <span className="mt-1 block text-[10.5px] text-paper/80">RegisterKaro · 203,926 followers</span>
          </span>
          <span className="absolute bottom-12 right-2 grid h-7 w-7 place-items-center rounded-full bg-paper/90 text-ink">
            <Icon name="play" className="h-3 w-3" />
          </span>
        </div>
      </a>
      <a
        href="https://www.linkedin.com/feed/update/urn:li:activity:7533055154644746241"
        target="_blank"
        rel="noreferrer"
        className={`relative -mt-9 block rotate-[-1.5deg] rounded-2xl bg-white p-5 text-[#191919] ${shadow}`}
      >
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-lg bg-ink font-display text-sm font-bold text-mustard">BP</span>
          <span className="leading-tight">
            <span className="block text-[14px] font-semibold">BNYPay</span>
            <span className="block text-[12px] text-[#666]">Fintech · Payments</span>
          </span>
        </div>
        <p className="mt-3 text-[14px] leading-relaxed">
          Customers don&rsquo;t remember smooth payments.
          <br />
          They remember broken ones. 💳
        </p>
        <div className="relative -mx-5 mt-3 aspect-[16/10] overflow-hidden bg-[#0E1A3A]">
          <Image src="/images/work/bny-smooth-payments.jpg" alt="BNYPay post: Customers don't have to think about them" fill sizes="420px" className="object-cover object-top" />
        </div>
        <div className="mt-3 rounded-xl bg-[#F4F2EE] p-3 text-[12px] leading-snug">
          <span className="font-semibold">BNYPay</span> · first comment
          <br />
          Your turn: what does a seamless experience mean to you? 👇
        </div>
      </a>
    </div>
  );
}

/** Real hooks from JSR Developers' Reels, beside a phone showing one of them. */
function HooksMock() {
  const hooks = [
    "Stop! One wrong decision while building your home could cost you ₹5–10 lakhs.",
    "2D mein confusion… 3D mein conversion. 🔥",
    "Still guessing your home cost? Stop scrolling.",
    "80% complete… aur honestly? abhi se log ruk ke dekh rahe hain. 👀",
    "A dream home is too valuable for random choices.",
  ];
  return (
    <div className="relative grid w-full max-w-md gap-4 sm:grid-cols-[1.3fr_0.7fr] sm:items-center">
      <div className={`rotate-[-1.5deg] rounded-2xl bg-paper p-5 text-ink ${shadow}`}>
        <p className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-2">
          Hooks I wrote <span className="rounded-full bg-tomato px-2 py-0.5 text-paper">JSR</span>
        </p>
        <ol className="mt-4 space-y-3">
          {hooks.map((h, i) => (
            <li key={h} className="grid grid-cols-[1.5rem_1fr] gap-1 text-[13px] leading-snug">
              <span className="num font-semibold text-tomato">{i + 1}</span>
              <span>&ldquo;{h}&rdquo;</span>
            </li>
          ))}
        </ol>
      </div>
      <a
        href="https://www.instagram.com/reel/DW9GAkBj9sp/"
        target="_blank"
        rel="noreferrer"
        aria-label="Watch the Reel on Instagram"
        className={`mx-auto block w-36 rotate-[3deg] rounded-[1.6rem] bg-ink p-1.5 ${shadow}`}
      >
        <div className="relative aspect-[9/16] overflow-hidden rounded-[1.25rem] bg-forest text-white">
          <Image src="/images/work/jsr-DW9GAkBj9sp.jpg" alt="Astha presenting a JSR Developers Reel" fill sizes="144px" className="object-cover" />
          <span className="absolute inset-0 bg-gradient-to-b from-ink/60 via-transparent to-ink/70" />
          <p className="display absolute inset-x-3 top-6 text-[15px] leading-tight">Still guessing your home cost? 🤔</p>
          <span className="absolute bottom-10 left-3 grid h-7 w-7 place-items-center rounded-full bg-paper text-[8px] font-bold text-forest">JSR</span>
          <span className="absolute bottom-3 left-3 right-3 text-[9px] text-white/85">DM &lsquo;HOME&rsquo; to start</span>
          <span className="absolute right-2.5 top-1/2 flex -translate-y-1/2 flex-col gap-3">
            <Icon name="heart" className="h-3.5 w-3.5" />
            <Icon name="comment" className="h-3.5 w-3.5" />
            <Icon name="send" className="h-3.5 w-3.5" />
          </span>
        </div>
      </a>
    </div>
  );
}

/** JSR Developers' real Shorts: the renovation Short as a card, the others as a list. */
function YouTubeMock() {
  const shorts = site.work.filter((w) => w.platform === "youtube");
  const [first, ...rest] = shorts;
  if (!first) return null;
  return (
    <div className="relative w-full max-w-md">
      <a href={first.url} target="_blank" rel="noreferrer" className={`block rotate-[-1.5deg] overflow-hidden rounded-2xl bg-white text-[#0F0F0F] ${shadow}`}>
        <div className="relative aspect-video bg-ink">
          {first.thumb && <Image src={first.thumb} alt="" fill sizes="420px" className="object-cover object-[50%_35%]" />}
          <span className="absolute left-1/2 top-1/2 grid h-10 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-xl bg-[#FF0000] text-white">
            <Icon name="play" className="h-4 w-4" />
          </span>
        </div>
        <div className="flex gap-3 p-4">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-forest text-[9px] font-bold text-paper">JSR</span>
          <span className="leading-tight">
            <span className="block text-[14px] font-semibold">{first.title}</span>
            <span className="mt-1 block text-[12px] text-[#606060]">JSR Developers · Short</span>
          </span>
        </div>
      </a>
      <ul className={`relative mt-3 ml-auto w-[86%] rotate-[2deg] space-y-3 rounded-2xl bg-[#111] p-5 text-white ${shadow}`}>
        <li className="text-[13px] font-semibold">More Shorts</li>
        {rest.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noreferrer" className="flex items-start gap-2 text-[12px] text-white/85 hover:text-mustard">
              <Icon name="youtube" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF4E45]" />
              {s.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * How a Meta lead campaign is set up, and where each lead goes next. It shows her process,
 * not a specific client's results, so it carries no performance numbers.
 */
function AdsMock() {
  const setup = [
    ["Objective", "Leads"],
    ["Ad", "Best organic Reel, recut"],
    ["Audience", "Local, by interest + lookalike"],
    ["Placements", "Instagram Reels & Feed, Facebook"],
    ["Call to action", "Send message / Instant form"],
  ];
  const stages = [
    { label: "New lead", note: "Form or DM comes in" },
    { label: "Contacted", note: "Same-day reply" },
    { label: "Follow-up", note: "Calls and messages" },
    { label: "Meeting", note: "Call or visit booked" },
    { label: "Customer", note: "Handed over or closed" },
  ];
  return (
    <div className="relative w-full max-w-md" aria-hidden>
      <div className={`rotate-[-1.5deg] rounded-2xl bg-white p-5 text-[#1C2B33] ${shadow}`}>
        <p className="flex items-center justify-between text-[12px] font-semibold">
          <span className="flex items-center gap-2">
            <span className="grid h-6 w-6 place-items-center rounded-md bg-[#0866FF] text-white">
              <Icon name="facebook" className="h-3.5 w-3.5" />
            </span>
            Ads Manager · New campaign
          </span>
          <span className="rounded-full bg-[#E7F3FF] px-2 py-0.5 text-[11px] text-[#0866FF]">Lead generation</span>
        </p>
        <dl className="mt-4 divide-y divide-[#E4E6EB]">
          {setup.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 py-2 text-[12.5px]">
              <dt className="text-[#65676B]">{k}</dt>
              <dd className="text-right font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className={`relative mt-3 ml-auto w-[92%] rotate-[1.5deg] rounded-2xl bg-[#111] p-5 text-white ${shadow}`}>
        <p className="text-[13px] font-semibold">From lead to customer</p>
        <ol className="mt-4 grid grid-cols-5 gap-1.5">
          {stages.map((s, i) => (
            <li key={s.label} className="flex flex-col items-center text-center">
              <span className={`grid h-8 w-8 place-items-center rounded-full text-[11px] font-bold ${i === stages.length - 1 ? "bg-mustard text-ink" : "bg-white/10 text-white"}`}>
                {i === stages.length - 1 ? <Icon name="check" className="h-4 w-4" /> : i + 1}
              </span>
              <span className="mt-2 text-[11px] font-semibold leading-tight">{s.label}</span>
              <span className="mt-0.5 text-[9.5px] leading-tight text-white/55">{s.note}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
