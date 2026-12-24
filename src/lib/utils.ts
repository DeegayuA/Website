/** Join class names, skipping falsy values. */
export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

/** A title as the id of its place on the page, for links */
export const slug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
