import type { MetadataRoute } from "next";
import { absolute, siteUrl } from "@/lib/seo";

/** Preview deployments stay out of search results; only production is indexed. */
export default function robots(): MetadataRoute.Robots {
  const isPreview = process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production";
  if (isPreview) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/resume/designed", "/api/"] },
    sitemap: absolute("/sitemap.xml"),
    host: siteUrl,
  };
}
