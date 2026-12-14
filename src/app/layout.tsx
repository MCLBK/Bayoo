import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Geist_Mono, Instrument_Serif, Inter_Tight } from "next/font/google";
import { site } from "@/content/artist";
import { BackToTop, ScrollProgress } from "@/components/layout/Chrome";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import type { MenuFeature } from "@/components/layout/Menu";
import { coverAt } from "@/content/cdn";
import { latestAlbum, latestRelease } from "@/lib/content";
import { formatDate } from "@/lib/format";
import "./globals.css";

const display = Big_Shoulders({ subsets: ["latin"], weight: ["700", "800", "900"], variable: "--font-big-shoulders", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument-serif", display: "swap" });
const sans = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}`, template: `%s — ${site.shortName}` },
  description: site.description,
  applicationName: site.name,
  keywords: ["Didi B", "Bassa Zéréhoué Diyilem", "Shogun in Lagos", "Kiff No Beat", "rap ivoirien", "Rap Ivoire", "Mojotrône", "History", "Abidjan"],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: site.name,
    title: site.name,
    description: site.description,
    images: [{ url: "/og/default.jpg", width: 1200, height: 630, alt: "Didi B — The Experience" }],
  },
  twitter: { card: "summary_large_image", title: site.name, description: site.description, images: ["/og/default.jpg"] },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const features: MenuFeature[] = [
    {
      kicker: "Dernière sortie",
      title: latestRelease.title,
      meta: `${latestRelease.credit ?? "Didi B"} · ${formatDate(latestRelease.date)}`,
      cover: latestRelease.cover && coverAt(latestRelease.cover, 250),
      href: `/musique/${latestRelease.slug}/`,
    },
    {
      kicker: "Dernier album",
      title: latestAlbum.title,
      meta: `${latestAlbum.tracks?.length ?? ""} titres · ${formatDate(latestAlbum.date)}`,
      cover: latestAlbum.cover && coverAt(latestAlbum.cover, 250),
      href: latestAlbum.flagship ? "/shogun-in-lagos/" : `/musique/${latestAlbum.slug}/`,
    },
  ];

  return (
    <html lang="fr" className={`${display.variable} ${serif.variable} ${sans.variable} ${mono.variable}`}>
      <head>
        {/* L'introduction ne s'affiche qu'une fois par session ; sans JavaScript, elle est masquée. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("didib-intro"))document.documentElement.classList.add("intro-seen")}catch(e){}`,
          }}
        />
        <noscript>
          <style>{`.intro-overlay{display:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded focus:bg-bone focus:px-4 focus:py-2 focus:text-ink"
        >
          Aller au contenu
        </a>
        <ScrollProgress />
        <Header features={features} />
        <main id="contenu" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
