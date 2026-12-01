import { site, type Platform } from "@/content/site";
import { Icon, platformLabel } from "./Icon";

const chip: Partial<Record<Platform, string>> = {
  linkedin: "bg-forest text-paper",
  instagram: "bg-tomato text-paper",
  tiktok: "bg-ink text-mustard",
  youtube: "bg-clay text-paper",
  pinterest: "bg-mustard text-ink",
  facebook: "bg-sand text-paper",
};

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** Six steps from audit to report, then a sample month from the content calendar. */
export function Process() {
  const { calendar } = site;
  const cells: (number | null)[] = [
    ...Array.from({ length: calendar.startsOn }, () => null),
    ...Array.from({ length: calendar.days }, (_, i) => i + 1),
  ];
  while (cells.length % 7) cells.push(null);
  const byDay = new Map<number, typeof calendar.posts>();
  for (const p of calendar.posts) byDay.set(p.day, [...(byDay.get(p.day) ?? []), p]);
  const used = Array.from(new Set(calendar.posts.map((p) => p.platform)));

  return (
    <section id="process" aria-labelledby="process-title" className="bg-paper-2 py-24 sm:py-28">
      <div className="container-page">
        <div data-reveal>
          <p className="eyebrow text-ink-2">How I work</p>
          <h2 id="process-title" className="display mt-3 text-[clamp(3rem,8vw,6.5rem)]">
            From audit to <span className="italic text-tomato">report</span>
          </h2>
        </div>

        <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-ink/15 sm:grid-cols-2 lg:grid-cols-6">
          {site.process.map((s, i) => (
            <li key={s.title} className="bg-paper-2 p-6" data-reveal style={{ ["--reveal-delay" as string]: `${i * 60}ms` }}>
              <span className="num text-sm font-semibold text-tomato">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="display mt-3 text-3xl">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{s.text}</p>
            </li>
          ))}
        </ol>

        {/* Sample month. */}
        <div className="mt-16 rounded-[1.75rem] bg-paper p-4 shadow-[0_2px_0_rgb(var(--ink)/0.06)] ring-1 ring-ink/10 sm:p-8" data-reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-ink-2">
                <Icon name="calendar" className="h-4 w-4" /> Content calendar
              </p>
              <p className="display mt-2 text-3xl sm:text-4xl">{calendar.month}</p>
            </div>
            <ul className="flex flex-wrap gap-2" aria-label="Legend">
              {used.map((p) => (
                <li key={p} className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold ${chip[p] ?? "bg-ink text-paper"}`}>
                  <Icon name={p} className="h-3.5 w-3.5" /> {platformLabel[p]}
                </li>
              ))}
            </ul>
          </div>

          {/* Month grid from tablet up; a plain list on phones, where a 7-column grid can't hold labels. */}
          <div className="mt-6 hidden grid-cols-7 gap-px overflow-hidden rounded-xl bg-ink/10 md:grid" role="table" aria-label={`${calendar.month} posting calendar`}>
            {DAYS.map((d) => (
              <div key={d} role="columnheader" className="bg-paper-2 px-2 py-2 text-center text-[12px] font-semibold uppercase tracking-[0.12em] text-ink-2">
                {d}
              </div>
            ))}
            {cells.map((day, i) => (
              <div key={i} role="cell" className={`min-h-[5.5rem] bg-paper p-1.5 ${day ? "" : "bg-paper-2/60"}`}>
                {day && (
                  <>
                    <span className="num block px-1 text-[12px] font-semibold text-ink-2">{day}</span>
                    <ul className="mt-1 space-y-1">
                      {(byDay.get(day) ?? []).map((p) => (
                        <li key={p.label} className={`flex items-center gap-1 truncate rounded-md px-1.5 py-1 text-[11px] font-semibold ${chip[p.platform] ?? "bg-ink text-paper"}`}>
                          <Icon name={p.platform} className="h-3 w-3 shrink-0" />
                          <span className="truncate">{p.label}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            ))}
          </div>

          <ul className="mt-6 space-y-2 md:hidden">
            {calendar.posts.map((p) => (
              <li key={`${p.day}${p.label}`} className="flex items-center gap-3 text-sm">
                <span className="num w-8 shrink-0 font-semibold text-ink-2">{p.day}</span>
                <span className={`inline-flex min-w-0 items-center gap-1.5 rounded-md px-2 py-1 font-semibold ${chip[p.platform] ?? "bg-ink text-paper"}`}>
                  <Icon name={p.platform} className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{p.label}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
