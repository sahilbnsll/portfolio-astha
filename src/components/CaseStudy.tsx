import type { CaseStudy as Study, Platform } from "@/content/site";
import { Icon, Sparkle, platformLabel } from "./Icon";
import { InsightsPanel } from "./InsightsPanel";
import { Marquee } from "./Marquee";
import { PhoneMockup } from "./PhoneMockup";
import { PostTile } from "./PostTile";
import { ToolLogo } from "./ToolLogo";

// Full class strings so Tailwind keeps them.
const accents = {
  tomato: {
    stroke: "text-tomato",
    block: "bg-sand text-paper",
    blockMuted: "text-paper/90",
    box: "bg-clay text-paper",
    results: "bg-clay text-paper",
    chip: "bg-tomato-deep text-paper",
  },
  forest: {
    stroke: "text-forest",
    block: "bg-forest text-paper",
    blockMuted: "text-paper/80",
    box: "bg-forest text-paper",
    results: "bg-forest text-paper",
    chip: "bg-forest text-paper",
  },
  mustard: {
    stroke: "text-[#D99A1C]",
    block: "bg-mustard text-ink",
    blockMuted: "text-ink/80",
    box: "bg-mustard text-ink",
    results: "bg-mustard text-ink",
    chip: "bg-mustard text-ink",
  },
} as const;

/**
 * One project, told the way the reference tells Bi Ethic: the brand, the goals, the three tasks,
 * then the results, with the client's feed on a phone and the numbers in an insights screen.
 */
export function CaseStudy({ study, index, preview = false }: { study: Study; index: number; preview?: boolean }) {
  const Title = preview ? "h3" : "h1";
  const a = accents[study.accent];
  const number = String(index + 1).padStart(2, "0");

  return (
    <article id={study.slug} aria-labelledby={`${study.slug}-title`} className="relative scroll-mt-16 bg-paper pb-24 pt-14 sm:pt-20">
      {/* Title band: the discipline marching across, the project number pinned right. */}
      <div className={`relative ${a.stroke}`}>
        <Marquee
          items={["Social media", "Social media", "Social media", "Social media"]}
          outline
          separator="none"
          duration={44}
          reverse={index % 2 === 1}
          itemClassName="text-[clamp(3rem,8vw,6.5rem)]"
        />
        <span className="display container-page absolute inset-x-0 -bottom-10 flex text-[clamp(2.5rem,6vw,4.5rem)] text-ink sm:-bottom-14">
          {number}
        </span>
      </div>

      <div className="container-page">
        {/* Brand block with the phone breaking out of it. */}
        <div className={`relative mt-14 grid items-center gap-10 rounded-[2rem] px-6 py-10 sm:px-12 sm:py-14 lg:grid-cols-12 ${a.block}`} data-reveal>
          <div className="lg:col-span-7">
            <p className={`eyebrow ${a.blockMuted}`}>
              {study.category} · {study.duration}
            </p>
            {/* The page's main heading on a case-study page; a section heading in the home preview. */}
            <Title id={`${study.slug}-title`} className="display mt-3 break-words text-[clamp(2.4rem,10.5vw,6.5rem)] leading-[0.95]">
              {study.brand}
            </Title>
            <p className={`mt-6 max-w-lg text-[17px] leading-relaxed ${a.blockMuted}`}>{study.summary}</p>
            <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-[15px] empty:hidden">
              {study.links.map((l) => (
                <li key={l.url + l.label}>
                  <a href={l.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:underline">
                    <Icon name={l.platform} className="h-[18px] w-[18px]" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex justify-center lg:col-span-5 lg:-my-28 lg:justify-end">
            <PhoneMockup study={study} className="rotate-[4deg] lg:mr-4" />
          </div>
        </div>

        {preview ? (
          /* Home-page preview: the headline result, the goals, and the way into the full story. */
          <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:items-end" data-reveal>
            <div className="lg:col-span-7">
              <p className="eyebrow text-ink-2">The result</p>
              <p className="display mt-3 text-[clamp(2rem,4.4vw,3.25rem)] leading-[1.02]">{study.results.headline}</p>
              <ul className="mt-6 space-y-2 text-[16px] text-ink-2">
                {study.goals.slice(0, 3).map((g) => (
                  <li key={g} className="flex gap-3">
                    <Sparkle className="mt-1.5 h-3 w-3 shrink-0 text-tomato" />
                    {g}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-4 lg:col-span-5 lg:items-end">
              <ul className="flex flex-wrap gap-2 lg:justify-end">
                {study.skills.map((s) => (
                  <li key={s} className="tag">
                    {s}
                  </li>
                ))}
              </ul>
              <a
                href={`/work/${study.slug}`}
                className="pill min-h-12 bg-ink px-6 text-paper hover:-translate-y-0.5 hover:shadow-[0_6px_0_rgb(var(--tomato))]"
              >
                Read the full case study <Icon name="arrow" className="h-4 w-4" />
              </a>
            </div>
          </div>
        ) : (
        <>
        {/* Top posts beside goals, skills and tools. */}
        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6" data-reveal>
            <p className="eyebrow text-ink-2">{study.posts.some((p) => p.metric) ? "Top-performing posts" : "Content I made"}</p>
            <div className={`mt-4 grid gap-2 sm:gap-3 ${study.posts.length === 4 ? "grid-cols-4" : "grid-cols-3"}`}>
              {study.posts.slice(0, 6).map((p, i) => (
                <PostTile key={i} tile={p} showMetric className="aspect-[4/5] rounded-xl" sizes="(min-width: 1024px) 15vw, 30vw" />
              ))}
            </div>
            <p className="mt-6 max-w-lg leading-relaxed text-ink-2">
              <span className="font-semibold text-ink">My role: </span>
              {study.role}
            </p>
            <p className="mt-3 flex flex-wrap items-center gap-2 text-sm text-ink-2">
              Platforms:
              {study.platforms.map((p: Platform) => (
                <span key={p} className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-3 py-1 text-ink">
                  <Icon name={p} className="h-3.5 w-3.5" /> {platformLabel[p]}
                </span>
              ))}
            </p>
          </div>

          <div className="lg:col-span-6" data-reveal style={{ ["--reveal-delay" as string]: "100ms" }}>
            <h2 className="display text-[clamp(2.75rem,6vw,4.5rem)]">The goals</h2>
            <ul className={`mt-5 space-y-2.5 rounded-xl p-6 text-[16px] ${a.box}`}>
              {study.goals.map((g) => (
                <li key={g} className="flex gap-3">
                  <Sparkle className="mt-1 h-3.5 w-3.5 shrink-0 opacity-90" />
                  {g}
                </li>
              ))}
            </ul>

            <h3 className="mt-10 text-lg font-semibold">Skills applied</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {study.skills.map((s) => (
                <li key={s} className="tag">
                  {s}
                </li>
              ))}
            </ul>

            <h3 className="mt-8 text-lg font-semibold">Tools &amp; apps</h3>
            <ul className="mt-3 grid grid-cols-2 gap-3">
              {study.tools.map((t) => (
                <li key={t} className="flex items-center gap-3 text-[15px] font-medium">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white text-[12px] font-bold text-ink ring-1 ring-ink/10">
                    <ToolLogo name={t} className="h-5 w-5" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* The tasks. */}
        <div className="mt-24">
          <h2 className="display text-[clamp(2.75rem,6vw,4.5rem)]" data-reveal>
            The tasks
          </h2>
          <div className="mt-10 grid gap-12 lg:grid-cols-3 lg:gap-10">
            <Task n="01" title="Brand research" delay={0}>
              <dl className="space-y-5">
                {(
                  [
                    ["Image", study.research.image],
                    ["Target", study.research.target],
                    ["Values", study.research.values],
                  ] as const
                ).map(([k, v]) => (
                  <div key={k}>
                    <dt className="display text-xl text-clay">{k}</dt>
                    <dd className="mt-1 leading-relaxed text-ink-2">{v}</dd>
                  </div>
                ))}
              </dl>
            </Task>

            <Task n="02" title="Feed concept" delay={90}>
              <div className="space-y-3 leading-relaxed text-ink-2">
                {study.feed.concept.map((c) => (
                  <p key={c}>{c}</p>
                ))}
              </div>
              {study.feed.palette && (
                <ul className="mt-6 flex flex-wrap gap-4" aria-label="Colour palette">
                  {study.feed.palette.map((c) => (
                    <li key={c.hex} className="flex flex-col items-center gap-1.5">
                      <span className="h-12 w-12 rounded-full ring-1 ring-ink/10" style={{ background: c.hex }} />
                      <span className="text-[12px] font-medium">{c.name}</span>
                      <span className="num text-[11px] uppercase text-ink-2">{c.hex}</span>
                    </li>
                  ))}
                </ul>
              )}
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Formats in the feed">
                {Array.from(new Set(study.posts.map((p) => p.format))).map((f) => (
                  <li key={f} className="rounded-full border border-ink/20 px-3 py-1.5 text-[13px] font-medium">
                    {f}
                  </li>
                ))}
              </ul>
            </Task>

            <Task n="03" title="Post planning" delay={180}>
              <ul className="space-y-2 leading-relaxed text-ink-2">
                {study.planning.cadence.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <WeekPlan study={study} chip={a.chip} />
            </Task>
          </div>
        </div>

        {/* The results. */}
        <div className="mt-24">
          <h2 className="display text-[clamp(2.75rem,6vw,4.5rem)]" data-reveal>
            The results
          </h2>
          <div className={`relative mt-8 grid items-center gap-10 rounded-[1.75rem] px-6 py-10 sm:px-12 lg:grid-cols-12 ${a.results}`} data-reveal>
            <div className="lg:col-span-7">
              <p className="display text-[clamp(1.75rem,3.4vw,2.6rem)] leading-[1.05]">{study.results.headline}</p>
              <p className="mt-6 text-sm font-semibold uppercase tracking-[0.14em]">{study.results.period}</p>
              <ul className="mt-3 space-y-2.5 text-[16px]">
                {study.results.bullets.map((b) => (
                  <li key={b} className="flex gap-3">
                    <Sparkle className="mt-1.5 h-3 w-3 shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-5 lg:-my-20">
              <InsightsPanel study={study} className="mx-auto max-w-sm" />
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-ink/15 pt-5 text-sm font-medium text-ink-2">
          <span>
            Project {number} | {study.brand}
          </span>
          <span>Social media management</span>
        </div>
        </>
        )}
      </div>
    </article>
  );
}

function Task({ n, title, delay, children }: { n: string; title: string; delay: number; children: React.ReactNode }) {
  return (
    <div data-reveal style={{ ["--reveal-delay" as string]: `${delay}ms` }} className="border-t-2 border-ink pt-5">
      <h3 className="text-lg font-semibold">
        <span className="num mr-2 text-ink-2">{n} —</span>
        {title}
      </h3>
      <div className="mt-5">{children}</div>
    </div>
  );
}


const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function WeekPlan({ study, chip }: { study: Study; chip: string }) {
  const byDay = new Map(study.planning.week.map((w) => [w.day, w]));
  return (
    <div className="mt-6 rounded-xl border border-ink/15 bg-paper-2/60 p-3">
      <p className="mb-2 flex items-center gap-2 px-1 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-2">
        <Icon name="calendar" className="h-3.5 w-3.5" /> A typical week
      </p>
      <ol className="space-y-1.5">
        {DAYS.map((d) => {
          const w = byDay.get(d);
          return (
            <li key={d} className="flex items-center gap-3 text-[13px]">
              <span className="w-9 shrink-0 font-semibold text-ink-2">{d}</span>
              {w ? (
                <span className="flex min-w-0 flex-1 items-center gap-2 rounded-lg bg-paper px-2 py-1.5 shadow-[0_1px_0_rgb(var(--ink)/0.08)]">
                  <span className={`shrink-0 rounded-md px-1.5 py-0.5 text-[11px] font-semibold ${chip}`}>{w.format}</span>
                  <span className="truncate">{w.topic}</span>
                </span>
              ) : (
                <span className="h-px flex-1 border-t border-dashed border-ink/20">
                  <span className="sr-only">Stories only</span>
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
