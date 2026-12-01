import { site } from "@/content/site";
import { ogSize, renderOg } from "@/lib/og";

export const alt = `Social media case study by ${site.name}`;
export const size = ogSize;
export const contentType = "image/png";
export const runtime = "edge";

export default function Image({ params }: { params: { slug: string } }) {
  const study = site.caseStudies.find((s) => s.slug === params.slug) ?? site.caseStudies[0];
  return renderOg({
    eyebrow: `Case study · ${site.name}`,
    title: study.brand,
    subtitle: study.results.headline,
    chips: study.skills.slice(0, 3),
  });
}
