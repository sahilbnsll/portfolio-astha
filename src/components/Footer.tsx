import { site } from "@/content/site";
import { Icon, Sparkle } from "./Icon";

export function Footer() {
  return (
    <footer className="bg-ink py-10 text-paper/75">
      <div className="container-page flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2">
          <Sparkle className="h-5 w-5 text-tomato" />
          <span className="display text-lg text-paper">{site.name}</span>
          <span className="text-sm">· {site.role}</span>
        </p>
        <p className="text-sm">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <a href="#top" className="inline-flex items-center gap-2 text-sm font-semibold text-paper hover:text-mustard">
          Back to top <Icon name="arrow-up" className="h-4 w-4" />
        </a>
      </div>
    </footer>
  );
}
