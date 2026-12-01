import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { absolute } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: absolute("/"), lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: absolute("/about"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...site.caseStudies.map((s) => ({ url: absolute(`/work/${s.slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: absolute("/resume"), lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: absolute("/privacy"), lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];
}
