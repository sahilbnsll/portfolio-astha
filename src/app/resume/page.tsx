import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/content/site";
import { FitToWidth } from "@/components/FitToWidth";
import { Icon, Sparkle } from "@/components/Icon";
import { ResumeButton } from "@/components/ResumeButton";

/**
 * A simple one-page A4 resume (794 × 1123 CSS px): a main column for profile, experience and
 * selected work, and a sidebar for contact, highlights, skills, tools and education. Same
 * palette and fonts as the portfolio, kept quiet so it reads well printed and in ATS tools.
 *
 * Export: open /resume and print to PDF (A4, no margins), or run
 *   chrome --headless --no-pdf-header-footer --print-to-pdf=out.pdf http://localhost:3005/resume
 */
export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${site.name}, ${site.role} in ${site.location}: experience at BNYPay, JSR Developers and RegisterKaro, skills, tools and education.`,
  alternates: { canonical: "/resume" },
  openGraph: { url: "/resume", title: `Resume · ${site.name}` },
};

const profile =
  "Social media manager across LinkedIn, Instagram and YouTube. I handle accounts end to end: write and script content, shoot and present it on camera, edit it, post it on schedule, run Meta and Instagram ads, and follow up every lead until it becomes a customer.";

const experience = [
  {
    role: "Social Media Executive",
    org: "BNYPay",
    meta: "Fintech",
    years: "Sep 2026 – Present",
    points: [
      "Run the company LinkedIn page: explainer videos, myth-busters and step-by-step carousels on payments.",
      "Write every post with a question and add a first comment (poll or DM keyword) to start conversations.",
    ],
  },
  {
    role: "Social Media Executive",
    org: "JSR Developers",
    meta: "Interiors & architecture · Gurugram",
    years: "Jan – Jul 2026",
    points: [
      "Face of the brand on camera: home tours, site progress, design explainers and before-and-after renovations.",
      "Scripted, shot and edited Reels and YouTube Shorts, many as collabs with Build Glory.",
      "Built monthly calendars with the sales and design teams; tuned content on reach, engagement and enquiries.",
    ],
  },
  {
    role: "Social Media Executive Intern",
    org: "RegisterKaro",
    meta: "Business services",
    years: "Internship",
    points: [
      "Managed 8–9 client accounts across X and YouTube on monthly calendars.",
      "Wrote and presented a LinkedIn video explainer series for a 203K-follower page.",
    ],
  },
  {
    role: "Content Creator",
    org: "@astha_11___",
    meta: "Instagram",
    years: "Ongoing",
    points: ["Brand collabs for Evereve, VEGA and Swahaa Skincare: scripted, shot, presented and captioned."],
  },
];

/** The portfolio's services, cut to one line each. */
const services = [
  { title: "Social media management", detail: "Accounts end to end, posting, scheduling, DMs" },
  { title: "Content writing & scripting", detail: "Hooks, captions, video scripts" },
  { title: "Content & video creation", detail: "Reels, Shorts, on-camera, creator collabs" },
  { title: "Video editing & design", detail: "CapCut edits, Canva creatives, carousels" },
  { title: "Meta & Instagram ads", detail: "Campaign setup, creatives, cost per lead" },
  { title: "Lead generation", detail: "Capture, follow-ups, leads into customers" },
];

const selectedWork = [
  { brand: "BNYPay", line: "LinkedIn explainers that turn payments jargon into plain language." },
  { brand: "JSR Developers", line: "On-camera Reels and Shorts built to bring in enquiries (“DM ‘HOME’ to start”)." },
  { brand: "RegisterKaro", line: "Presented explainers on LLPs, Private Limited companies and incorporation." },
];

const highlights = [
  { value: "203K", label: "followers on a page I presented for" },
  { value: "8–9", label: "client accounts at once" },
  { value: "7", label: "brands worked with" },
  { value: "20", label: "live posts in my portfolio" },
];

const skills = [
  "Social media management",
  "Posting & scheduling",
  "Content writing & scripting",
  "Content marketing",
  "Video creation & editing",
  "On-camera presenting",
  "Meta & Instagram ads",
  "Lead generation & follow-ups",
  "Content calendars",
  "Analytics & reporting",
];

const tools = ["Meta Ads & Business Suite", "Instagram Insights", "YouTube Studio", "LinkedIn", "Canva", "CapCut", "Claude AI", "ChatGPT", "Google Sheets", "MS Office"];

const linkedin = site.socials.find((s) => s.platform === "linkedin");
const instagram = site.socials.find((s) => s.platform === "instagram");

function Heading({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <h2 className={`flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.18em] ${light ? "text-mustard" : "text-forest"}`}>
      <Sparkle className={`h-3 w-3 ${light ? "text-mustard" : "text-tomato"}`} />
      {children}
    </h2>
  );
}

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
          .fit-to-width { zoom: 1 !important; }
          .resume-toolbar { display: none !important; }
        }
        * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      `}</style>

      <nav className="resume-toolbar container-page flex max-w-[794px] flex-wrap items-center justify-between gap-3 pt-6 print:hidden" aria-label="Resume">
        <a href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:underline">
          <Icon name="arrow" className="h-4 w-4 rotate-180" /> Back to portfolio
        </a>
        <ResumeButton variant="outline" label="Download PDF" className="min-h-10 bg-paper px-4" />
      </nav>

      <main className="flex justify-center py-6 sm:py-10 print:py-0">
        <FitToWidth width={794}>
        <article
          className="resume-sheet grid h-[1123px] w-[794px] grid-cols-[1fr_262px] overflow-hidden bg-paper text-ink shadow-[0_30px_80px_-30px_rgb(0_0_0/0.45)]"
          aria-label={`${site.name} resume`}
        >
          {/* ── Main column ─────────────────────────────────────── */}
          <div className="px-11 pb-10 pt-11">
            <header>
              <h1 className="display text-[46px] leading-none">{site.name}</h1>
              <p className="mt-2 text-[12px] font-bold uppercase tracking-[0.2em] text-tomato-ink">{site.role}</p>
              <p className="mt-1 text-[11px] text-ink-2">Content · Meta ads · Lead generation</p>
            </header>

            <section className="mt-7">
              <Heading>Profile</Heading>
              <p className="mt-2.5 text-[11px] leading-[1.65] text-ink-2">{profile}</p>
            </section>

            <section className="mt-6">
              <Heading>What I do</Heading>
              <ul className="mt-2.5 grid grid-cols-2 gap-x-6 gap-y-1.5">
                {services.map((s) => (
                  <li key={s.title} className="text-[10.5px] leading-[1.45] text-ink/85">
                    <span className="font-bold text-ink">{s.title}</span>
                    <span className="block text-[9.5px] text-ink-2">{s.detail}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-6">
              <Heading>Experience</Heading>
              <ol className="mt-3 space-y-4">
                {experience.map((e) => (
                  <li key={e.org}>
                    <p className="flex items-baseline justify-between gap-3">
                      <span className="text-[13px] font-bold leading-tight">{e.role}</span>
                      <span className="shrink-0 text-[10px] font-semibold text-ink-2">{e.years}</span>
                    </p>
                    <p className="text-[11px] font-semibold text-forest">
                      {e.org} <span className="font-normal text-ink-2">· {e.meta}</span>
                    </p>
                    <ul className="mt-1.5 space-y-1">
                      {e.points.map((p) => (
                        <li key={p} className="grid grid-cols-[10px_1fr] text-[10.5px] leading-[1.5] text-ink/85">
                          <span className="mt-[6px] h-[4px] w-[4px] rounded-full bg-tomato" aria-hidden />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </section>

            <section className="mt-6">
              <Heading>Selected work</Heading>
              <ul className="mt-3 space-y-2">
                {selectedWork.map((w) => (
                  <li key={w.brand} className="text-[10.5px] leading-[1.5] text-ink/85">
                    <span className="font-bold text-ink">{w.brand}:</span> {w.line}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[10px] text-ink-2">20 live Reels, Shorts and LinkedIn posts are in my portfolio, playable on the page.</p>
            </section>

            <section className="mt-6">
              <Heading>Brands I&rsquo;ve worked with</Heading>
              <ul className="mt-3 flex items-center gap-5">
                {site.brands.map((b) => (
                  <li key={b.name} className="relative h-7 w-11" title={b.name}>
                    <Image src={b.logo} alt={b.name} fill sizes="88px" unoptimized className="object-contain" />
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* ── Sidebar ─────────────────────────────────────────── */}
          <div className="bg-forest px-7 pb-10 pt-11 text-paper">
            <div className="relative mx-auto h-[150px] w-[150px] overflow-hidden rounded-full ring-4 ring-mustard">
              <Image src="/images/resume-photo.jpg" alt={`Photo of ${site.name}`} fill priority unoptimized sizes="150px" className="object-cover object-[50%_18%]" />
            </div>

            <section className="mt-7">
              <Heading light>Contact</Heading>
              <ul className="mt-2 text-[10.5px]">
                <li className="flex min-h-6 items-center gap-2">
                  <Icon name="pin" className="h-3.5 w-3.5 shrink-0 text-mustard" /> {site.location}
                </li>
                <li className="flex min-h-6 items-center gap-2">
                  <Icon name="mail" className="h-3.5 w-3.5 shrink-0 text-mustard" />
                  <a href={`mailto:${site.email}`} className="inline-flex min-h-6 items-center">{site.email}</a>
                </li>
                {site.phone && (
                  <li className="flex min-h-6 items-center gap-2">
                    <Icon name="phone" className="h-3.5 w-3.5 shrink-0 text-mustard" /> {site.phone}
                  </li>
                )}
                {linkedin && (
                  <li className="flex min-h-6 items-center gap-2">
                    <Icon name="linkedin" className="h-3.5 w-3.5 shrink-0 text-mustard" />
                    <a href={linkedin.url} className="inline-flex min-h-6 items-center">in/astha-shah465a92230</a>
                  </li>
                )}
                {instagram && (
                  <li className="flex min-h-6 items-center gap-2">
                    <Icon name="instagram" className="h-3.5 w-3.5 shrink-0 text-mustard" />
                    <a href={instagram.url} className="inline-flex min-h-6 items-center">{instagram.handle}</a>
                  </li>
                )}
              </ul>
            </section>

            <section className="mt-6">
              <Heading light>Highlights</Heading>
              <dl className="mt-2.5 grid grid-cols-2 gap-x-3 gap-y-2.5">
                {highlights.map((h) => (
                  <div key={h.label}>
                    <dd className="display text-[22px] leading-none text-mustard">{h.value}</dd>
                    <dt className="mt-0.5 text-[9.5px] leading-snug text-paper/75">{h.label}</dt>
                  </div>
                ))}
              </dl>
            </section>

            <section className="mt-6">
              <Heading light>Skills</Heading>
              <ul className="mt-2.5 space-y-1 text-[10.5px]">
                {skills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </section>

            <section className="mt-6">
              <Heading light>Tools</Heading>
              <p className="mt-2.5 text-[10.5px] leading-[1.6] text-paper/90">{tools.join(" · ")}</p>
            </section>

            <section className="mt-6">
              <Heading light>Platforms</Heading>
              <p className="mt-2.5 text-[10.5px] text-paper/90">LinkedIn · Instagram · YouTube · X</p>
            </section>

            <section className="mt-6">
              <Heading light>Education</Heading>
              <ul className="mt-2.5 space-y-2">
                {site.education.map((e) => (
                  <li key={e.title}>
                    <p className="text-[11px] font-semibold leading-tight">{e.title}</p>
                    <p className="text-[9.5px] text-paper/70">
                      {e.org} · <span className="whitespace-nowrap">{e.years.replace(/\s/g, "")}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </article>
        </FitToWidth>
      </main>
    </>
  );
}
