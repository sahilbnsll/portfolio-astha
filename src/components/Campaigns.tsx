import { site } from "@/content/site";
import { Icon, Sparkle, platformLabel } from "./Icon";
import { PostTile } from "./PostTile";

/**
 * Campaign write-ups: the idea, objectives and her role on one side, then every post in the
 * campaign as a card with its own numbers underneath.
 */
export function Campaigns() {
  if (site.campaigns.length === 0) return null;
  return (
    <section id="campaigns" aria-labelledby="campaigns-title" className="bg-ink py-24 text-paper sm:py-28">
      <div className="container-page">
        <div data-reveal>
          <p className="eyebrow text-paper/60">Campaigns</p>
          <h2 id="campaigns-title" className="display mt-3 max-w-4xl text-[clamp(3rem,8vw,6.5rem)] leading-[0.92]">
            Scroll-stopping <span className="text-mustard">campaigns</span>
          </h2>
        </div>

        <div className="mt-16 space-y-24">
          {site.campaigns.map((c, ci) => (
            <article key={c.title} aria-labelledby={`campaign-${ci}`}>
              <div className="flex flex-wrap items-center gap-3 border-b border-paper/20 pb-5 text-sm text-paper/70" data-reveal>
                <span className="inline-flex items-center gap-2 rounded-full bg-paper/10 px-3 py-1.5 font-semibold text-paper">
                  <Icon name={c.platform} className="h-4 w-4" />
                  {platformLabel[c.platform]}
                </span>
                <span>{c.brand}</span>
                <span aria-hidden>·</span>
                <span>{c.period}</span>
              </div>

              <div className="mt-10 grid gap-10 lg:grid-cols-12" data-reveal>
                <div className="lg:col-span-5">
                  <h3 id={`campaign-${ci}`} className="display text-[clamp(2.5rem,6vw,4.5rem)] leading-none text-mustard">
                    {c.title}
                  </h3>
                  <p className="mt-6 text-lg leading-relaxed text-paper/85">{c.idea}</p>
                </div>
                <dl className="grid gap-8 sm:grid-cols-3 lg:col-span-7">
                  {(
                    [
                      ["Objective", c.objectives],
                      ["My role", c.role],
                      ["Deliverables", c.deliverables],
                    ] as const
                  ).map(([label, items]) => (
                    <div key={label}>
                      <dt className="display text-2xl text-tomato">{label}</dt>
                      <dd>
                        <ul className="mt-3 space-y-2 text-[15px] leading-snug text-paper/85">
                          {items.map((it) => (
                            <li key={it} className="flex gap-2">
                              <Sparkle className="mt-1 h-3 w-3 shrink-0 text-mustard" />
                              {it}
                            </li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <p className="eyebrow mt-14 text-paper/60">Performance, post by post</p>
              <ul className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                {c.posts.map((p, i) => (
                  <li
                    key={p.title}
                    data-reveal
                    style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}
                    className="overflow-hidden rounded-2xl bg-paper text-ink"
                  >
                    <PostTile tile={p} className="aspect-[4/5]" sizes="(min-width: 1024px) 22vw, 45vw" />
                    <div className="p-4">
                      <p className="truncate text-sm font-semibold">{p.title}</p>
                      <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2">
                        {p.stats.map((s) => (
                          <div key={s.label}>
                            <dt className="text-[11px] uppercase tracking-[0.12em] text-ink-2">{s.label}</dt>
                            <dd className="num text-lg font-bold leading-tight">{s.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
