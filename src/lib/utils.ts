/** Joins class names, skipping empty ones (the shadcn `cn` helper, without its dependencies). */
export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
