import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Preloader } from "@/components/Preloader";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CustomCursor } from "@/components/CustomCursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { AuroraBackground } from "@/components/AuroraBackground";
import { site } from "@/data/site";
import { getFestivals } from "@/lib/holidays";
import { seasonScript, seasonWindows } from "@/lib/season";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/seo";
import "./globals.css";

/* The font files are part of the project. With next/font/google a build failed
   whenever Google's font server did not answer. Basic Latin and Sinhala only. */
const kanit = localFont({
  variable: "--font-kanit",
  src: [
    { path: "./fonts/kanit-300.woff2", weight: "300" },
    { path: "./fonts/kanit-400.woff2", weight: "400" },
    { path: "./fonts/kanit-500.woff2", weight: "500" },
    { path: "./fonts/kanit-600.woff2", weight: "600" },
    { path: "./fonts/kanit-700.woff2", weight: "700" },
    { path: "./fonts/kanit-800.woff2", weight: "800" },
    { path: "./fonts/kanit-900.woff2", weight: "900" },
  ],
  display: "swap",
});

const notoSinhala = localFont({
  variable: "--font-sinhala",
  src: "./fonts/noto-sans-sinhala.woff2",
  weight: "700 900",
  declarations: [
    { prop: "unicode-range", value: "U+964-965, U+D81-DF4, U+1CF2, U+200C-200D, U+25CC, U+111E1-111F4" },
  ],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: SITE_TITLE,
    template: `%s — ${site.name}`,
  },
  description: SITE_DESCRIPTION,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  // canonical lives on page-level metadata (src/app/page.tsx) — a global
  // one here would leak onto 404s and every future route
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_GB",
    // og:image comes from the file convention (src/app/opengraph-image.tsx),
    // which outranks anything listed here — keep this empty to avoid a stale double.
  },
  // No title/description here: they'd be inherited verbatim by every
  // subpage's Twitter card. Next falls back to each page's resolved values.
  twitter: {
    card: "summary_large_image",
    creator: "@DeegayuA",
  },
  // The page has its own dark theme. This asks the Dark Reader extension to leave
  // the colours alone, otherwise it paints the festival lights white.
  other: { "darkreader-lock": "true" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F2F3F5" },
    { media: "(prefers-color-scheme: dark)", color: "#0C0C0C" },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const seasons = seasonWindows(await getFestivals());
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${kanit.variable} ${notoSinhala.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {/* Runs before first paint: raise the CSS veil (globals.css
            html[data-intro]) on first visits so the SSR-visible hero never
            flashes before the Preloader mounts. Key mirrors PRELOAD_KEY. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              // navigator.webdriver: crawlers/AI agents skip the veil entirely
              // The visitor turned animations off on an earlier visit (lib/still.ts)
              'try{if(localStorage.getItem("animations-off"))document.documentElement.dataset.still=""}catch(e){}' +
              'try{if(!("still"in document.documentElement.dataset)&&!navigator.webdriver&&!sessionStorage.getItem("dw-preloaded")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.intro="1"}catch(e){}' +
              // No quality tier after 8 s means that the page's code never started
              'setTimeout(function(){var d=document.documentElement.dataset;d.quality||(d.plain="1")},8000);' +
              // Sri Lankan festival look of the day
              seasonScript(seasons),
          }}
        />
        {/* No-JS baseline: reveal every entrance-animated element */}
        <noscript>
          <style>{`[data-fade]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <Providers>
          <AuroraBackground />
          <ScrollProgress />
          <CustomCursor />
          <Preloader />
          <SmoothScroll />
          <a
            href="#main"
            className="bg-slab text-slab-fg fixed left-4 top-4 z-[100] -translate-y-24 rounded-full px-5 py-3 text-sm font-semibold transition-transform focus:translate-y-0"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
