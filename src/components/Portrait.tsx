import Image from "next/image";
import { site } from "@/content/site";
import { Sparkle } from "./Icon";

/**
 * The portrait with the reference's offset colour block behind it. Without a photo it shows a
 * monogram in the same frame, so the layout is final either way.
 */
export function Portrait({ className = "", variant = "hero" }: { className?: string; variant?: "hero" | "arch" }) {
  const initials = site.name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);

  const frame = variant === "arch" ? "rounded-t-full" : "rounded-[1.25rem]";
  const block = variant === "arch" ? "bg-forest" : "bg-tomato";
  // Hero: the full-length photo. Arch (contact card): its own photo, falling back to the hero one.
  const src = variant === "arch" ? site.portraitContact || site.portrait : site.portrait;
  // Where each photo sits in its frame, so her face and pose stay in view.
  const focus = variant === "arch" ? "object-[50%_30%]" : "object-[50%_95%]";

  return (
    <div className={`relative ${className}`}>
      <div className={`absolute -left-4 -top-4 h-[88%] w-[88%] ${block} ${variant === "arch" ? "rounded-t-full" : "rounded-[1.25rem]"}`} aria-hidden />
      <div className={`relative aspect-[4/5] overflow-hidden ${frame} bg-sand`}>
        {src ? (
          <Image
            src={src}
            alt={`Portrait of ${site.name}`}
            fill
            priority={variant === "hero"}
            sizes="(min-width: 1024px) 30vw, 80vw"
            className={`object-cover ${focus}`}
          />
        ) : (
          <div role="img" aria-label={`${site.name} (portrait placeholder)`} className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_30%_20%,rgb(var(--paper-2)),rgb(var(--sand)))] text-forest">
            <span className="display text-[9rem] leading-none sm:text-[11rem]">{initials}</span>
            <Sparkle className="absolute right-[14%] top-[14%] h-8 w-8 text-tomato" animated />
            {/* Reminder for whoever edits the site; never shown on the live build. */}
            {process.env.NODE_ENV !== "production" && (
              <span className="eyebrow absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-paper/70 px-3 py-1.5 text-ink-2">
                Add portrait in site.ts
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
