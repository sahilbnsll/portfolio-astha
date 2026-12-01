import { site } from "@/content/site";
import { Sparkle } from "./Icon";

/** What she offers: numbered rows over a forest band, with "SERVICES" ghosted behind the title. */
export function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-forest py-24 text-paper sm:py-28">
      <div className="container-page">
        <div className="relative" data-reveal>
          <p aria-hidden className="scroll-drift display outline-type pointer-events-none select-none text-right text-[clamp(4rem,14vw,11rem)] uppercase leading-[0.85] text-mustard/35">
            Services
          </p>
          <div className="relative -mt-[clamp(1.6rem,5vw,4rem)] flex items-start gap-3">
            <Sparkle className="mt-2 h-7 w-7 shrink-0 text-mustard" animated />
            <h2 className="display text-[clamp(2.75rem,7vw,5.5rem)] text-mustard">What I do</h2>
          </div>
          <p className="relative mt-5 max-w-xl text-lg text-paper/80">
            Pick one, or hand me the whole thing. Every engagement starts with an audit and ends with a report you can act on.
          </p>
        </div>

        <ol className="mt-16 grid border-t border-paper/20 md:grid-cols-2">
          {site.services.map((s, i) => (
            <li
              key={s.title}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${(i % 2) * 90}ms` }}
              className={`group flex gap-6 border-b border-paper/20 py-9 ${i % 2 === 0 ? "md:border-r md:pr-10" : "md:pl-10"}`}
            >
              <span className="display w-10 shrink-0 text-2xl text-mustard/80">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="display text-3xl transition-colors group-hover:text-mustard sm:text-4xl">{s.title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-paper/75">{s.text}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {s.deliverables.map((d) => (
                    <li key={d} className="rounded-full border border-paper/25 px-3 py-1.5 text-[13px] text-paper/85">
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
