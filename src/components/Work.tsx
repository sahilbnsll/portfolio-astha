import { site } from "@/content/site";
import { CaseStudy } from "./CaseStudy";
import { Icon, Sparkle } from "./Icon";

/** "Contents" plate from the reference, then every case study in order. */
export function Work() {
  return (
    <section id="work" aria-labelledby="work-title">
      <div className="relative overflow-hidden bg-ink py-24 text-paper sm:py-28">
        <div className="container-page">
          <div className="relative inline-block" data-reveal>
            <Sparkle className="absolute -left-6 -top-5 h-8 w-8 text-mustard" animated />
            <Sparkle className="absolute -right-8 bottom-1 h-5 w-5 text-mustard" />
            <h2 id="work-title" className="display text-[clamp(3rem,8vw,6.5rem)]">
              Selected work
            </h2>
          </div>
          <p className="mt-5 max-w-lg text-lg text-paper/75" data-reveal>
            A fintech on LinkedIn, an interiors and architecture firm on Instagram and YouTube, and a 200K-follower business brand. Each one starts with a calendar and ends with a review.
          </p>

          {/* Table of contents: one big numbered row per case study, then the campaigns. */}
          <ol className="mt-14 border-t border-paper/20">
            {[
              ...site.caseStudies.map((s) => ({ href: `/work/${s.slug}`, name: s.brand, kind: s.category, line: s.results.headline, platforms: s.platforms })),
              ...(site.campaigns.length
                ? [{ href: "#campaigns", name: "Campaigns", kind: `${site.campaigns.length} campaigns`, line: "Idea, objective, role, and the numbers for every post.", platforms: [] }]
                : []),
              { href: "#content", name: "The real posts", kind: `${site.work.length} live posts`, line: "Every Reel, Short and LinkedIn post, playable right on the page.", platforms: [] },
            ].map((row, i) => (
              <li key={row.href} className="border-b border-paper/20" data-reveal style={{ ["--reveal-delay" as string]: `${i * 70}ms` }}>
                <a href={row.href} className="group grid items-center gap-x-8 gap-y-2 py-7 sm:grid-cols-[4.5rem_1fr_minmax(0,22rem)_2rem] sm:py-8">
                  <span className="display num text-3xl text-paper/40 transition-colors group-hover:text-mustard sm:text-5xl">{String(i + 1).padStart(2, "0")}.</span>
                  <span className="display text-[clamp(2.25rem,5vw,4rem)] leading-none text-paper transition-colors group-hover:text-mustard">{row.name}</span>
                  <span className="text-[15px] leading-snug text-paper/75">
                    <span className="mb-1 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-paper/55">
                      {row.platforms.map((p) => (
                        <Icon key={p} name={p} className="h-3.5 w-3.5" />
                      ))}
                      {row.kind}
                    </span>
                    {row.line}
                  </span>
                  <Icon name="arrow" className="hidden h-6 w-6 text-mustard transition group-hover:translate-x-1 sm:block" />
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {site.caseStudies.map((s, i) => (
        <CaseStudy key={s.slug} study={s} index={i} preview />
      ))}
    </section>
  );
}
