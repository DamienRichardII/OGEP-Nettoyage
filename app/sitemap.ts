import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { services } from "@/lib/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const paths = ["", "/a-propos", "/prestations", ...services.map((s) => `/prestations/${s.slug}`), "/professionnels", "/realisations", "/zones-intervention", "/avis", "/devis", "/contact", "/mentions-legales", "/politique-confidentialite"];
  return paths.map((p) => ({ url: `${SITE_URL}${p}`, lastModified: now, changeFrequency: p === "" ? "weekly" : "monthly", priority: p === "" ? 1 : p === "/devis" ? 0.9 : p.startsWith("/prestations") ? 0.8 : 0.6 }));
}
