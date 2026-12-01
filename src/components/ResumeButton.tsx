import { site } from "@/content/site";
import { Icon } from "./Icon";

const styles = {
  /** Mustard pill with the hard ink shadow, for dark sections. */
  primary: "bg-mustard text-ink hover:-translate-y-0.5 hover:shadow-[0_6px_0_rgb(var(--ink))]",
  /** Outlined, for cream sections. */
  outline: "border border-ink/25 text-ink hover:border-ink",
  /** Outlined, for dark sections. */
  outlineDark: "border border-paper/40 text-paper hover:border-paper hover:bg-paper/10",
  /** Ink pill, for the header. */
  ink: "bg-ink text-paper hover:bg-forest",
};

/** Downloads her resume PDF (site.cvUrl). Renders nothing when no resume is set. */
export function ResumeButton({
  variant = "outline",
  label = "Download resume",
  className = "",
  onClick,
}: {
  variant?: keyof typeof styles;
  label?: string;
  className?: string;
  onClick?: () => void;
}) {
  if (!site.cvUrl) return null;
  return (
    <a
      href={site.cvUrl}
      download={`${site.name.replace(/\s+/g, "_")}_Resume.pdf`}
      onClick={onClick}
      className={`pill ${styles[variant]} ${className}`}
    >
      <Icon name="download" className="h-4 w-4" />
      {label}
    </a>
  );
}
