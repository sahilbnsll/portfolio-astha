import {
  siCanva,
  siClaude,
  siGooglesheets,
  siInstagram,
  siLinkedin,
  siMeta,
  siOpenai,
  siYoutubestudio,
  type SimpleIcon,
} from "simple-icons";

/**
 * Official tool logos. Most come from Simple Icons (open-licensed brand marks); CapCut uses its
 * own site icon, and MS Office is drawn as the Microsoft four-square mark. Unknown names fall
 * back to a two-letter monogram, so adding a tool in site.ts never breaks the grid.
 */
const ICONS: Record<string, SimpleIcon> = {
  "meta ads manager": siMeta,
  "meta business suite": siMeta,
  "meta ads & business suite": siMeta,
  "instagram insights": siInstagram,
  instagram: siInstagram,
  "youtube studio": siYoutubestudio,
  canva: siCanva,
  "claude ai": siClaude,
  claude: siClaude,
  chatgpt: siOpenai,
  "google sheets": siGooglesheets,
  linkedin: siLinkedin,
};

const IMAGES: Record<string, string> = {
  capcut: "/logos/capcut.ico",
};

/** "Meta Business Suite" → "MB", "CapCut" → "CC", "Canva" → "Ca". */
export function monogram(name: string) {
  const caps = name.match(/[A-Z0-9]/g) ?? [];
  return caps.length >= 2 ? caps.slice(0, 2).join("") : name.slice(0, 2);
}

export function ToolLogo({ name, className = "h-6 w-6" }: { name: string; className?: string }) {
  const key = name.toLowerCase();
  const icon = ICONS[key];
  if (icon) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill={`#${icon.hex}`} role="img" aria-label={`${name} logo`}>
        <path d={icon.path} />
      </svg>
    );
  }
  if (IMAGES[key]) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={IMAGES[key]} alt={`${name} logo`} className={`${className} rounded-[22%] object-contain`} />;
  }
  if (key === "ms office" || key === "microsoft office") {
    return (
      <svg viewBox="0 0 24 24" className={className} role="img" aria-label={`${name} logo`}>
        <rect x="1" y="1" width="10.5" height="10.5" fill="#F25022" />
        <rect x="12.5" y="1" width="10.5" height="10.5" fill="#7FBA00" />
        <rect x="1" y="12.5" width="10.5" height="10.5" fill="#00A4EF" />
        <rect x="12.5" y="12.5" width="10.5" height="10.5" fill="#FFB900" />
      </svg>
    );
  }
  return (
    <span className={`${className} grid place-items-center text-[0.8em] font-bold`} aria-hidden>
      {monogram(name)}
    </span>
  );
}
