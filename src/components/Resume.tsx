import { site } from "@/content/site";
import { ResumeButton } from "./ResumeButton";
import { Sparkle } from "./Icon";
import { ToolLogo } from "./ToolLogo";

/** The CV page of the reference: forest band, education timeline, a mustard experience plate. */
export function Resume() {
  return (
    <section id="resume" aria-labelledby="resume-title" className="relative overflow-hidden bg-forest py-24 text-paper sm:py-28">
      <p aria-hidden className="scroll-drift display outline-type pointer-events-none absolute right-[-2%] top-10 select-none text-right text-[clamp(5rem,16vw,13rem)] uppercase leading-[0.82] text-mustard/25">
        Resume
      </p>

      <div className="container-page relative">
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <h2 id="resume-title" className="display text-[clamp(3rem,8vw,6.5rem)] text-mustard">
            Experience
          </h2>
          <ResumeButton variant="primary" label="Download full resume (PDF)" className="min-h-12 px-6" />
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Experience plate. */}
          <div className="rounded-[1.75rem] bg-mustard p-7 text-ink sm:p-10 lg:col-span-7" data-reveal>
            <ol className="space-y-8">
              {site.experience.map((e) => (
                <li key={e.role + e.years} className="grid gap-2 sm:grid-cols-[10.5rem_1fr] sm:gap-6">
                  <span className="flex items-start gap-2 whitespace-nowrap font-display text-lg font-bold">
                    <Sparkle className="mt-1.5 h-4 w-4 shrink-0 text-paper" />
                    {e.years}
                  </span>
                  <div>
                    <p className="text-lg font-bold leading-tight">{e.role}</p>
                    <p className="text-sm font-medium opacity-80">{e.org}</p>
                    <p className="mt-2 leading-relaxed opacity-90">{e.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <ul className="mt-10 flex flex-wrap gap-2">
              {site.skills.slice(0, 4).map((s) => (
                <li key={s} className="tag">
                  #{s.replace(/&/g, "").split(/[\s-]+/).map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join("")}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-12 lg:col-span-5">
            <div data-reveal>
              <h3 className="display text-4xl text-mustard">Education &amp; certificates</h3>
              <ol className="mt-6 space-y-5">
                {site.education.map((e) => (
                  <li key={e.title} className="flex gap-4">
                    <Sparkle className="mt-1.5 h-4 w-4 shrink-0 text-tomato" />
                    <div>
                      <p className="num text-sm font-semibold text-paper/60">{e.years}</p>
                      <p className="text-lg font-semibold leading-snug">{e.title}</p>
                      <p className="text-sm text-paper/70">{e.org}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div data-reveal>
              <h3 className="display text-4xl text-mustard">Toolkit</h3>
              <ul className="mt-6 grid grid-cols-4 gap-3">
                {site.tools.map((t) => (
                  <li key={t.name} className="group relative">
                    <span className="grid aspect-square place-items-center rounded-xl bg-paper text-[15px] font-bold text-forest transition group-hover:-translate-y-0.5 group-hover:shadow-[0_6px_0_rgb(var(--mustard))]" title={t.name}>
                      <ToolLogo name={t.name} className="h-[38%] w-[38%]" />
                    </span>
                    <span className="mt-1.5 block text-balance text-center text-[11px] leading-tight text-paper/70">{t.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className={`mt-16 grid gap-12 border-t border-paper/20 pt-12 ${site.languages.length || site.interests.length ? "md:grid-cols-3" : ""}`}>
          <div data-reveal>
            <h3 className="display text-3xl text-mustard">Skills</h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {site.skills.map((s) => (
                <li key={s} className="rounded-full bg-ink px-4 py-2 text-[13px] font-medium">
                  {s}
                </li>
              ))}
            </ul>
          </div>
          {site.languages.length > 0 && (
          <div data-reveal style={{ ["--reveal-delay" as string]: "90ms" }}>
            <h3 className="display text-3xl text-mustard">Languages</h3>
            <dl className="mt-5 grid grid-cols-3 gap-4">
              {site.languages.map((l) => (
                <div key={l.name}>
                  <dt className="display text-xl">{l.name}</dt>
                  <dd className="text-sm text-paper/70">{l.level}</dd>
                </div>
              ))}
            </dl>
          </div>
          )}
          {site.interests.length > 0 && (
          <div data-reveal style={{ ["--reveal-delay" as string]: "180ms" }}>
            <h3 className="display text-3xl text-mustard">Off the clock</h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {site.interests.map((s) => (
                <li key={s} className="rounded-full border border-paper/30 px-4 py-2 text-[13px]">
                  {s}
                </li>
              ))}
            </ul>
          </div>
          )}
        </div>
      </div>
    </section>
  );
}
