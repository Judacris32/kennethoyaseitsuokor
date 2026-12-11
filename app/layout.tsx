import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/manrope";
import "@fontsource/instrument-serif/400";
import "@fontsource/instrument-serif/400-italic";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CtaBanner } from "@/components/layout/CtaBanner";
import { site, socials } from "@/content/site";

const base = site.url.startsWith("https://[") ? "https://ojujucalaba.vercel.app" : site.url;

export const metadata: Metadata = {
  metadataBase: new URL(base),
  title: {
    default: "Ojujucalaba | Afro-fusion singer & songwriter",
    template: "%s | Ojujucalaba",
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: "Ojujucalaba",
    title: "Ojujucalaba | Afro-fusion singer & songwriter",
    description: site.description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Ojujucalaba" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.jpg"] },
};

export const viewport: Viewport = {
  themeColor: "#0B2A4A",
};

const personLd = {
  "@context": "https://schema.org",
  "@type": "MusicGroup",
  name: "Ojujucalaba",
  alternateName: "Ojuju Calaba",
  genre: ["Afro-fusion", "Afrobeats", "Hip-hop", "Amapiano"],
  url: base,
  email: site.email,
  sameAs: socials.map((s) => s.href),
  award: "Best New Afro-Fusion Artist, Galaxy Music Awards 2025",
  member: {
    "@type": "Person",
    name: site.realName,
    jobTitle: "Singer, songwriter and recording artist",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <noscript>
          <style>{`[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important}.page-curtain{display:none!important}.split-word,.reveal-layer{transform:none!important;clip-path:none!important}`}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-marigold focus:px-4 focus:py-2 focus:text-ink">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <CtaBanner />
        <Footer />
      </body>
    </html>
  );
}
