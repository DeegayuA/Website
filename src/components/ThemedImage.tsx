import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

/** next/image that follows the light or dark theme of the page. Pictures in
    /images/themed exist twice: name.webp for the dark theme and name-light.webp
    for the light one. All other pictures look the same in both themes.
    Both versions are in the HTML and CSS shows one of them, so the theme button
    works at once. Keep them lazy: a browser does not load a lazy image it
    cannot show. */
export function ThemedImage({
  src,
  alt,
  className,
  ...props
}: Omit<ImageProps, "src" | "priority"> & { src: string }) {
  if (!src.startsWith("/images/themed/")) {
    return <Image {...props} alt={alt} src={src} className={className} />;
  }
  return (
    <>
      <Image
        {...props}
        alt={alt}
        src={src.replace(".webp", "-light.webp")}
        className={cn(className, "dark:hidden")}
      />
      <Image {...props} alt={alt} src={src} className={cn(className, "hidden dark:block")} />
    </>
  );
}
