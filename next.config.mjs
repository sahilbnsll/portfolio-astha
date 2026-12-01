/**
 * Security headers. The Content Security Policy allows only this site's own files, plus the
 * LinkedIn, Instagram and YouTube players that open when a visitor taps a post. Next.js needs
 * inline scripts for hydration, and dev mode needs eval, so the policy is production-only.
 */
const isProd = process.env.NODE_ENV === "production";

const embeds = ["https://www.linkedin.com", "https://www.instagram.com", "https://www.youtube-nocookie.com", "https://www.youtube.com"];
// Vercel's comment toolbar on preview deployments.
const vercelLive = ["https://vercel.live", "https://*.vercel.live"];

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${vercelLive.join(" ")}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "media-src 'self'",
  `connect-src 'self' ${vercelLive.join(" ")} wss://ws-us3.pusher.com`,
  `frame-src ${[...embeds, ...vercelLive].join(" ")}`,
  "manifest-src 'self'",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  ...(isProd ? [{ key: "Content-Security-Policy", value: csp }] : []),
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // NEXT_DIST_DIR lets a production build run beside `npm run dev` without overwriting its files.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: { formats: ["image/avif", "image/webp"], minimumCacheTTL: 60 * 60 * 24 * 30 },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Fonts, icons and the resume rarely change: let browsers and the CDN keep them.
      { source: "/icons/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/logos/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }] },
      { source: "/images/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }] },
      { source: "/:file(Astha_Shah_Resume.pdf)", headers: [{ key: "Cache-Control", value: "public, max-age=3600, must-revalidate" }] },
    ];
  },
};

export default nextConfig;
