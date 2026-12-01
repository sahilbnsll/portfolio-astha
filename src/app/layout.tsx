import type { Metadata, Viewport } from "next";
import { Caveat, Fraunces, Hanken_Grotesk } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  variable: "--font-display",
  display: "swap",
});

const sans = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

/** Handwriting for the paper-plane letter in the contact section. */
const hand = Caveat({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-hand",
  display: "swap",
});

const description = `${site.name} is a ${site.role.toLowerCase()} based in ${site.location}. ${site.tagline}`;

/** Absolute base for share-image URLs: the configured domain, Vercel's, or local dev. */
const baseUrl =
  site.url ||
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3005");

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: { default: `${site.name} · ${site.role}`, template: `%s · ${site.name}` },
  description,
  openGraph: {
    title: `${site.name} · ${site.role}`,
    description,
    type: "profile",
  },
  twitter: { card: "summary_large_image", title: `${site.name} · ${site.role}`, description },
};

export const viewport: Viewport = {
  themeColor: "#2F3E2C",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${hand.variable}`}>
      <body className="grain">{children}</body>
    </html>
  );
}
