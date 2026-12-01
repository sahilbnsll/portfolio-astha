import { site } from "@/content/site";
import { Icon, Sparkle, platformLabel } from "./Icon";
import { PhotoStack } from "./PhotoStack";
import { ResumeButton } from "./ResumeButton";

const short: Record<string, string> = {
  instagram: "IG",
  tiktok: "TT",
  linkedin: "LI",
  facebook: "FB",
  youtube: "YT",
  pinterest: "PIN",
  x: "X",
};

/**
 * The opening poster: the hero word set huge, its outlined echoes stacked beneath, and the
 * portrait pinned over both, as in the reference's "PORTFOLIO" cover.
 */
export function Hero() {
  return (
    <section id="hero" className="relative bg-forest text-paper" style={{ ["--hw" as string]: "clamp(4.6rem, 21.5vw, 20rem)" }}>
      <div className="overflow-hidden pb-24 pt-20 sm:pt-24">
        <div className="container-page relative">
          <h1 className="sr-only">
            {site.name}, {site.role}
          </h1>

          <div className="flex items-center justify-between gap-4 text-paper/75">
            <p className="eyebrow">
              {site.role} <span className="text-mustard">· {site.specialty}</span>
            </p>
            <p className="eyebrow hidden sm:block">Portfolio · {new Date().getFullYear()}</p>
          </div>

          {/* The word and its echoes. Decorative: the h1 above carries the meaning. */}
          <div aria-hidden className="relative mt-3 select-none" style={{ fontSize: "var(--hw)" }}>
            <p className="display uppercase leading-[0.8] tracking-[-0.03em]">{site.heroWord}</p>
            {[0, 1].map((i) => (
              <p
                key={i}
                className="display outline-type uppercase leading-[0.8] tracking-[-0.03em] text-mustard"
                style={{ opacity: 0.6 - i * 0.26, marginLeft: `${(i + 1) * 0.12}em` }}
              >
                {site.heroWord}
              </p>
            ))}
            <Sparkle className="absolute left-[2%] top-[0.86em] h-[0.2em] w-[0.2em] text-mustard" animated />
            <Sparkle className="absolute left-[7.5%] top-[1.08em] h-[0.1em] w-[0.1em] text-mustard" />
          </div>

          {/* Portrait and details sit over the echoes. */}
          <div
            className="relative z-10 grid gap-10 [--pull:-0.75] lg:grid-cols-12 lg:items-end lg:[--pull:-1.72]"
            style={{ marginTop: "calc(var(--hw) * var(--pull))" }}
          >
            <div className="relative mx-auto w-[min(68vw,20rem)] lg:col-span-4 lg:col-start-2 lg:mx-0 lg:w-full">
              <PhotoStack className="w-full" />
              {/* Sticker, as in the reference portfolios. */}
              <span className="absolute -right-3 bottom-5 z-20 rotate-[-5deg] rounded-2xl bg-mustard px-4 py-3 text-ink shadow-[0_6px_0_rgb(var(--ink))] sm:-right-8 sm:bottom-8">
                <span className="display block text-[1.75rem] leading-[1.05]">{site.badge.big}</span>
                <span className="mt-1.5 block text-[11px] font-semibold uppercase leading-tight tracking-[0.12em]">{site.badge.small}</span>
              </span>
            </div>

            <div className="flex flex-col gap-8 lg:col-span-6 lg:col-start-7 lg:self-start lg:pt-[calc(var(--hw)*0.22)]">
              <ul className="space-y-2 text-xl sm:text-2xl">
                {site.socials.map((s) => (
                  <li key={s.platform}>
                    <a href={s.url} target="_blank" rel="noreferrer" className="group inline-flex items-baseline gap-3 hover:text-mustard">
                      <span className="w-12 font-semibold text-mustard">{short[s.platform]}:</span>
                      <span className="underline-offset-4 group-hover:underline">{s.handle}</span>
                      <span className="sr-only"> on {platformLabel[s.platform]}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="display max-w-md text-3xl leading-[1.05] sm:text-4xl">{site.tagline}</p>
              <div className="flex flex-wrap gap-3">
                <a href="#work" className="pill bg-mustard text-ink hover:-translate-y-0.5 hover:shadow-[0_6px_0_rgb(var(--ink))]">
                  See my work <Icon name="arrow" className="h-4 w-4" />
                </a>
                <a href="#contact" className="pill border border-paper/40 text-paper hover:border-paper hover:bg-paper/10">
                  Work with me
                </a>
                <ResumeButton variant="outlineDark" />
              </div>
            </div>
          </div>

          <p className="relative z-10 mt-12 max-w-sm text-sm leading-relaxed text-paper/80 lg:ml-[8.33%]">{site.intro}</p>
          <Sparkle className="absolute bottom-0 right-[30%] hidden h-7 w-7 text-mustard lg:block" animated />
        </div>
      </div>

      <ScrollBadge />
    </section>
  );
}

function ScrollBadge() {
  return (
    <a
      href="#about"
      aria-label="Scroll to about me"
      className="group absolute bottom-0 left-1/2 z-20 grid h-28 w-28 -translate-x-1/2 translate-y-1/2 place-items-center rounded-full bg-mustard text-ink shadow-[0_8px_0_rgb(var(--ink))] transition hover:translate-y-[calc(50%-4px)]"
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-spin-slow motion-reduce:animate-none" aria-hidden>
        <defs>
          <path id="badge-circle" d="M50 50m-36 0a36 36 0 1 1 72 0a36 36 0 1 1-72 0" />
        </defs>
        <text fontSize="10" fontWeight="700" fill="currentColor">
          <textPath href="#badge-circle" textLength="224" lengthAdjust="spacing">
            SCROLL DOWN • SCROLL DOWN •
          </textPath>
        </text>
      </svg>
      <Icon name="arrow" className="h-6 w-6 rotate-90 transition group-hover:translate-y-0.5" />
    </a>
  );
}
