import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/content/site";
import { breadcrumbLd } from "@/lib/seo";

const updated = "1 December 2026";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `How ${site.name}'s portfolio handles your data: what the contact form collects, who processes it, and the choices you have. No cookies, no tracking.`,
  alternates: { canonical: "/privacy" },
  openGraph: { url: "/privacy", title: `Privacy policy · ${site.name}` },
};

const sections: { title: string; body: React.ReactNode }[] = [
  {
    title: "The short version",
    body: (
      <>
        <p>
          This site has no cookies, no analytics and no ad trackers. The only personal data it collects is what you choose to send through the contact letter, and that
          is used for one thing: replying to you.
        </p>
      </>
    ),
  },
  {
    title: "Who is responsible",
    body: (
      <p>
        This portfolio belongs to {site.name}, a {site.role.toLowerCase()} based in {site.location}. For anything about your data, write to{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    ),
  },
  {
    title: "What the contact letter collects",
    body: (
      <>
        <p>When you send a letter from the contact section, these details are sent:</p>
        <ul>
          <li>your name and email address, so {site.firstName} can reply;</li>
          <li>your company or brand, if you add it;</li>
          <li>your message and the topic you picked (for example &ldquo;Freelance project&rdquo;).</li>
        </ul>
        <p>
          The letter is delivered by <a href="https://formspree.io/legal/privacy-policy" target="_blank" rel="noopener noreferrer">Formspree</a>, a form service that
          emails it to {site.firstName}&rsquo;s inbox and keeps a copy under its own privacy policy. Your details are never sold, shared for marketing or added to a
          mailing list.
        </p>
      </>
    ),
  },
  {
    title: "Embedded posts",
    body: (
      <p>
        The work section shows real posts from LinkedIn, Instagram and YouTube. Nothing from those platforms loads until you tap a post. When you do, the post is
        loaded from that platform (YouTube through its privacy-enhanced <code>youtube-nocookie.com</code> player), and the platform&rsquo;s own privacy policy and
        cookies apply to that window.
      </p>
    ),
  },
  {
    title: "Hosting and logs",
    body: (
      <p>
        The site is hosted on Vercel. Like any web host, Vercel processes basic technical data, such as IP address, browser type and the pages requested, to deliver
        the site and protect it from abuse. This data isn&rsquo;t used to identify or profile visitors.
      </p>
    ),
  },
  {
    title: "How long data is kept",
    body: <p>Letters are kept in {site.firstName}&rsquo;s inbox for as long as the conversation is useful, and deleted on request.</p>,
  },
  {
    title: "Your choices and rights",
    body: (
      <p>
        You can ask to see, correct or delete anything you have sent, or withdraw your consent, at any time by emailing <a href={`mailto:${site.email}`}>{site.email}</a>.
        These rights apply under India&rsquo;s Digital Personal Data Protection Act, 2023, and similar laws where you live.
      </p>
    ),
  },
  {
    title: "Changes",
    body: <p>If this policy changes, the date at the top of the page changes with it.</p>,
  },
];

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        graph={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Privacy policy", path: "/privacy" },
          ]),
        ]}
      />
      <Header solid />
      <main id="main" className="bg-paper pt-16">
        <div className="container-page pb-24 pt-10 sm:pt-14">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-ink-2">
            <a href="/" className="link-underline hover:text-ink">
              Home
            </a>
            <span aria-hidden>/</span>
            <span aria-current="page" className="font-semibold text-ink">
              Privacy policy
            </span>
          </nav>
          <div className="mt-10 grid gap-12 lg:grid-cols-12">
            <header className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <p className="eyebrow text-tomato-ink">Legal</p>
                <h1 className="display mt-3 text-[clamp(2.75rem,6vw,4.75rem)] leading-[0.95]">Privacy policy</h1>
                <p className="mt-5 text-sm text-ink-2">Last updated {updated}</p>
              </div>
            </header>
            <div className="prose-legal space-y-12 lg:col-span-7 lg:col-start-6">
              {sections.map((s, i) => (
                <section key={s.title} aria-labelledby={`privacy-${i}`}>
                  <h2 id={`privacy-${i}`} className="display text-[clamp(1.5rem,2.4vw,2rem)]">
                    {s.title}
                  </h2>
                  <div className="mt-4 space-y-4 text-[17px] leading-[1.75] text-ink-2">{s.body}</div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
