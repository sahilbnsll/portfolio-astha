import { site } from "@/content/site";
import { Icon, Sparkle, platformLabel } from "./Icon";
import { LocalTime } from "./LocalTime";
import { ResumeButton } from "./ResumeButton";
import { ShareBar } from "./ShareBar";
import { absolute } from "@/lib/seo";

const explore = [
  { href: "/about", label: "About" },
  { href: "/#playbook", label: "Platforms" },
  { href: "/#work", label: "Selected work" },
  { href: "/#content", label: "Real posts" },
  { href: "/#process", label: "Process" },
  { href: "/#resume", label: "Resume" },
];

const heading = "text-[12px] font-semibold uppercase tracking-[0.16em] text-paper/50";
const link = "group inline-flex items-center gap-1.5 text-[15px] text-paper/85 transition-colors hover:text-mustard";

export function Footer() {
  const current = site.experience[0];
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="container-page pt-16 sm:pt-20 lg:pt-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Availability and the two things a visitor is most likely to want. */}
          <div className="lg:col-span-5">
            <p className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-paper/20 py-1.5 pl-3 pr-4 text-[13px] font-semibold text-paper/85">
              <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden>
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mustard opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-mustard" />
              </span>
              {site.availability}
            </p>
            <p className="display mt-6 text-[clamp(2.1rem,5vw,3.4rem)] leading-[1.02]">
              Got a feed that needs a voice? <span className="italic text-mustard">Let&rsquo;s talk.</span>
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${site.email}`} className="pill min-h-12 bg-mustard px-6 text-ink hover:-translate-y-0.5 hover:shadow-[0_6px_0_rgb(var(--tomato))]">
                <Icon name="mail" className="h-4 w-4" /> Email {site.firstName}
              </a>
              <ResumeButton variant="outlineDark" label="Download CV" className="min-h-12 px-6" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
            <nav aria-label="Footer">
              <h2 className={heading}>Explore</h2>
              <ul className="mt-5 space-y-3">
                {explore.map((n) => (
                  <li key={n.href}>
                    <a href={n.href} className={link}>
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className={heading}>Elsewhere</h2>
              <ul className="mt-5 space-y-3">
                {site.socials.map((s) => (
                  <li key={s.platform}>
                    <a href={s.url} target="_blank" rel="noreferrer" className={link}>
                      <Icon name={s.platform} className="h-4 w-4 shrink-0" />
                      {platformLabel[s.platform]}
                      <Icon name="arrow" className="h-3.5 w-3.5 -rotate-45 opacity-60 transition group-hover:rotate-0 group-hover:opacity-100" />
                    </a>
                  </li>
                ))}
                <li>
                  <a href={`mailto:${site.email}`} className={link}>
                    <Icon name="mail" className="h-4 w-4 shrink-0" />
                    Email
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h2 className={heading}>Right now</h2>
              <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 text-[15px] sm:grid-cols-1">
                {current && (
                  <div>
                    <dt className="text-[13px] text-paper/50">Working at</dt>
                    <dd className="mt-0.5 text-paper/90">{current.org}</dd>
                  </div>
                )}
                <div>
                  <dt className="text-[13px] text-paper/50">Based in</dt>
                  <dd className="mt-0.5 text-paper/90">{site.location}</dd>
                </div>
                <div>
                  <dt className="text-[13px] text-paper/50">Local time</dt>
                  <dd className="mt-0.5 text-paper/90">
                    <LocalTime />
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Full-width wordmark, sized to the container so it fits every screen edge to edge. */}
        <div className="mt-16 select-none [container-type:inline-size] sm:mt-20" aria-hidden>
          <p className="display flex items-start whitespace-nowrap text-[calc(100cqw/4.8)] leading-[0.8] tracking-[-0.035em] text-paper">
            {site.name}
            <Sparkle className="ml-[0.04em] mt-[0.02em] h-[0.22em] w-[0.22em] shrink-0 text-mustard" animated />
          </p>
        </div>
      </div>

      <div className="container-page mt-10">
        <ShareBar url={absolute("/")} title={`${site.name} · ${site.role}`} text={`${site.name}, ${site.role}: ${site.tagline}`} tone="dark" label="Share this portfolio" />
      </div>

      <div className="mt-8 border-t border-paper/15">
        <div className="container-page flex flex-col gap-5 py-6 text-[13px] text-paper/60 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>
              © {year} {site.name}. All rights reserved.
            </span>
            <a href="/privacy" className="link-underline text-paper/75 hover:text-paper">
              Privacy
            </a>
          </p>
          <p className="hidden md:block">
            {site.role} · {site.specialty}
          </p>
          <a href="#top" className="group inline-flex items-center gap-3 self-start font-semibold text-paper sm:self-auto">
            Back to top
            <span className="grid h-10 w-10 place-items-center rounded-full bg-paper/10 transition group-hover:-translate-y-1 group-hover:bg-mustard group-hover:text-ink">
              <Icon name="arrow-up" className="h-4 w-4" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
