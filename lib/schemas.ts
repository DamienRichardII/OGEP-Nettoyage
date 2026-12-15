import { z } from "zod";

const phone = z
  .string({ error: "Renseignez votre numéro de téléphone" })
  .trim()
  .min(1, "Renseignez votre numéro de téléphone")
  .regex(/^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/, "Numéro de téléphone français invalide");
const email = z.string({ error: "Renseignez votre adresse email" }).trim().min(1, "Renseignez votre adresse email").pipe(z.email("Adresse email invalide"));

export const clientTypes = [
  "Particulier",
  "Mandataire judiciaire",
  "Association",
  "Service social",
  "Structure médico-sociale",
  "Autre professionnel",
] as const;

export const quoteServices = [
  "Nettoyage complet",
  "Débarras",
  "Nettoyage Diogène",
  "Remise en état",
  "Nettoyage après sinistre",
  "Entretien mensuel",
  "Autre demande",
] as const;

export const quoteStep1 = z.object({ clientType: z.enum(clientTypes, { error: "Choisissez votre profil" }) });
export const quoteStep2 = z.object({
  services: z.array(z.enum(quoteServices)).min(1, "Sélectionnez au moins une prestation"),
});
export const quoteStep3 = z.object({
  housingType: z.enum(["Appartement", "Maison", "Studio", "Local / autre"], { error: "Choisissez un type de logement" }),
  surface: z.string().trim().max(10).optional(),
  city: z.string({ error: "Indiquez la ville" }).trim().min(2, "Indiquez la ville"),
  postalCode: z.string({ error: "Code postal à 5 chiffres" }).trim().regex(/^\d{5}$/, "Code postal à 5 chiffres"),
  description: z.string({ error: "Décrivez brièvement votre besoin" }).trim().min(10, "Décrivez brièvement votre besoin (10 caractères minimum)").max(2000),
  urgency: z.enum(["Dès que possible", "Dans la semaine", "Dans le mois", "Pas d'urgence"], { error: "Indiquez le niveau d'urgence" }),
  desiredDate: z.string().optional(),
  dayPreference: z.enum(["Semaine", "Week-end", "Indifférent"]),
});
export const quoteStep5 = z.object({
  lastName: z.string({ error: "Champ requis" }).trim().min(2, "Renseignez votre nom"),
  firstName: z.string({ error: "Champ requis" }).trim().min(2, "Renseignez votre prénom"),
  phone,
  email,
  organisation: z.string().trim().max(120).optional(),
  message: z.string().trim().max(1500).optional(),
  consent: z.literal(true, { error: "Votre accord est nécessaire pour traiter la demande" }),
  website: z.string().max(0).optional(), // honeypot
});

export const quoteSchema = quoteStep1.extend(quoteStep2.shape).extend(quoteStep3.shape).extend(quoteStep5.shape);
export type QuoteValues = z.input<typeof quoteSchema>;

export const proSchema = z.object({
  organisation: z.string({ error: "Champ requis" }).trim().min(2, "Nom de la structure requis"),
  referent: z.string({ error: "Champ requis" }).trim().min(2, "Nom du référent requis"),
  role: z.string({ error: "Champ requis" }).trim().min(2, "Fonction requise"),
  phone,
  email,
  sector: z.string({ error: "Champ requis" }).trim().min(2, "Secteur géographique requis"),
  need: z.string({ error: "Champ requis" }).trim().min(2, "Précisez la nature du besoin"),
  recurrence: z.enum(["Intervention ponctuelle", "Intervention récurrente", "À définir"], { error: "Choisissez une option" }),
  message: z.string().trim().max(1500).optional(),
  consent: z.literal(true, { error: "Votre accord est nécessaire" }),
  website: z.string().max(0).optional(),
});
export type ProValues = z.input<typeof proSchema>;

export const contactSchema = z.object({
  name: z.string({ error: "Renseignez votre nom" }).trim().min(2, "Renseignez votre nom"),
  phone: phone.optional().or(z.literal("")),
  email,
  subject: z.string({ error: "Précisez l'objet" }).trim().min(3, "Précisez l'objet de votre message"),
  message: z.string({ error: "Votre message est trop court" }).trim().min(10, "Votre message est trop court").max(2000),
  consent: z.literal(true, { error: "Votre accord est nécessaire" }),
  website: z.string().max(0).optional(),
});
export type ContactValues = z.input<typeof contactSchema>;

export const reviewSchema = z.object({
  name: z.string({ error: "Prénom ou pseudonyme requis" }).trim().min(2, "Prénom ou pseudonyme requis").max(40),
  rating: z.number({ error: "Choisissez une note" }).int().min(1, "Choisissez une note").max(5),
  service: z.string({ error: "Choisissez la prestation concernée" }).min(1, "Choisissez la prestation concernée"),
  comment: z.string({ error: "Votre commentaire est trop court" }).trim().min(10, "Votre commentaire est trop court").max(1200),
  publishConsent: z.literal(true, { error: "Votre autorisation de publication est nécessaire" }),
  website: z.string().max(0).optional(),
});
export type ReviewValues = z.input<typeof reviewSchema>;
