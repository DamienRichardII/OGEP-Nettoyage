import type { Metadata } from "next";
import { SITE_URL, site } from "./site";

export function pageMeta({ title, description, path, noindex }: { title: string; description: string; path: string; noindex?: boolean }): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    alternates: { canonical: path || "/" },
    robots: noindex ? { index: false, follow: false } : undefined,
    openGraph: { title: `${title} | ${site.name}`, description, url, siteName: site.name, locale: "fr_FR", type: "website", images: [{ url: "/og-images/og-default.jpg", width: 1200, height: 630, alt: site.name }] },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description, images: ["/og-images/og-default.jpg"] },
  };
}

export const localBusinessLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: site.name,
  description: "Nettoyage, débarras et remise en état de logements dans le Loiret.",
  url: SITE_URL,
  image: `${SITE_URL}/brand/logo.png`,
  logo: `${SITE_URL}/brand/logo.png`,
  telephone: "+33619368022",
  email: site.email,
  slogan: site.tagline,
  foundingDate: String(site.founded),
  founder: { "@type": "Person", name: site.legalOwner },
  address: { "@type": "PostalAddress", postalCode: site.postalCode, addressLocality: site.city, addressRegion: "Centre-Val de Loire", addressCountry: "FR" },
  areaServed: [
    { "@type": "City", name: "Saint-Jean-le-Blanc" }, { "@type": "City", name: "Orléans" }, { "@type": "City", name: "Montargis" }, { "@type": "City", name: "Gien" },
    { "@type": "AdministrativeArea", name: "Loiret" },
  ],
};
