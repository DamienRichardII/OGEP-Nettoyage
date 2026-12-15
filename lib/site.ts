/**
 * Configuration centrale du site OGEP NETTOYAGE.
 * Toute information marquée TODO est à fournir/valider par le client : rien n'est inventé.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
export const GOOGLE_REVIEW_URL = process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL?.trim() || "";
export const FORMS_MODE = (process.env.NEXT_PUBLIC_FORMS_MODE ?? "preview") as "preview" | "live";

export const site = {
  name: "OGEP NETTOYAGE",
  legalOwner: "Olivier ABENA",
  tagline: "Parce que la qualité est nécessaire",
  founded: 2023,
  status: "Entreprise individuelle (auto-entrepreneur)",
  phone: "06 19 36 80 22",
  phoneHref: "tel:+33619368022",
  email: "ogep.nettoyage@outlook.fr",
  postalCode: "45650",
  city: "Saint-Jean-le-Blanc",
  region: "Loiret",
  availability: "Interventions rapides — Week-end selon disponibilités",
  credit: { label: "DamCompany", href: "https://damcompany.tech/" },
  // TODO client : liens réseaux sociaux (aucun fourni)
  social: [] as { label: string; href: string }[],
} as const;

export const zones = [
  { name: "Saint-Jean-le-Blanc", note: "Commune du siège", lat: 47.88, lon: 1.92 },
  { name: "Orléans", note: "Et son agglomération", lat: 47.9, lon: 1.909 },
  { name: "Montargis", note: "Est du Loiret", lat: 48.0, lon: 2.733 },
  { name: "Gien", note: "Sud-est du Loiret", lat: 47.69, lon: 2.63 },
] as const;

export const nav = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/a-propos" },
  { label: "Prestations", href: "/prestations", children: true },
  { label: "Professionnels", href: "/professionnels" },
  { label: "Réalisations", href: "/realisations" },
  { label: "Avis clients", href: "/avis" },
  { label: "Contact", href: "/contact" },
] as const;

export const reassurance = [
  { icon: "calendar", title: "Depuis 2023", text: "Une entreprise locale et fiable" },
  { icon: "zap", title: "Devis rapides", text: "Transmis dans les meilleurs délais" },
  { icon: "clock", title: "Semaine et week-end", text: "Selon disponibilités" },
  { icon: "shield", title: "Discrétion & professionnalisme", text: "À chaque intervention" },
  { icon: "pin", title: "Dans tout le Loiret", text: "Orléans, Montargis, Gien et alentours" },
] as const;
