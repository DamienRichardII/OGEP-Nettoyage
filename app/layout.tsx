import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBar } from "@/components/layout/MobileBar";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { JsonLd } from "@/components/ui/JsonLd";
import { localBusinessLd } from "@/lib/seo";
import { SITE_URL, site } from "@/lib/site";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap", weight: ["500", "600", "700", "800"] });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "OGEP NETTOYAGE — Nettoyage, débarras et remise en état à Orléans et dans le Loiret", template: "%s | OGEP NETTOYAGE" },
  description: "OGEP NETTOYAGE, entreprise de nettoyage à Saint-Jean-le-Blanc : nettoyage de logements, débarras, remise en état et interventions complexes dans le Loiret. Devis rapide.",
  applicationName: site.name,
  authors: [{ name: site.credit.label, url: site.credit.href }],
  icons: { icon: [{ url: "/brand/favicon-64.png", sizes: "64x64", type: "image/png" }, { url: "/brand/mark-512.png", sizes: "512x512", type: "image/png" }], apple: "/brand/apple-touch-icon.png" },
};
export const viewport: Viewport = { themeColor: "#0b2d55", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${manrope.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-svh">
        <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-3 focus:text-white">Aller au contenu principal</a>
        <Header />
        <main id="contenu">{children}</main>
        <Footer />
        <MobileBar />
        <RevealObserver />
        <JsonLd data={localBusinessLd} />
      </body>
    </html>
  );
}
