import { site } from "@/content/site";
import { ogSize, renderOg } from "@/lib/og";

export const alt = `About ${site.name}, ${site.role}`;
export const size = ogSize;
export const contentType = "image/png";
export const runtime = "edge";

export default function Image() {
  return renderOg({
    eyebrow: `About · ${site.role}`,
    title: "The person behind the posts",
    subtitle: "Content, on-camera video, Meta ads and lead generation, from Gurugram.",
    chips: ["LinkedIn", "Instagram", "YouTube"],
  });
}
