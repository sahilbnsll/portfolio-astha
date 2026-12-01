import { About } from "@/components/About";
import { Campaigns } from "@/components/Campaigns";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Playbook } from "@/components/Playbook";
import { Process } from "@/components/Process";
import { RevealObserver } from "@/components/Reveal";
import { Resume } from "@/components/Resume";
import { Services } from "@/components/Services";
import { Testimonials } from "@/components/Testimonials";
import { Work } from "@/components/Work";
import { site } from "@/content/site";

/** Structured data so search engines can show her as a person with a role and profiles. */
const personLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  description: site.tagline,
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressLocality: site.location },
  sameAs: site.socials.map((s) => s.url),
  knowsAbout: site.skills,
  alumniOf: site.education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.org })),
  ...(site.url ? { url: site.url } : {}),
}).replace(/</g, "\\u003c");

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personLd }} />
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Playbook />
        <Services />
        <Work />
        <Campaigns />
        <Process />
        <Gallery />
        <Resume />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
