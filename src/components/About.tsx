import Image from "next/image";
import { site } from "@/content/site";
import { ResumeButton } from "./ResumeButton";
import { CountUp } from "./CountUp";
import { Icon, Sparkle } from "./Icon";
import { Marquee } from "./Marquee";
import { Portrait } from "./Portrait";

export function About() {
  return (
    <section id="about" className="relative bg-paper pt-28 sm:pt-32">
      <div className="container-page grid gap-14 pb-20 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7" data-reveal>
          <h2 className="display text-[clamp(3.6rem,10vw,8rem)] leading-[0.9]">
            Hello,
            <br />
            I&rsquo;m {site.firstName}!
          </h2>
          <div className="mt-8 max-w-xl space-y-4 text-[17px] leading-relaxed text-ink-2">
            {site.bio.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {site.bookingUrl && (
              <a href={site.bookingUrl} target="_blank" rel="noreferrer" className="pill bg-tomato text-paper hover:-translate-y-0.5 hover:shadow-[0_6px_0_rgb(var(--ink))]">
                <Icon name="calendar" className="h-4 w-4" /> Book a discovery call
              </a>
            )}
            <a href="/about" className="pill group bg-ink text-paper hover:-translate-y-0.5 hover:shadow-[0_6px_0_rgb(var(--mustard))]">
              More about me <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <ResumeButton variant="outline" />
            <a href={`mailto:${site.email}`} className="pill border border-ink/25 hover:border-ink">
              <Icon name="mail" className="h-4 w-4" /> {site.email}
            </a>
          </div>
        </div>

        <div className="relative lg:col-span-5" data-reveal style={{ ["--reveal-delay" as string]: "120ms" }}>
          <div className="relative mx-auto max-w-sm rounded-[1.75rem] bg-forest px-8 pb-36 pt-10">
            <Portrait variant="arch" className="mx-auto w-full max-w-[16rem]" />
            <span className="absolute left-2 top-24 rotate-[-4deg] whitespace-nowrap rounded-full bg-mustard px-4 py-2 text-sm font-semibold text-ink shadow-[0_4px_0_rgb(var(--ink))] sm:-left-10">
              <Icon name="pin" className="mr-1 inline h-4 w-4 align-[-3px]" />
              {site.location}
            </span>
            <span className="absolute right-2 top-[48%] rotate-[3deg] whitespace-nowrap rounded-full bg-mustard px-4 py-2 text-sm font-semibold text-ink shadow-[0_4px_0_rgb(var(--ink))] sm:-right-8">
              <span className="mr-2 inline-block h-2 w-2 rounded-full bg-forest align-middle" />
              Open to work
            </span>
            <Sparkle className="absolute right-8 top-8 h-5 w-5 text-mustard" animated />

            {/* Contact card, like the reference's black "Contact" plate. */}
            <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-ink p-5 text-paper sm:inset-x-6">
              <p className="display text-2xl">Contact</p>
              <ul className="mt-3 space-y-1.5 text-sm text-paper/85">
                <li className="flex items-center gap-2">
                  <Icon name="pin" className="h-4 w-4 shrink-0 text-mustard" /> {site.location}
                  {site.remote && ` · ${site.remote}`}
                </li>
                <li className="flex items-center gap-2">
                  <Icon name="mail" className="h-4 w-4 shrink-0 text-mustard" />
                  <a href={`mailto:${site.email}`} className="truncate hover:underline">
                    {site.email}
                  </a>
                </li>
                {site.phone && (
                  <li className="flex items-center gap-2">
                    <Icon name="phone" className="h-4 w-4 shrink-0 text-mustard" />
                    <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:underline">
                      {site.phone}
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Headline numbers. */}
      <div className="container-page pb-20">
        <dl className="grid grid-cols-2 border-y border-ink/15 lg:grid-cols-4">
          {site.stats.map((s, i) => (
            <div
              key={s.label}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}
              className={`flex flex-col gap-3 px-1 py-8 sm:px-6 ${i % 2 === 1 ? "border-l border-ink/15 pl-5" : ""} ${i >= 2 ? "border-t border-ink/15 lg:border-t-0" : ""} ${i === 2 ? "lg:border-l lg:pl-6" : ""}`}
            >
              <dt className="order-2 max-w-[14rem] text-sm leading-snug text-ink-2">{s.label}</dt>
              <dd className="display order-1 text-[clamp(2.6rem,6vw,4.25rem)] leading-none">
                {s.value !== undefined ? <CountUp value={s.value} decimals={s.decimals ?? 0} suffix={s.suffix} /> : s.text}
              </dd>
            </div>
          ))}
        </dl>

        {/* Brands she has worked with. */}
        {site.brands.length > 0 && (
          <div className="mt-12" data-reveal>
            <p className="eyebrow text-ink-2">Brands I&rsquo;ve worked with</p>
            <ul className="mt-5 grid grid-cols-1 gap-x-4 gap-y-5 min-[360px]:grid-cols-2 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
              {site.brands.map((b) => (
                <li key={b.name} className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                  {b.logo && (
                    // Transparent logo straight on the page, centred in a fixed box so names line up.
                    <span className="relative h-10 w-10 shrink-0 sm:h-12 sm:w-14">
                      <Image src={b.logo} alt={`${b.name} logo`} fill sizes="112px" className="object-contain" />
                    </span>
                  )}
                  <span className="min-w-0 leading-tight">
                    <span className="display block text-[1.05rem] sm:text-xl">{b.name}</span>
                    <span className="block text-[12px] text-ink-2">{b.note}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="bg-ink py-5 text-mustard">
        <Marquee items={site.marquee} itemClassName="text-[clamp(1.75rem,4vw,3rem)]" duration={34} />
      </div>
    </section>
  );
}
