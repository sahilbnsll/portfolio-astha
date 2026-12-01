import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/content/site";
import { defaultDescription, keywords, siteUrl } from "@/lib/seo";
import "./globals.css";

/*
 * Fonts are self-hosted from src/app/fonts (the same Google Fonts files, OFL licensed), so builds
 * never depend on reaching Google Fonts. Each family is split like Google serves it: a latin file
 * (preloaded) and a latin-ext file (only downloaded for characters such as ₹).
 */
// unicode-range values are written inline because next/font only accepts literals.

/** Fraunces, variable (weight, opsz, SOFT, WONK). */
const displayLatin = localFont({
  src: "./fonts/fraunces-latin.woff2",
  weight: "100 900",
  display: "swap",
  declarations: [{ prop: "unicode-range", value: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" }],
  adjustFontFallback: "Times New Roman",
});
const displayExt = localFont({
  src: "./fonts/fraunces-latin-ext.woff2",
  weight: "100 900",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF" }],
});

/** Hanken Grotesk, variable weight. */
const sansLatin = localFont({
  src: "./fonts/hanken-grotesk-latin.woff2",
  weight: "100 900",
  display: "swap",
  declarations: [{ prop: "unicode-range", value: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" }],
});
const sansExt = localFont({
  src: "./fonts/hanken-grotesk-latin-ext.woff2",
  weight: "100 900",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF" }],
});

/** Caveat, handwriting for the paper-plane letter in the contact section. */
const hand = localFont({
  src: "./fonts/caveat-latin.woff2",
  weight: "400 700",
  display: "swap",
});

/** "'latin', 'latin-ext', 'latin fallback'": both files under one family list, metric-matched fallback last. */
const stack = (latin: { style: { fontFamily: string } }, ext: { style: { fontFamily: string } }) => {
  const [latinName, ...fallback] = latin.style.fontFamily.split(",").map((s) => s.trim());
  const extName = ext.style.fontFamily.split(",")[0].trim();
  return [latinName, extName, ...fallback].join(", ");
};

const fontVars = {
  "--font-display": stack(displayLatin, displayExt),
  "--font-sans": stack(sansLatin, sansExt),
  "--font-hand": hand.style.fontFamily,
} as React.CSSProperties;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${site.name} · ${site.role} in Gurugram`, template: `%s · ${site.name}` },
  description: defaultDescription,
  applicationName: site.name,
  authors: [{ name: site.name, url: "/about" }],
  creator: site.name,
  keywords,
  category: "portfolio",
  alternates: { canonical: "/" },
  formatDetection: { telephone: false, address: false, email: false },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: {
    type: "profile",
    siteName: `${site.name} · ${site.role}`,
    locale: "en_IN",
    url: "/",
    title: `${site.name} · ${site.role}`,
    description: defaultDescription,
    firstName: site.firstName,
    lastName: site.name.split(" ").slice(1).join(" "),
  },
  twitter: { card: "summary_large_image", title: `${site.name} · ${site.role}`, description: defaultDescription },
};

export const viewport: Viewport = {
  themeColor: "#2F3E2C",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" style={fontVars}>
      <body className="grain">{children}</body>
    </html>
  );
}
