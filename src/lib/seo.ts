import { site } from "@/content/site";

/**
 * The site's public address, used for canonical links, the sitemap and share previews.
 * Order: site.url (set it once there's a custom domain) → NEXT_PUBLIC_SITE_URL → Vercel's
 * production domain → local dev.
 */
export const siteUrl = (
  site.url ||
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3005")
).replace(/\/$/, "");

export const absolute = (path = "/") => `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;

export const defaultDescription = `${site.name} is a ${site.role.toLowerCase()} in ${site.location} running LinkedIn, Instagram and YouTube for brands: content writing, on-camera video, Meta ads and lead generation.`;

export const keywords = [
  site.name,
  "social media manager",
  "social media manager Gurugram",
  "LinkedIn content",
  "Instagram Reels",
  "Meta ads",
  "lead generation",
  "content creation",
  "video editing",
  "content marketing",
];

/** Stable ids so the JSON-LD blocks on different pages describe the same person and site. */
export const ids = {
  person: `${siteUrl}/#person`,
  website: `${siteUrl}/#website`,
};

export const personLd = {
  "@type": "Person",
  "@id": ids.person,
  name: site.name,
  givenName: site.firstName,
  jobTitle: site.role,
  description: site.tagline,
  url: absolute("/about"),
  image: absolute(site.portrait),
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Gurugram", addressRegion: "Haryana", addressCountry: "IN" },
  sameAs: site.socials.map((s) => s.url),
  knowsAbout: site.skills,
  worksFor: site.experience[0] ? { "@type": "Organization", name: site.experience[0].org.split(" · ")[0] } : undefined,
  alumniOf: site.education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.org })),
};

export const websiteLd = {
  "@type": "WebSite",
  "@id": ids.website,
  url: absolute("/"),
  name: `${site.name} · ${site.role}`,
  inLanguage: "en-IN",
  publisher: { "@id": ids.person },
};

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absolute(it.path) })),
  };
}

/** Serialises a JSON-LD graph safely for a <script> tag. */
export function ldScript(graph: object[]) {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

/** Trims text to a search-snippet length at a word boundary. */
export function clip(text: string, max = 158) {
  if (text.length <= max) return text;
  return text.slice(0, text.lastIndexOf(" ", max - 1)).replace(/[,;:.\s]+$/, "") + "…";
}
