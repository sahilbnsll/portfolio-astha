import { Sparkle } from "./Icon";

/** An endless line of words, e.g. "SOCIAL MEDIA SOCIAL MEDIA", or the platforms she works on. */
export function Marquee({
  items,
  outline = false,
  className = "",
  itemClassName = "",
  duration = 38,
  reverse = false,
  separator = "sparkle",
}: {
  items: string[];
  outline?: boolean;
  className?: string;
  itemClassName?: string;
  duration?: number;
  reverse?: boolean;
  separator?: "sparkle" | "none";
}) {
  // Two identical halves; the track slides by exactly one half, so the loop has no seam.
  const half = (key: string) => (
    <div className="flex shrink-0 items-center" aria-hidden={key === "b"}>
      {items.map((item, i) => (
        <span key={`${key}${i}`} className="flex items-center">
          <span className={`display whitespace-nowrap px-[0.35em] uppercase ${outline ? "outline-type" : ""} ${itemClassName}`}>
            {item}
          </span>
          {separator === "sparkle" && <Sparkle className="h-[0.42em] w-[0.42em] shrink-0 opacity-90" />}
        </span>
      ))}
    </div>
  );
  return (
    // Outlined marquees are ornament (the "SOCIAL MEDIA" bands), so screen readers skip them.
    <div className={`marquee-mask overflow-hidden ${className}`} aria-hidden={outline || undefined}>
      <div
        className="flex w-max animate-marquee motion-reduce:animate-none"
        style={{
          ["--marquee-duration" as string]: `${duration}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {half("a")}
        {half("b")}
      </div>
    </div>
  );
}
