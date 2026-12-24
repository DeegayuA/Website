import type { Metadata, Viewport } from "next";
import { Kanit, Noto_Sans_Sinhala } from "next/font/google";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Preloader } from "@/components/Preloader";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CustomCursor } from "@/components/CustomCursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { AuroraBackground } from "@/components/AuroraBackground";
import { site } from "@/data/site";
import { getHolidays } from "@/lib/holidays";
import { seasonScript, seasonWindows } from "@/lib/season";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/seo";
import "./globals.css";

const kanit = Kanit({
  variable: "--font-kanit",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  display: "swap",
});

const notoSinhala = Noto_Sans_Sinhala({
  variable: "--font-sinhala",
  weight: ["700", "900"],
  subsets: ["sinhala"],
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
  const seasons = seasonWindows(await getHolidays());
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
