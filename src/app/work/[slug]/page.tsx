import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/CaseStudy";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { Icon } from "@/components/Icon";
import { RevealObserver } from "@/components/Reveal";
import { site } from "@/content/site";

/** One page per case study, so a single project can be sent as its own link. */
export function generateStaticParams() {
  return site.caseStudies.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const study = site.caseStudies.find((s) => s.slug === params.slug);
  if (!study) return {};
  const title = `${study.brand} case study`;
  return {
    title,
    description: `${study.summary} ${study.results.headline}`,
    openGraph: { title: `${title} · ${site.name}`, description: study.results.headline, type: "article" },
    alternates: { canonical: `/work/${study.slug}` },
  };
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const index = site.caseStudies.findIndex((s) => s.slug === params.slug);
  if (index < 0) notFound();
  const study = site.caseStudies[index];
  const prev = site.caseStudies[(index - 1 + site.caseStudies.length) % site.caseStudies.length];
  const next = site.caseStudies[(index + 1) % site.caseStudies.length];

  return (
    <>
      <Header solid />
      <main id="main" className="pt-16">
        <nav aria-label="Breadcrumb" className="container-page flex items-center gap-2 pt-8 text-sm text-ink-2">
          <a href="/" className="hover:text-ink hover:underline">
            Home
          </a>
          <span aria-hidden>/</span>
          <a href="/#work" className="hover:text-ink hover:underline">
            Work
          </a>
          <span aria-hidden>/</span>
          <span aria-current="page" className="font-semibold text-ink">
            {study.brand}
          </span>
        </nav>

        <CaseStudy study={study} index={index} />
        <Gallery only={study.brand} />

        {site.caseStudies.length > 1 && (
          <nav aria-label="More case studies" className="bg-ink text-paper">
            <div className="container-page grid gap-px sm:grid-cols-2">
              {(prev.slug === next.slug
                ? [{ s: next, label: "Next", dir: "" }]
                : [
                    { s: prev, label: "Previous", dir: "rotate-180" },
                    { s: next, label: "Next", dir: "" },
                  ]
              ).map(({ s, label, dir }) => (
                  <a key={label} href={`/work/${s.slug}`} className="group flex items-center justify-between gap-4 py-10 sm:px-2">
                    <span>
                      <span className="eyebrow block text-paper/55">{label} case study</span>
                      <span className="display mt-2 block text-4xl transition-colors group-hover:text-mustard">{s.brand}</span>
                    </span>
                    <Icon name="arrow" className={`h-6 w-6 shrink-0 text-mustard ${dir}`} />
                  </a>
                ))}
            </div>
          </nav>
        )}

        <section className="bg-tomato py-16 text-paper">
          <div className="container-page flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="display text-[clamp(2rem,4.5vw,3.25rem)] leading-tight">Want results like these?</p>
            <a href="/#contact" className="pill min-h-12 bg-mustard px-6 text-ink shadow-[0_6px_0_rgb(var(--ink))] hover:-translate-y-0.5">
              Work with {site.firstName} <Icon name="arrow" className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
