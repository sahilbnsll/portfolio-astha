import { site } from "@/content/site";
import { Sparkle } from "./Icon";

const tints = ["bg-tomato text-paper", "bg-mustard text-ink", "bg-forest text-paper"];

export function Testimonials() {
  if (site.testimonials.length === 0) return null;
  return (
    <section aria-labelledby="kind-words" className="bg-paper py-24 sm:py-28">
      <div className="container-page">
        <h2 id="kind-words" className="display text-[clamp(3rem,8vw,6.5rem)]" data-reveal>
          Kind words
        </h2>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {site.testimonials.map((t, i) => (
            <li
              key={t.name}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
              className={`relative flex flex-col rounded-[1.75rem] p-8 ${tints[i % tints.length]} ${i === 1 ? "md:translate-y-8" : ""}`}
            >
              <span aria-hidden className="display text-7xl leading-[0.6]">
                &ldquo;
              </span>
              <blockquote className="mt-4 text-lg leading-relaxed">{t.quote}</blockquote>
              <footer className="mt-8 flex items-center gap-3 pt-2">
                <Sparkle className="h-4 w-4 shrink-0" />
                <span>
                  <span className="block font-semibold">{t.name}</span>
                  <span className="block text-sm opacity-80">{t.title}</span>
                </span>
              </footer>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
