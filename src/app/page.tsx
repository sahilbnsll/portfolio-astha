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
import { JsonLd } from "@/components/JsonLd";
import { absolute, ids, personLd, websiteLd } from "@/lib/seo";

/** Structured data: the site, the person behind it, and this page as her profile. */
const graph = [
  websiteLd,
  personLd,
  { "@type": "ProfilePage", "@id": `${absolute("/")}#webpage`, url: absolute("/"), name: `${site.name} · ${site.role}`, isPartOf: { "@id": ids.website }, mainEntity: { "@id": ids.person }, inLanguage: "en-IN" },
];

export default function Home() {
  return (
    <>
      <JsonLd graph={graph} />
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
