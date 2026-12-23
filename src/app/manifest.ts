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
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
