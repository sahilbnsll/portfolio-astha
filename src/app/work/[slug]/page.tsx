import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/CaseStudy";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { Icon } from "@/components/Icon";
import { RevealObserver } from "@/components/Reveal";
import { site } from "@/content/site";
import { JsonLd } from "@/components/JsonLd";
import { ShareBar } from "@/components/ShareBar";
import { absolute, breadcrumbLd, clip, ids, personLd } from "@/lib/seo";

/** One page per case study, so a single project can be sent as its own link. */
export function generateStaticParams() {
  return site.caseStudies.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const study = site.caseStudies.find((s) => s.slug === params.slug);
  if (!study) return {};
  const title = `${study.brand} case study`;
  const description = clip(`${study.results.headline} ${study.summary}`);
  return {
    title,
    description,
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: { type: "article", url: `/work/${study.slug}`, title: `${title} · ${site.name}`, description, authors: [site.name] },
    twitter: { card: "summary_large_image", title: `${title} · ${site.name}`, description },
  };
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const index = site.caseStudies.findIndex((s) => s.slug === params.slug);
  if (index < 0) notFound();
  const study = site.caseStudies[index];
  const prev = site.caseStudies[(index - 1 + site.caseStudies.length) % site.caseStudies.length];
  const next = site.caseStudies[(index + 1) % site.caseStudies.length];

  const path = `/work/${study.slug}`;
  const graph = [
    {
      "@type": "CreativeWork",
      "@id": `${absolute(path)}#work`,
      name: `${study.brand}: ${study.results.headline}`,
      headline: study.results.headline,
      abstract: study.summary,
      url: absolute(path),
      creator: { "@id": ids.person },
      about: { "@type": "Organization", name: study.brand },
      genre: study.category,
      keywords: [...study.skills, ...study.platforms].join(", "),
      inLanguage: "en-IN",
    },
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: "Work", path: "/#work" },
      { name: study.brand, path },
    ]),
    personLd,
  ];

  return (
    <>
      <JsonLd graph={graph} />
      <Header solid />
      <main id="main" className="pt-16">
        <nav aria-label="Breadcrumb" className="container-page flex items-center gap-2 pt-8 text-sm text-ink-2">
          <a href="/" className="link-underline hover:text-ink">
            Home
          </a>
          <span aria-hidden>/</span>
          <a href="/#work" className="link-underline hover:text-ink">
            Work
          </a>
          <span aria-hidden>/</span>
          <span aria-current="page" className="font-semibold text-ink">
            {study.brand}
          </span>
        </nav>

        <CaseStudy study={study} index={index} />
        <Gallery only={study.brand} />

        <div className="border-t border-ink/10 bg-paper">
          <ShareBar url={absolute(path)} title={`${study.brand} case study · ${site.name}`} text={`${study.brand}: ${study.results.headline}`} label="Share this case study" className="container-page py-8" />
        </div>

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

        <section className="bg-tomato-deep py-16 text-paper">
          <div className="container-page flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="display text-[clamp(2rem,4.5vw,3.25rem)] leading-tight">Want results like these?</p>
            <a href="/#contact" className="pill group min-h-12 bg-mustard px-6 text-ink shadow-[0_6px_0_rgb(var(--ink))] hover:-translate-y-0.5 hover:shadow-[0_8px_0_rgb(var(--ink))]">
              Work with {site.firstName} <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
