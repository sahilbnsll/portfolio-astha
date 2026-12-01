import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Icon, Sparkle } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { Marquee } from "@/components/Marquee";
import { ResumeButton } from "@/components/ResumeButton";
import { RevealObserver } from "@/components/Reveal";
import { ShareBar } from "@/components/ShareBar";
import { ToolLogo } from "@/components/ToolLogo";
import { site } from "@/content/site";
import { absolute, breadcrumbLd, ids, personLd } from "@/lib/seo";

const description = `${site.name} is a ${site.role.toLowerCase()} in Gurugram. Her story, how she thinks about content, where she has worked, and the tools she uses.`;

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "/about" },
  openGraph: { type: "profile", url: "/about", title: `About ${site.name}`, description },
  twitter: { card: "summary_large_image", title: `About ${site.name}`, description },
};

/** How she approaches the work, each one grounded in a real project. */
const principles = [
  {
    title: "Explain, don't advertise.",
    text: "Business owners scroll past ads but stop for answers. At BNYPay I turn payments jargon into myth-busters and step-by-step carousels people actually read.",
  },
  {
    title: "Put a real face on it.",
    text: "People trust people. At JSR Developers I presented home tours and site progress on camera, so the brand had a face and not just a logo.",
  },
  {
    title: "Every post starts a conversation.",
    text: "A first comment with a poll or a DM keyword turns a like into a reply, and a reply into a lead worth following up.",
  },
  {
    title: "Spend on what already works.",
    text: "Organic posts are the test. The ones that land become Meta ads, tuned on cost per lead, and every enquiry gets a follow-up until it converts.",
  },
];

export default function AboutPage() {
  const current = site.experience[0];
  const facts = [
    { label: "Based in", value: site.location },
    current && { label: "Right now", value: `${current.role}, ${current.org.split(" · ")[0]}` },
    { label: "Works across", value: "LinkedIn, Instagram & YouTube" },
    site.education[0] && { label: "Studying", value: site.education[0].title },
  ].filter(Boolean) as { label: string; value: string }[];

  const graph = [
    { "@type": "ProfilePage", "@id": `${absolute("/about")}#webpage`, url: absolute("/about"), name: `About ${site.name}`, description, mainEntity: { "@id": ids.person }, inLanguage: "en-IN" },
    personLd,
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: "About", path: "/about" },
    ]),
  ];

  return (
    <>
      <JsonLd graph={graph} />
      <Header solid />
      <main id="main" className="pt-16">
        {/* Intro */}
        <section aria-labelledby="about-title" className="relative overflow-hidden bg-paper">
          <div className="container-page grid gap-14 pb-20 pt-10 sm:pt-14 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pb-28">
            <div className="lg:col-span-7">
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-ink-2">
                <a href="/" className="link-underline hover:text-ink">
                  Home
                </a>
                <span aria-hidden>/</span>
                <span aria-current="page" className="font-semibold text-ink">
                  About
                </span>
              </nav>
              <p className="eyebrow mt-10 text-tomato-ink" data-reveal>
                About {site.firstName}
              </p>
              <h1 id="about-title" className="display mt-4 text-[clamp(3rem,8.5vw,7rem)] leading-[0.92]" data-reveal>
                The person <span className="italic text-tomato">behind</span> the posts.
              </h1>
              <p className="mt-8 max-w-2xl text-[clamp(1.1rem,1.6vw,1.3rem)] leading-relaxed text-ink-2" data-reveal>
                {site.intro}
              </p>

              <dl className="mt-10 grid max-w-2xl gap-px overflow-hidden rounded-2xl bg-ink/10 sm:grid-cols-2" data-reveal>
                {facts.map((f) => (
                  <div key={f.label} className="bg-paper px-5 py-4">
                    <dt className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-2">{f.label}</dt>
                    <dd className="mt-1 font-semibold">{f.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-10 flex flex-wrap gap-3" data-reveal>
                <a href="/#contact" className="pill group min-h-12 bg-mustard px-6 text-ink shadow-[0_5px_0_rgb(var(--ink))] hover:-translate-y-0.5 hover:shadow-[0_7px_0_rgb(var(--ink))]">
                  Work with me <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <ResumeButton variant="outline" className="min-h-12 px-6" />
              </div>
            </div>

            <figure className="relative mx-auto w-full max-w-[22rem] lg:col-span-5 lg:max-w-none lg:pl-6" data-reveal="clip">
              <div className="absolute -left-3 top-8 h-[90%] w-[90%] rounded-t-full rounded-b-[1.5rem] bg-forest" aria-hidden />
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[1.5rem] bg-paper-2 shadow-[0_24px_60px_-30px_rgb(var(--ink)/0.6)]">
                <Image
                  src={site.portraitContact || site.portrait}
                  alt={`Portrait of ${site.name}`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 34vw, 22rem"
                  className="object-cover object-[50%_30%]"
                />
              </div>
              <figcaption className="absolute -bottom-4 right-2 rotate-[-4deg] rounded-2xl bg-mustard px-4 py-3 text-ink shadow-[0_6px_0_rgb(var(--ink))]">
                <span className="display block text-2xl leading-none">{site.firstName} Shah</span>
                <span className="mt-1 block text-[11px] font-semibold uppercase tracking-[0.12em]">{site.role}</span>
              </figcaption>
              <Sparkle className="absolute -right-2 top-4 h-10 w-10 text-tomato" animated />
            </figure>
          </div>
        </section>

        <div className="border-y border-ink/10 bg-forest py-5 text-paper">
          <Marquee items={site.marquee} itemClassName="text-[clamp(1.5rem,3.2vw,2.5rem)]" duration={40} />
        </div>

        {/* Story */}
        <section aria-labelledby="story-title" className="bg-paper py-24 sm:py-28">
          <div className="container-page grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <p className="eyebrow text-ink-2">My story</p>
                <h2 id="story-title" className="display mt-3 text-[clamp(2.5rem,5vw,4rem)]" data-reveal>
                  From explainers to enquiries
                </h2>
              </div>
            </div>
            <div className="space-y-6 text-[clamp(1.05rem,1.4vw,1.2rem)] leading-[1.75] text-ink-2 lg:col-span-7 lg:col-start-6">
              {site.bio.map((p, i) => (
                <p key={p.slice(0, 24)} data-reveal className={i === 0 ? "text-[1.15em] leading-[1.6] text-ink" : ""}>
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* Principles */}
        <section aria-labelledby="principles-title" className="bg-forest py-24 text-paper sm:py-28">
          <div className="container-page">
            <p className="eyebrow text-paper/60">How I work</p>
            <h2 id="principles-title" className="display mt-3 max-w-3xl text-[clamp(2.5rem,6vw,5rem)] leading-[0.95]" data-reveal>
              Four things I <span className="italic text-mustard">believe</span> about content
            </h2>
            <ol className="mt-14 grid gap-5 md:grid-cols-2">
              {principles.map((p, i) => (
                <li
                  key={p.title}
                  className="group relative overflow-hidden rounded-[1.5rem] border border-paper/15 bg-forest-2/60 p-7 transition duration-300 hover:-translate-y-1 hover:border-mustard/60 sm:p-9"
                  data-reveal
                  style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}
                >
                  <span className="display text-5xl text-mustard/90">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="display mt-5 text-[clamp(1.6rem,2.6vw,2.1rem)] leading-tight">{p.title}</h3>
                  <p className="mt-3 max-w-md leading-relaxed text-paper/75">{p.text}</p>
                  <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-mustard transition-transform duration-500 ease-out group-hover:scale-x-100" aria-hidden />
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Experience, education, toolkit */}
        <section aria-labelledby="experience-title" className="bg-paper py-24 sm:py-28">
          <div className="container-page grid gap-16 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="eyebrow text-ink-2">Experience</p>
              <h2 id="experience-title" className="display mt-3 text-[clamp(2.5rem,5vw,4rem)]" data-reveal>
                Where I&rsquo;ve worked
              </h2>
              <ol className="relative mt-12 space-y-12 border-l-2 border-ink/10 pl-8 sm:pl-10">
                {site.experience.map((x, i) => (
                  <li key={`${x.org}${x.years}`} className="relative" data-reveal style={{ ["--reveal-delay" as string]: `${i * 60}ms` }}>
                    <span
                      className={`absolute -left-[2.55rem] top-1 grid h-5 w-5 place-items-center rounded-full border-2 sm:-left-[3.05rem] ${i === 0 ? "border-tomato bg-tomato" : "border-ink/25 bg-paper"}`}
                      aria-hidden
                    >
                      {i === 0 && <span className="h-2 w-2 animate-ping rounded-full bg-paper motion-reduce:animate-none" />}
                    </span>
                    <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-tomato-ink">{x.years}</p>
                    <h3 className="display mt-2 text-[clamp(1.5rem,2.4vw,2rem)] leading-tight">{x.role}</h3>
                    <p className="mt-1 font-semibold text-ink-2">{x.org}</p>
                    <p className="mt-3 max-w-xl leading-relaxed text-ink-2">{x.text}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="space-y-14 lg:col-span-4 lg:col-start-9">
              <div data-reveal>
                <h2 className="display text-3xl">Education</h2>
                <ul className="mt-6 space-y-5">
                  {site.education.map((e) => (
                    <li key={e.title} className="rounded-2xl bg-paper-2 p-5">
                      <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-2">{e.years}</p>
                      <p className="mt-1 font-semibold">{e.title}</p>
                      <p className="text-sm text-ink-2">{e.org}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div data-reveal>
                <h2 className="display text-3xl">Toolkit</h2>
                <ul className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-3">
                  {site.tools.map((t) => (
                    <li key={t.name} className="group">
                      <span className="grid aspect-square place-items-center rounded-xl bg-paper-2 transition duration-200 group-hover:-translate-y-0.5 group-hover:shadow-[0_6px_0_rgb(var(--mustard))]">
                        <ToolLogo name={t.name} className="h-[40%] w-[40%]" />
                      </span>
                      <span className="mt-1.5 block text-balance text-center text-[11px] leading-tight text-ink-2">{t.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Brands */}
        <section aria-labelledby="brands-title" className="bg-paper-2 py-20">
          <div className="container-page">
            <h2 id="brands-title" className="eyebrow text-ink-2">
              Brands I&rsquo;ve worked with
            </h2>
            <ul className="mt-8 grid grid-cols-1 gap-x-4 gap-y-8 min-[360px]:grid-cols-2 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4">
              {site.brands.map((b) => (
                <li key={b.name} className="flex min-w-0 items-center gap-3" data-reveal>
                  {b.logo && (
                    <span className="relative h-10 w-10 shrink-0 sm:h-12 sm:w-12">
                      <Image src={b.logo} alt="" fill sizes="96px" className="object-contain" />
                    </span>
                  )}
                  <span className="min-w-0 leading-tight">
                    <span className="display block text-[1.05rem] sm:text-xl">{b.name}</span>
                    <span className="block text-[12px] text-ink-2">{b.note}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Call to action */}
        <section aria-labelledby="cta-title" className="relative overflow-hidden bg-tomato-deep py-24 text-paper sm:py-28">
          <div className="container-page">
            <h2 id="cta-title" className="display max-w-4xl text-[clamp(2.6rem,7vw,6rem)] leading-[0.95]" data-reveal>
              Have a brand that needs a voice?
            </h2>
            <div className="mt-10 flex flex-wrap gap-3" data-reveal>
              <a href="/#contact" className="pill group min-h-12 bg-ink px-6 text-paper hover:-translate-y-0.5 hover:shadow-[0_6px_0_rgb(var(--mustard))]">
                Write me a letter <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a href={`mailto:${site.email}`} className="pill min-h-12 border border-paper/45 px-6 hover:border-paper hover:bg-paper/10">
                <Icon name="mail" className="h-4 w-4" /> {site.email}
              </a>
            </div>
            <ShareBar url={absolute("/about")} title={`About ${site.name}, ${site.role}`} tone="red" label="Share this page" className="mt-14 border-t border-paper/25 pt-8" />
          </div>
          <Sparkle className="absolute right-[7%] top-16 hidden h-16 w-16 text-mustard md:block" animated />
        </section>
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
