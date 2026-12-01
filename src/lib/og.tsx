import { ImageResponse } from "next/og";
import { site } from "@/content/site";

/**
 * The share card LinkedIn, WhatsApp and X show when someone pastes a link. Same palette as the
 * site: forest ground, cream type, mustard and tomato accents, the four-point sparkle.
 */
export const ogSize = { width: 1200, height: 630 };

const C = {
  forest: "#2F3E2C",
  paper: "#F7F0E3",
  mustard: "#F5B634",
  tomato: "#E8553A",
  ink: "#161613",
};

const sparkle = "M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0z";

function Sparkle({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path d={sparkle} fill={color} />
    </svg>
  );
}

/** Google Fonts serves a TTF when asked without a modern user agent; fall back silently offline. */
async function loadFont(family: string, weight: number): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(`https://fonts.googleapis.com/css2?family=${family}:wght@${weight}`).then((r) => r.text());
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    return await fetch(url).then((r) => r.arrayBuffer());
  } catch {
    return null;
  }
}

export async function renderOg({ eyebrow, title, subtitle, chips }: { eyebrow: string; title: string; subtitle: string; chips: string[] }) {
  const [serif, sans] = await Promise.all([loadFont("Fraunces", 800), loadFont("Hanken+Grotesk", 600)]);
  const fonts = [
    serif && { name: "Fraunces", data: serif, weight: 800 as const, style: "normal" as const },
    sans && { name: "Hanken", data: sans, weight: 600 as const, style: "normal" as const },
  ].filter(Boolean) as { name: string; data: ArrayBuffer; weight: 800 | 600; style: "normal" }[];

  const initials = site.name
    .split(" ")
    .map((w) => w[0])
    .join("");
  // Her portrait, bundled with this route (a 540×680 crop), falling back to initials.
  const photo = await fetch(new URL("./og-portrait.jpg", import.meta.url))
    .then((r) => (r.ok ? r.arrayBuffer() : null))
    .catch(() => null);
  const sub = subtitle.length > 120 ? `${subtitle.slice(0, subtitle.lastIndexOf(" ", 117))}…` : subtitle;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: C.forest, color: C.paper, padding: 64, fontFamily: "Hanken" }}>
        <div style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <Sparkle size={30} color={C.tomato} />
            <span style={{ fontSize: 22, letterSpacing: 4, textTransform: "uppercase", color: "rgba(247,240,227,0.8)" }}>{eyebrow}</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "Fraunces", fontSize: title.length > 14 ? 96 : 120, lineHeight: 0.95, letterSpacing: -3 }}>{title}</span>
            <span style={{ marginTop: 24, fontSize: 32, lineHeight: 1.3, color: C.mustard, maxWidth: 680 }}>{sub}</span>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            {chips.map((c) => (
              <span key={c} style={{ fontSize: 20, padding: "10px 20px", borderRadius: 999, border: "2px solid rgba(247,240,227,0.35)" }}>
                {c}
              </span>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", width: 330, alignItems: "center", justifyContent: "center", position: "relative" }}>
          <div style={{ position: "absolute", top: 70, left: 10, width: 270, height: 340, borderRadius: 28, background: C.tomato, display: "flex" }} />
          <div
            style={{
              position: "relative",
              marginTop: 40,
              marginLeft: 40,
              width: 270,
              height: 340,
              borderRadius: 28,
              background: "#BDAE90",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "Fraunces",
              fontSize: 130,
              color: C.forest,
              overflow: "hidden",
            }}
          >
            {photo ? (
              // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
              <img src={photo as unknown as string} width={270} height={340} style={{ width: 270, height: 340, objectFit: "cover" }} />
            ) : (
              initials
            )}
          </div>
          <div style={{ position: "absolute", top: 30, right: 0, display: "flex" }}>
            <Sparkle size={64} color={C.mustard} />
          </div>
        </div>
      </div>
    ),
    { ...ogSize, fonts: fonts.length ? fonts : undefined },
  );
}
