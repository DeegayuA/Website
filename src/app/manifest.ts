import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { SITE_DESCRIPTION } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name}: portfolio`,
    short_name: site.name.split(" ")[0],
    description: SITE_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    // Match the site's actual monochrome palette (viewport themeColor pair)
    background_color: "#0C0C0C",
    theme_color: "#0C0C0C",
    icons: [
      // The browser loads the small one with every page, the large one only to install
      {
        src: "/icon.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/images/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/images/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
