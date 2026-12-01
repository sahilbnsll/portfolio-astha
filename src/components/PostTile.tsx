import Image from "next/image";
import type { Art, PostTile as Tile } from "@/content/site";
import { HoverVideo } from "./HoverVideo";
import { Icon } from "./Icon";

/**
 * One social post. With an `image` it shows the photo; without, it draws a poster-style
 * composition in the post's colours, so the template looks finished before real assets exist.
 * Type sizes use container units, so the same tile works inside a phone or full-width.
 */
export function PostTile({
  tile,
  compact = false,
  showMetric = false,
  className = "",
  sizes = "(min-width: 1024px) 25vw, 50vw",
}: {
  tile: Tile;
  /** Inside the phone mockup: smaller chrome, no metric. */
  compact?: boolean;
  showMetric?: boolean;
  className?: string;
  sizes?: string;
}) {
  const isVideo = ["Reel", "TikTok", "Short", "Story", "Video"].includes(tile.format);
  return (
    <div
      className={`group relative overflow-hidden ${compact ? "" : "ring-1 ring-inset ring-black/[0.06]"} ${className}`}
      style={{ background: tile.bg, color: tile.fg, containerType: "inline-size" }}
    >
      {tile.video && !compact ? (
        <HoverVideo src={tile.video} poster={tile.image} label={tile.title} />
      ) : tile.image ? (
        <Image src={tile.image} alt={tile.title} fill sizes={sizes} className="object-cover" />
      ) : (
        <>
          <ArtLayer art={tile.art} />
          <p
            className={`display absolute leading-[0.95] ${tile.art === "quote" ? "inset-x-[10%] top-1/2 -translate-y-1/2 text-center" : "left-[9%] right-[22%] top-[9%]"}`}
            style={{ fontSize: tile.art === "quote" ? "13cqw" : "11cqw" }}
          >
            {tile.title}
          </p>
        </>
      )}

      {/* Format badge, as Instagram shows it on the grid. */}
      <span className="absolute right-[6%] top-[6%] drop-shadow-sm" aria-hidden>
        {isVideo ? (
          <Icon name="play" className={compact ? "h-2.5 w-2.5" : "h-5 w-5"} />
        ) : tile.format === "Carousel" ? (
          <Icon name="carousel" className={compact ? "h-2.5 w-2.5" : "h-5 w-5"} />
        ) : null}
      </span>

      {showMetric && tile.metric && !compact && (
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-ink/85 px-3 py-1.5 text-xs font-semibold text-paper backdrop-blur-sm">
          <Icon name={isVideo ? "play" : tile.format === "Carousel" ? "bookmark" : "heart"} className="h-3.5 w-3.5" />
          <span className="num">{tile.metric}</span>
        </span>
      )}
    </div>
  );
}

function ArtLayer({ art }: { art: Art }) {
  const common = "absolute inset-0 h-full w-full";
  switch (art) {
    case "sun":
      return (
        <svg viewBox="0 0 100 125" className={common} preserveAspectRatio="xMidYMid slice" aria-hidden>
          <circle cx="70" cy="92" r="38" fill="currentColor" opacity="0.92" />
          <circle cx="70" cy="92" r="24" fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.5" transform="translate(-22 -22)" />
        </svg>
      );
    case "arch":
      return (
        <svg viewBox="0 0 100 125" className={common} preserveAspectRatio="xMidYMid slice" aria-hidden>
          <path d="M22 125V82a28 28 0 0 1 56 0v43z" fill="currentColor" opacity="0.9" />
          <path d="M34 125V86a16 16 0 0 1 32 0v39z" fill="currentColor" opacity="0.35" style={{ mixBlendMode: "multiply" }} />
        </svg>
      );
    case "stripes":
      return (
        <svg viewBox="0 0 100 125" className={common} preserveAspectRatio="xMidYMid slice" aria-hidden>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x="-20" y={62 + i * 13} width="140" height="6" fill="currentColor" opacity={0.95 - i * 0.15} transform="rotate(-14 50 90)" />
          ))}
        </svg>
      );
    case "grid":
      return (
        <svg viewBox="0 0 100 125" className={common} preserveAspectRatio="xMidYMid slice" aria-hidden>
          {[0, 1].map((r) =>
            [0, 1].map((c) => (
              <rect key={`${r}${c}`} x={10 + c * 42} y={56 + r * 30} width="38" height="26" rx="3" fill="currentColor" opacity={r === 0 && c === 0 ? 0.95 : 0.3} />
            )),
          )}
          <g fill="currentColor">
            {[0, 1, 2, 3, 4].map((i) => (
              <circle key={i} cx={40 + i * 5} cy="118" r="1.3" opacity={i === 0 ? 1 : 0.35} />
            ))}
          </g>
        </svg>
      );
    case "wave":
      return (
        <svg viewBox="0 0 100 125" className={common} preserveAspectRatio="xMidYMid slice" aria-hidden>
          {[0, 1, 2, 3].map((i) => (
            <path
              key={i}
              d={`M-5 ${70 + i * 12} q 13 -10 26 0 t 26 0 t 26 0 t 26 0 t 26 0`}
              fill="none"
              stroke="currentColor"
              strokeWidth="3.2"
              opacity={1 - i * 0.2}
            />
          ))}
        </svg>
      );
    case "chart":
      return (
        <svg viewBox="0 0 100 125" className={common} preserveAspectRatio="xMidYMid slice" aria-hidden>
          <path d="M10 112H90" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
          {[22, 30, 26, 42, 38, 56].map((h, i) => (
            <rect key={i} x={13 + i * 12.5} y={112 - h} width="8" height={h} rx="1.5" fill="currentColor" opacity={i === 5 ? 1 : 0.35 + i * 0.08} />
          ))}
          <path d="M17 86 L29.5 78 L42 82 L54.5 66 L67 70 L79.5 52" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="79.5" cy="52" r="2.6" fill="currentColor" />
        </svg>
      );
    case "quote":
      return (
        <svg viewBox="0 0 100 125" className={common} preserveAspectRatio="xMidYMid slice" aria-hidden>
          <text x="10" y="40" fontSize="44" fontFamily="Georgia, serif" fill="currentColor" opacity="0.25">
            “
          </text>
          <path d="M44 106c.4 3.6 3.3 6.5 7 7-3.7.4-6.6 3.3-7 7-.4-3.7-3.3-6.6-7-7 3.7-.5 6.6-3.4 7-7z" fill="currentColor" opacity="0.8" transform="translate(6 -4)" />
        </svg>
      );
  }
}
