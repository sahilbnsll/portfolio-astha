import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Icon, Sparkle } from "@/components/Icon";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <Header solid />
      <main id="main" className="relative overflow-hidden bg-forest pt-16 text-paper">
        <div className="container-page relative flex min-h-[78svh] flex-col justify-center py-20">
          <p className="display select-none text-[clamp(7rem,30vw,22rem)] leading-[0.8] text-mustard" aria-hidden>
            404
          </p>
          <h1 className="display mt-6 max-w-3xl text-[clamp(2.25rem,5.5vw,4.5rem)] leading-[0.98]">This post didn&rsquo;t make the feed.</h1>
          <p className="mt-5 max-w-xl text-lg text-paper/75">The page you&rsquo;re looking for has moved or never existed. Here&rsquo;s where to go instead.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="/" className="pill group min-h-12 bg-mustard px-6 text-ink hover:-translate-y-0.5 hover:shadow-[0_6px_0_rgb(var(--tomato))]">
              Back to the portfolio <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="/#work" className="pill min-h-12 border border-paper/35 px-6 hover:border-paper hover:bg-paper/10">
              See {site.firstName}&rsquo;s work
            </a>
            <a href="/#contact" className="pill min-h-12 border border-paper/35 px-6 hover:border-paper hover:bg-paper/10">
              Get in touch
            </a>
          </div>
          <Sparkle className="absolute right-[8%] top-[18%] h-16 w-16 text-tomato" animated />
        </div>
      </main>
      <Footer />
    </>
  );
}
