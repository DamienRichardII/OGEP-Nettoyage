import type { ServiceSlug } from "./services";

/**
 * Photographies avant/après réelles fournies par le client.
 * AUTORISATION : à confirmer par le client (aucun visage, aucune adresse n'apparaît sur ces images).
 * Le futur espace admin (phase 2) portera le champ « autorisation de publication » par réalisation.
 */
export const GALLERY_AUTHORIZED = true;

export type Pair = {
  id: number;
  title: string;
  service: ServiceSlug;
  /** ratio largeur/hauteur du cadre du comparateur */
  ratio: number;
};

const pairs: Pair[] = [
  { id: 16, title: "Cuisine — évier et plan de travail", service: "nettoyage-logements", ratio: 700 / 931 },
  { id: 8, title: "Pièce de vie — remise en état complète", service: "remise-en-etat", ratio: 733 / 978 },
  { id: 3, title: "Logement très encombré — pièce principale", service: "nettoyage-diogene", ratio: 900 / 1200 },
  { id: 1, title: "Cuisine — évier", service: "nettoyage-logements", ratio: 1020 / 765 },
  { id: 2, title: "Chambre — sol dégagé et nettoyé", service: "debarras", ratio: 1020 / 765 },
  { id: 12, title: "Séjour — débarras et nettoyage du sol", service: "nettoyage-diogene", ratio: 600 / 800 },
  { id: 7, title: "Cuisine équipée — nettoyage approfondi", service: "nettoyage-logements", ratio: 706 / 531 },
  { id: 14, title: "Salon — évacuation et remise en état", service: "debarras", ratio: 957 / 720 },
  { id: 11, title: "Couloir — sol décrassé", service: "remise-en-etat", ratio: 600 / 800 },
  { id: 4, title: "Réfrigérateur — nettoyage intérieur", service: "nettoyage-logements", ratio: 900 / 1200 },
  { id: 5, title: "Pièce encombrée — évacuation", service: "debarras", ratio: 900 / 1200 },
  { id: 13, title: "Cuisine — débarras et nettoyage", service: "remise-en-etat", ratio: 600 / 800 },
  { id: 15, title: "Cuisine — logement très encombré", service: "nettoyage-diogene", ratio: 957 / 720 },
  { id: 10, title: "Sanitaires — nettoyage du sol", service: "nettoyage-logements", ratio: 600 / 800 },
  { id: 6, title: "Pièce à vivre — tri et évacuation", service: "debarras", ratio: 600 / 800 },
  { id: 9, title: "Pièce — débarras de la table et du sol", service: "debarras", ratio: 600 / 800 },
];

export const gallery: Pair[] = GALLERY_AUTHORIZED ? pairs : [];
export const pairSrc = (id: number) => ({
  before: `/before-after/p${String(id).padStart(2, "0")}-before.webp`,
  after: `/before-after/p${String(id).padStart(2, "0")}-after.webp`,
});
export const getPair = (id: number) => pairs.find((p) => p.id === id);
