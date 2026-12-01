import type { CaseStudy } from "@/content/site";
import { CountUp } from "./CountUp";
import { Icon, Sparkle } from "./Icon";

/** The results, framed like the analytics screen she would screenshot for a client. */
export function InsightsPanel({ study, className = "" }: { study: CaseStudy; className?: string }) {
  const { results } = study;
  // With no numbers yet, the panel lists what she tracked instead of inventing figures.
  const hasNumbers = results.insights.some((m) => m.value !== undefined);
  const title = !hasNumbers ? "What I tracked" : study.profileStyle === "linkedin" ? "Page analytics" : "Insights overview";
  return (
    <figure className={`relative ${className}`}>
      <Sparkle className="absolute -left-5 -top-6 h-10 w-10 text-mustard" animated />
      <Sparkle className="absolute -bottom-4 -right-3 h-6 w-6 text-mustard" />
      <div className="rounded-[1.5rem] bg-[#111] p-5 text-white shadow-[0_24px_50px_-18px_rgb(0_0_0/0.55)] sm:p-6">
        <div className="flex items-center justify-between gap-3 text-[12px]">
          <span className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1.5 font-medium">
            {hasNumbers ? "Previous period" : "Analytics"} <Icon name="chevron" className="h-3.5 w-3.5" />
          </span>
          <span className="font-semibold">{results.period}</span>
        </div>
        <p className="mt-6 text-center text-lg font-bold">{title}</p>
        <p className="mx-auto mt-1 max-w-[16rem] text-center text-[12px] text-white/55">
          {study.brand} · {study.duration}
        </p>
        <dl className="mt-6 divide-y divide-white/10">
          {results.insights.map((m) => (
            <div key={m.label} className="flex items-center justify-between gap-4 py-3.5">
              <dt className="text-[14px] text-white/85">{m.label}</dt>
              <dd className="flex items-center gap-2 text-right">
                {m.value !== undefined ? (
                  <>
                    <span>
                      <CountUp value={m.value} prefix={m.prefix} suffix={m.suffix} className="block text-[15px] font-semibold" />
                      {m.delta && <span className="num block text-[12px] font-semibold text-[#5DD16F]">{m.delta}</span>}
                    </span>
                    <Icon name="chevron" className="h-4 w-4 -rotate-90 text-white/40" />
                  </>
                ) : (
                  <>
                    <span className="text-[14px] font-semibold">{m.note}</span>
                    <Icon name="check" className="h-4 w-4 text-[#5DD16F]" />
                  </>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <figcaption className="sr-only">
        Results for {study.brand}, {results.period}
      </figcaption>
    </figure>
  );
}
