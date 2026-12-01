import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/content/site";
import { Icon, Sparkle } from "@/components/Icon";
import { ToolLogo } from "@/components/ToolLogo";

/**
 * A one-page A4 resume (794 × 1123 CSS px), styled after the reference "Hello, I'm Han!" sheet:
 * cream paper, a forest band with an outlined RESUME echo, a mustard experience plate and a
 * black contact card. Content comes from site.ts, so it never drifts from the portfolio.
 *
 * Export: open /resume/designed and print to PDF (A4, no margins), or run
 *   chrome --headless --no-pdf-header-footer --print-to-pdf=out.pdf http://localhost:3005/resume/designed
 */
export const metadata: Metadata = {
  title: "Resume (designed)",
  description: `${site.name}, ${site.role}. ${site.tagline}`,
  robots: { index: false, follow: false },
};

const experience = [
  {
    years: "Sep 2026 – Now",
    role: "Social Media Executive",
    org: "BNYPay · Fintech",
    text: "LinkedIn for a payments startup: explainer videos, myth-busters and carousels, with first-comment prompts and DM keywords.",
  },
  {
    years: "Jan – Jul 2026",
    role: "Social Media Executive",
    org: "JSR Developers · Gurugram",
    text: "Face of the brand on camera. Reels and Shorts (many with Build Glory), monthly calendars with sales, Saturday site shoots.",
  },
  {
    years: "Internship",
    role: "Social Media Executive Intern",
    org: "RegisterKaro",
    text: "Ran 8–9 client accounts on X and YouTube; wrote and presented explainers for a 203K-follower LinkedIn page.",
  },
  {
    years: "Ongoing",
    role: "Content Creator",
    org: "@astha_11___ · Instagram",
    text: "Brand collabs for Evereve, VEGA and Swahaa Skincare: scripted, shot, presented and captioned.",
  },
];

const skills = [
  "Social media management",
  "Content writing",
  "Scripting",
  "Video creation",
  "Video editing",
  "Meta & Instagram ads",
  "Lead generation",
  "On-camera presenting",
];

const highlights = [
  { value: "203K", label: "followers on the RegisterKaro page I presented for" },
  { value: "8–9", label: "client accounts managed at once" },
  { value: "7", label: "brands, from fintech to skincare" },
  { value: "4", label: "platforms: LinkedIn, Instagram, YouTube, X" },
];

const linkedin = site.socials.find((s) => s.platform === "linkedin");
const instagram = site.socials.find((s) => s.platform === "instagram");

export default function ResumePage() {
  return (
    <>
      <style>{`
        @page { size: A4; margin: 0; }
        html, body { background: #d9d3c7; }
        @media print {
          html, body { background: transparent; }
          .grain::after { display: none; }
          .resume-sheet { box-shadow: none !important; margin: 0 !important; }
        }
        * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      `}</style>

      <main className="flex justify-center py-10 print:py-0">
        <article
          className="resume-sheet relative h-[1123px] w-[794px] overflow-hidden bg-paper text-ink shadow-[0_30px_80px_-30px_rgb(0_0_0/0.45)]"
          aria-label={`${site.name} resume`}
        >
          {/* ── Top bar ─────────────────────────────────────────── */}
          <header className="flex items-center justify-between px-11 pt-8">
            <p className="flex items-center gap-2">
              <Sparkle className="h-5 w-5 text-tomato" />
              <span className="display text-[19px]">{site.name}</span>
            </p>
            <p className="eyebrow text-[9.5px] text-ink-2">
              {site.role} · <span className="text-tomato">Resume {new Date().getFullYear()}</span>
            </p>
          </header>

          {/*
            Every block below is pinned to the A4 sheet (794 × 1123 px), so the page always prints
            as exactly one page. Vertical map: hero 84–400 · forest band 400–760 · experience
            plate 690–1092 · highlights + brands 790–1092.
          */}

          {/* ── Hello ───────────────────────────────────────────── */}
          <div className="absolute left-11 top-[96px] w-[390px]">
            <h1 className="display text-[60px] leading-[0.92]">
              Hello,
              <br />
              I&rsquo;m {site.firstName}!
            </h1>
            <p className="mt-4 text-[11px] leading-[1.6] text-ink-2">
              Social media manager across LinkedIn, Instagram and YouTube. I write, shoot and present content on camera,
              post it on schedule, put money behind what works on Meta, and follow up every lead until it becomes a
              customer. Currently running LinkedIn for BNYPay; MBA in Marketing Management.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {linkedin && (
                <a href={linkedin.url} className="inline-flex items-center gap-1.5 rounded-full bg-tomato px-3.5 py-1.5 text-[10.5px] font-semibold text-paper">
                  <Icon name="linkedin" className="h-3.5 w-3.5" />
                  {linkedin.url.replace("https://www.", "")}
                </a>
              )}
              {instagram && (
                <a href={instagram.url} className="inline-flex items-center gap-1.5 rounded-full border border-ink/30 px-3.5 py-1.5 text-[10.5px] font-semibold">
                  <Icon name="instagram" className="h-3.5 w-3.5" />
                  {instagram.handle}
                </a>
              )}
            </div>
          </div>

          {/* ── Photo on the forest block, pills, contact card ──── */}
          <div className="absolute right-11 top-[84px] h-[330px] w-[300px]">
            <div className="absolute right-0 top-0 h-[250px] w-[236px] bg-forest" />
            <div className="absolute right-[18px] top-[16px] h-[220px] w-[200px] overflow-hidden rounded-t-[100px] bg-sand">
              <Image src="/images/resume-photo.jpg" alt={`Photo of ${site.name}`} fill priority unoptimized sizes="200px" className="object-cover object-[50%_16%]" />
            </div>
            <span className="absolute left-0 top-[44px] z-10 rounded-full bg-mustard px-3.5 py-1.5 text-[10.5px] font-semibold shadow-[0_3px_0_rgb(var(--ink))]">
              {site.location}
            </span>
            <span className="absolute -right-3 top-[176px] z-10 rounded-full bg-mustard px-3.5 py-1.5 text-[10.5px] font-semibold shadow-[0_3px_0_rgb(var(--ink))]">
              <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-forest align-middle" />
              Open to work
            </span>
            <div className="absolute right-0 top-[236px] z-20 w-[236px] bg-ink px-5 pb-3.5 pt-3 text-paper">
              <p className="display text-[21px]">Contact</p>
              <ul className="mt-1.5 space-y-1.5 text-[10.5px]">
                <li className="flex items-center gap-2">
                  <Icon name="pin" className="h-3.5 w-3.5 shrink-0 text-mustard" /> {site.location}
                </li>
                <li className="flex items-center gap-2">
                  <Icon name="mail" className="h-3.5 w-3.5 shrink-0 text-mustard" />
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </li>
                {site.phone && (
                  <li className="flex items-center gap-2">
                    <Icon name="phone" className="h-3.5 w-3.5 shrink-0 text-mustard" /> {site.phone}
                  </li>
                )}
                {linkedin && (
                  <li className="flex items-center gap-2">
                    <Icon name="linkedin" className="h-3.5 w-3.5 shrink-0 text-mustard" /> in/astha-shah465a92230
                  </li>
                )}
              </ul>
            </div>
          </div>

          {/* ── Forest band ─────────────────────────────────────── */}
          <div className="absolute inset-x-0 top-[400px] h-[360px] bg-forest" aria-hidden />
          <p aria-hidden className="display outline-type pointer-events-none absolute right-5 top-[498px] select-none text-right text-[74px] uppercase leading-[0.82] text-mustard/40">
            Resume
            <br />
            Resume
            <br />
            Resume
          </p>

          {/* Education. */}
          <section className="absolute left-11 top-[440px] w-[380px] text-paper">
            <h2 className="display text-[30px] text-mustard">Education</h2>
            <ol className="mt-3.5 space-y-3">
              {site.education.map((e) => (
                <li key={e.title} className="grid grid-cols-[18px_86px_1fr] items-baseline gap-1">
                  <Sparkle className="h-3 w-3 self-center text-tomato" />
                  <span className="display text-[15px]">{e.years.replace(/\s/g, "")}</span>
                  <span>
                    <span className="block text-[12px] font-semibold leading-tight">{e.title}</span>
                    <span className="block text-[10.5px] text-paper/70">{e.org}</span>
                  </span>
                </li>
              ))}
            </ol>
          </section>

          {/* Toolkit + skills, right of the experience plate. */}
          <section className="absolute left-[466px] right-11 top-[466px] text-paper">
            <h2 className="display text-[30px] text-mustard">Toolkit</h2>
            <ul className="mt-2.5 grid grid-cols-6 gap-1.5">
              {site.tools.map((t) => (
                <li key={t.name} title={t.name} className="grid aspect-square place-items-center rounded-lg bg-paper">
                  <ToolLogo name={t.name} className="h-[17px] w-[17px]" />
                </li>
              ))}
            </ul>
            <ul className="mt-3.5 flex flex-wrap gap-1.5">
              {skills.map((s) => (
                <li key={s} className="rounded-full bg-ink px-3 py-1.5 text-[9.5px] font-medium">
                  {s}
                </li>
              ))}
            </ul>
          </section>

          {/* ── Experience plate, overlapping the band ──────────── */}
          <section className="absolute left-11 top-[652px] z-10 w-[392px] bg-mustard px-7 pb-5 pt-5">
            <h2 className="display text-[30px] leading-none">Experience</h2>
            <ol className="mt-3.5 space-y-3">
              {experience.map((e) => (
                <li key={e.role + e.years} className="grid grid-cols-[18px_1fr] gap-x-1.5">
                  <Sparkle className="mt-[3px] h-3 w-3 text-paper" />
                  <div>
                    <p className="flex items-baseline justify-between gap-2">
                      <span className="text-[12.5px] font-bold leading-tight">{e.role}</span>
                      <span className="shrink-0 text-[9px] font-semibold uppercase tracking-[0.08em]">{e.years}</span>
                    </p>
                    <p className="text-[10.5px] font-semibold text-ink/75">{e.org}</p>
                    <p className="mt-0.5 text-[10.5px] leading-[1.45] text-ink/85">{e.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <ul className="mt-3.5 flex flex-wrap gap-1.5">
              {["#Reels", "#LinkedIn", "#MetaAds", "#LeadGen"].map((t) => (
                <li key={t} className="rounded-full bg-ink px-3 py-1 text-[9.5px] font-semibold text-paper">
                  {t}
                </li>
              ))}
            </ul>
          </section>

          {/* ── Cream foot: highlights + brands ─────────────────── */}
          <section className="absolute left-[476px] right-11 top-[786px]">
            <h2 className="display text-[26px] leading-none">Highlights</h2>
            <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {highlights.map((h) => (
                <div key={h.label}>
                  <dd className="display text-[23px] leading-none text-tomato">{h.value}</dd>
                  <dt className="mt-1 text-[9.5px] leading-snug text-ink-2">{h.label}</dt>
                </div>
              ))}
            </dl>

            <h2 className="display mt-5 text-[20px] leading-none">Brands I&rsquo;ve worked with</h2>
            <ul className="mt-3 grid grid-cols-4 items-center gap-x-3 gap-y-2.5">
              {site.brands.map((b) => (
                <li key={b.name} className="relative h-7" title={b.name}>
                  <Image src={b.logo} alt={b.name} fill sizes="64px" unoptimized className="object-contain" />
                </li>
              ))}
            </ul>
          </section>
        </article>
      </main>
    </>
  );
}
