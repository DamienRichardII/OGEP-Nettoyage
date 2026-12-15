export type ServiceSlug =
  | "nettoyage-logements"
  | "debarras"
  | "nettoyage-diogene"
  | "remise-en-etat"
  | "nettoyage-apres-sinistre"
  | "entretien-mensuel";

export type Service = {
  slug: ServiceSlug;
  icon: "home" | "truck" | "heart" | "sparkles" | "droplets" | "calendar";
  title: string;
  short: string;
  cardText: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  intro: string[];
  situations: string[];
  approachTitle: string;
  approach: string[];
  steps: { title: string; text: string }[];
  benefits: string[];
  faq: { q: string; a: string }[];
  related: ServiceSlug[];
  /** identifiant de paire de photos (voir lib/gallery.ts) utilisé en visuel, ou null => illustration */
  photoPair: number | null;
  /** valeur du formulaire de devis */
  quoteValue: string;
};

export const services: Service[] = [
  {
    slug: "nettoyage-logements",
    icon: "home",
    title: "Nettoyage de logements",
    short: "Appartements, maisons, nettoyage complet",
    cardText: "Appartements, maisons, nettoyage complet et approfondi.",
    h1: "Nettoyage de logements à Orléans et dans le Loiret",
    metaTitle: "Nettoyage de logements à Orléans et dans le Loiret",
    metaDescription:
      "Nettoyage complet et approfondi d'appartements et de maisons à Orléans, Saint-Jean-le-Blanc et dans le Loiret. Devis rapide, intervention soignée et discrète.",
    keywords: ["entreprise de nettoyage Orléans", "nettoyage logement Orléans", "nettoyage Saint-Jean-le-Blanc"],
    intro: [
      "Un logement qui n'a pas été entretenu depuis longtemps, un appartement à remettre au propre avant un emménagement, une maison à nettoyer de fond en comble : OGEP NETTOYAGE prend en charge le nettoyage complet de votre logement, pièce après pièce.",
      "Nous intervenons chez les particuliers comme pour le compte de professionnels, à Orléans, Saint-Jean-le-Blanc, Montargis, Gien et dans l'ensemble du Loiret, en semaine et le week-end selon nos disponibilités.",
    ],
    situations: [
      "Nettoyage complet d'un appartement ou d'une maison",
      "Nettoyage approfondi d'une cuisine, de sanitaires, de sols très encrassés",
      "Remise au propre avant un emménagement ou à la fin d'une location",
      "Logement resté inoccupé ou peu entretenu pendant une longue période",
      "Nettoyage ponctuel avant ou après une intervention de débarras",
    ],
    approachTitle: "Un nettoyage méthodique, adapté à l'état réel du logement",
    approach: [
      "Chaque logement est différent. Nous évaluons d'abord l'état des lieux, les surfaces concernées et vos attentes, par téléphone, à partir de photographies ou lors d'une visite si la situation le demande.",
      "Le devis détaillé vous est ensuite transmis rapidement. Il précise ce qui est inclus afin que vous sachiez exactement ce qui sera réalisé.",
    ],
    steps: [
      { title: "Échange et évaluation", text: "Vous nous décrivez votre besoin, avec des photographies si vous le souhaitez." },
      { title: "Devis détaillé", text: "Une proposition claire, sans engagement, transmise rapidement." },
      { title: "Nettoyage", text: "Cuisine, sanitaires, sols, vitres, surfaces : le logement est traité en profondeur." },
      { title: "Contrôle", text: "Vérification finale du résultat avec vous, ou avec le référent concerné." },
    ],
    benefits: [
      "Travail soigné et méthodique",
      "Interventions en semaine et le week-end selon disponibilités",
      "Devis rapide et détaillé",
      "Discrétion et respect de votre logement",
      "Intervenant local, basé à Saint-Jean-le-Blanc",
    ],
    faq: [
      { q: "Intervenez-vous pour un nettoyage de fin de location ?", a: "Oui, nous pouvons remettre un logement au propre avant sa restitution ou son emménagement. Décrivez-nous le logement dans la demande de devis, nous vous répondons avec une proposition adaptée." },
      { q: "Faut-il être présent pendant le nettoyage ?", a: "Ce n'est pas systématique. Nous convenons ensemble des modalités d'accès lors de la prise de contact." },
      { q: "Pouvez-vous nettoyer un logement très sale ?", a: "Oui. Pour les logements fortement encrassés ou encombrés, une visite ou des photographies nous permettent de chiffrer précisément l'intervention." },
    ],
    related: ["remise-en-etat", "debarras", "entretien-mensuel"],
    photoPair: 7,
    quoteValue: "Nettoyage complet",
  },
  {
    slug: "debarras",
    icon: "truck",
    title: "Débarras",
    short: "Tri, évacuation des encombrants, déchetterie",
    cardText: "Tri, évacuation des encombrants et mise en déchetterie.",
    h1: "Débarras de maison et d'appartement dans le Loiret",
    metaTitle: "Débarras de maison et d'appartement à Orléans et dans le Loiret",
    metaDescription:
      "Débarras de logements à Orléans, Montargis, Gien et dans le Loiret : tri, évacuation des encombrants et mise en déchetterie selon les besoins du chantier. Devis rapide.",
    keywords: ["débarras maison Orléans", "débarras logement Gien"],
    intro: [
      "Libérer un logement demande du temps, de l'organisation et de la manutention. OGEP NETTOYAGE se charge du débarras : tri des affaires, évacuation des encombrants et mise en déchetterie, selon les besoins du chantier.",
      "Que le logement soit simplement encombré ou qu'il faille le vider entièrement, nous adaptons l'intervention à votre situation, à Orléans, Montargis, Gien et dans tout le Loiret.",
    ],
    situations: [
      "Logement à vider avant une vente, une remise des clés ou une relocation",
      "Maison ou appartement très encombré",
      "Évacuation d'encombrants, de meubles, d'objets accumulés",
      "Cave, garage, grenier ou dépendances à libérer",
      "Débarras préalable à un nettoyage ou à une remise en état",
    ],
    approachTitle: "Trier, évacuer, libérer — sans précipitation",
    approach: [
      "Le tri se fait selon les consignes que vous nous donnez : ce qui doit être conservé, ce qui peut être évacué. Lorsque le logement concerne une personne accompagnée, nous coordonnons notre intervention avec les proches ou le référent concerné.",
      "Les encombrants sont évacués et déposés en déchetterie selon les besoins du chantier. Une fois le logement libéré, nous pouvons enchaîner avec le nettoyage ou la remise en état.",
    ],
    steps: [
      { title: "Prise de contact", text: "Description du volume, de l'accès et du délai souhaité." },
      { title: "Devis", text: "Après échange, photographies ou visite : un devis détaillé." },
      { title: "Tri et évacuation", text: "Tri selon vos consignes, chargement et évacuation." },
      { title: "Déchetterie et finitions", text: "Mise en déchetterie, puis balayage ou nettoyage selon la demande." },
    ],
    benefits: [
      "Prise en charge complète : tri, évacuation, déchetterie",
      "Capacité à intervenir dans les logements très encombrés",
      "Enchaînement possible avec nettoyage et remise en état",
      "Coordination avec les proches ou le mandataire",
      "Devis rapide",
    ],
    faq: [
      { q: "Qui s'occupe de la déchetterie ?", a: "L'évacuation et la mise en déchetterie des encombrants font partie de la prestation, selon les besoins du chantier précisés dans le devis." },
      { q: "Peut-on conserver certains objets ?", a: "Bien sûr. Le tri se fait selon vos consignes : nous vous demandons ce qui doit être mis de côté avant de commencer." },
      { q: "Intervenez-vous si l'accès est difficile ?", a: "Dites-nous simplement l'étage, la présence d'un ascenseur et l'accès au logement : nous en tenons compte dans le devis." },
    ],
    related: ["nettoyage-logements", "nettoyage-diogene", "remise-en-etat"],
    photoPair: 2,
    quoteValue: "Débarras",
  },
  {
    slug: "nettoyage-diogene",
    icon: "heart",
    title: "Nettoyage Diogène",
    short: "Logements très encombrés, intervention adaptée",
    cardText: "Intervention adaptée, respectueuse et discrète.",
    h1: "Nettoyage de logement de type Diogène dans le Loiret",
    metaTitle: "Nettoyage Diogène à Orléans et dans le Loiret — intervention discrète",
    metaDescription:
      "Nettoyage de logements très encombrés et de situations de type Diogène à Orléans et dans le Loiret. Intervention respectueuse, discrète et coordonnée avec les proches ou le mandataire.",
    keywords: ["nettoyage Diogène Orléans", "nettoyage Diogène Loiret", "nettoyage logement insalubre Loiret"],
    intro: [
      "Derrière un logement très encombré, il y a une personne. Nous le savons, et c'est pourquoi chaque intervention de type Diogène est menée avec humanité, sans jugement et avec la plus grande discrétion.",
      "OGEP NETTOYAGE intervient dans des logements très encombrés ou fortement dégradés par l'accumulation, à la demande des personnes concernées, de leurs proches, de mandataires judiciaires ou de services sociaux, partout dans le Loiret.",
    ],
    situations: [
      "Logement très encombré par l'accumulation d'objets ou de déchets",
      "Pièces devenues difficilement accessibles",
      "Logement dont l'état nécessite un tri, une évacuation puis un nettoyage en profondeur",
      "Intervention demandée par un mandataire, une association ou un service social",
      "Remise en état d'un logement avant relogement ou libération",
    ],
    approachTitle: "Respect de la personne, discrétion et coordination",
    approach: [
      "Nous prenons le temps d'échanger, de comprendre le contexte et de définir une intervention adaptée : rythme, consignes de tri, objets à préserver. Notre rôle est de remettre le logement en état, avec respect pour la personne et pour ses effets.",
      "Lorsque cela est nécessaire, nous coordonnons notre intervention avec les proches ou les professionnels concernés. Cette prestation est une intervention de nettoyage et de remise en état du logement : elle ne constitue en aucun cas une prise en charge médicale ou sociale.",
    ],
    steps: [
      { title: "Contact et écoute", text: "Un premier échange, en toute confidentialité, pour comprendre la situation." },
      { title: "Visite si nécessaire", text: "Une visite du logement pour évaluer l'ampleur de l'intervention." },
      { title: "Devis détaillé", text: "Un devis clair, transmis rapidement, incluant tri, évacuation et nettoyage." },
      { title: "Intervention", text: "Tri, évacuation, mise en déchetterie puis nettoyage en profondeur." },
      { title: "Suivi", text: "Contrôle du résultat et, si besoin, mise en place d'un entretien régulier." },
    ],
    benefits: [
      "Ton humain et non stigmatisant",
      "Discrétion à chaque étape",
      "Capacité à traiter les situations complexes",
      "Coordination avec les proches ou les professionnels concernés",
      "Possibilité d'un entretien mensuel pour éviter la rechute de l'état du logement",
    ],
    faq: [
      { q: "Intervenez-vous sans jugement ?", a: "Oui. Nous intervenons avec respect pour la personne et pour son logement, dans la plus grande discrétion." },
      { q: "S'agit-il d'une prise en charge médicale ?", a: "Non. Il s'agit d'une prestation de nettoyage, de tri, d'évacuation et de remise en état du logement. Elle ne remplace pas un accompagnement médical ou social." },
      { q: "Pouvez-vous travailler avec un mandataire ou un proche ?", a: "Oui. Nous coordonnons volontiers notre intervention avec le mandataire judiciaire, la famille ou le service social concerné." },
      { q: "Peut-on prévoir un entretien après l'intervention ?", a: "Oui, des interventions régulières peuvent être programmées afin de maintenir le logement dans un état satisfaisant." },
    ],
    related: ["debarras", "remise-en-etat", "entretien-mensuel"],
    photoPair: 3,
    quoteValue: "Nettoyage Diogène",
  },
  {
    slug: "remise-en-etat",
    icon: "sparkles",
    title: "Remise en état",
    short: "Nettoyage approfondi avant relogement ou libération",
    cardText: "Nettoyage approfondi avant relogement ou libération du logement.",
    h1: "Remise en état de logement dans le Loiret",
    metaTitle: "Remise en état de logement à Orléans et dans le Loiret",
    metaDescription:
      "Remise en état et nettoyage approfondi de logements avant relogement ou libération, à Orléans, Montargis, Gien et dans le Loiret. Devis rapide et suivi de l'intervention.",
    keywords: ["remise en état logement Loiret", "nettoyage pour mandataire judiciaire"],
    intro: [
      "Avant qu'un logement soit reloué, rendu ou occupé de nouveau, il doit être remis dans un état propre et sain. OGEP NETTOYAGE réalise cette remise en état : débarras si nécessaire, puis nettoyage approfondi de l'ensemble du logement.",
      "Cette prestation s'adresse aussi bien aux particuliers qu'aux mandataires, associations et structures qui doivent préparer un logement dans un délai contraint.",
    ],
    situations: [
      "Logement à remettre en état avant un relogement",
      "Logement à libérer et à rendre propre",
      "Sols, sanitaires et cuisine fortement encrassés",
      "Logement resté inoccupé ou laissé en mauvais état",
      "Préparation d'un logement avant des travaux de rénovation",
    ],
    approachTitle: "Du logement dégradé au logement prêt à être occupé",
    approach: [
      "Nous combinons, selon les besoins, le débarras, le nettoyage approfondi et les finitions : sols, sanitaires, cuisine, vitres, surfaces. L'objectif est un logement propre, dégagé et exploitable.",
      "Pour les professionnels, nous pouvons réaliser une visite préalable, transmettre un devis détaillé et assurer un suivi de l'intervention avec le référent du dossier. Des photographies avant/après peuvent être transmises lorsque cela est nécessaire et autorisé.",
    ],
    steps: [
      { title: "Visite ou photographies", text: "Évaluation de l'état du logement et des surfaces." },
      { title: "Devis détaillé", text: "Proposition transmise rapidement avec le périmètre précis." },
      { title: "Débarras et nettoyage", text: "Évacuation si nécessaire, puis nettoyage approfondi." },
      { title: "Contrôle qualité", text: "Vérification du résultat et suivi si nécessaire." },
    ],
    benefits: [
      "Interventions adaptées aux délais de relogement ou de libération",
      "Prestation complète : débarras puis nettoyage",
      "Suivi du dossier avec le référent",
      "Photographies avant/après sur demande, lorsque autorisé",
      "Intervention en semaine et le week-end selon disponibilités",
    ],
    faq: [
      { q: "Combien de temps dure une remise en état ?", a: "Cela dépend de la surface et de l'état du logement. Nous vous indiquons une estimation de durée dans le devis." },
      { q: "Pouvez-vous intervenir rapidement ?", a: "Nous nous efforçons de transmettre rapidement un devis et de proposer des interventions adaptées à votre calendrier, selon nos disponibilités." },
      { q: "Transmettez-vous des photographies de l'intervention ?", a: "Oui, lorsque cela est nécessaire et autorisé, des photographies avant/après peuvent être transmises au référent du dossier." },
    ],
    related: ["nettoyage-logements", "debarras", "nettoyage-diogene"],
    photoPair: 8,
    quoteValue: "Remise en état",
  },
  {
    slug: "nettoyage-apres-sinistre",
    icon: "droplets",
    title: "Nettoyage après sinistre",
    short: "Dégât des eaux, incendie : nettoyage et remise en état",
    cardText: "Nettoyage et remise en état après dégât des eaux, incendie, etc.",
    h1: "Nettoyage après sinistre à Orléans et dans le Loiret",
    metaTitle: "Nettoyage après sinistre à Orléans et dans le Loiret",
    metaDescription:
      "Nettoyage et remise en état de logement après un sinistre (dégât des eaux, incendie…) à Orléans et dans le Loiret. Évaluation de la situation et devis détaillé.",
    keywords: ["nettoyage après sinistre Orléans"],
    intro: [
      "Après un dégât des eaux, un incendie ou tout autre sinistre, le logement doit être nettoyé et remis en état pour redevenir habitable. OGEP NETTOYAGE intervient pour la partie nettoyage, tri et évacuation.",
      "Chaque sinistre est particulier : nous commençons par évaluer la situation avec vous, puis nous vous transmettons un devis détaillé correspondant à ce que nous pouvons réaliser.",
    ],
    situations: [
      "Nettoyage d'un logement après un dégât des eaux",
      "Nettoyage après un incendie ou un dégagement de suie",
      "Tri et évacuation des éléments endommagés",
      "Remise au propre avant la reprise des travaux ou le retour dans les lieux",
    ],
    approachTitle: "Une évaluation honnête de ce que nous pouvons faire",
    approach: [
      "Nous intervenons sur le nettoyage, le tri et l'évacuation. Certaines opérations — expertise, assèchement, réparations, travaux de remise en état du bâti — relèvent d'autres corps de métier : nous vous le disons clairement dès l'évaluation.",
      "L'intervention peut s'articuler avec votre assureur, votre expert ou vos artisans. Nous vous remettons un devis détaillé que vous pouvez leur transmettre.",
    ],
    steps: [
      { title: "Contact", text: "Description du sinistre et de l'état du logement." },
      { title: "Évaluation", text: "Visite ou photographies pour définir le périmètre de notre intervention." },
      { title: "Devis détaillé", text: "Un devis clair, exploitable avec votre assureur ou votre expert." },
      { title: "Nettoyage et évacuation", text: "Tri, évacuation puis nettoyage en profondeur." },
    ],
    benefits: [
      "Évaluation transparente du périmètre d'intervention",
      "Devis détaillé exploitable avec votre assureur",
      "Tri et évacuation des éléments endommagés",
      "Intervention locale dans le Loiret",
    ],
    faq: [
      { q: "Prenez-vous en charge l'assèchement ou les réparations ?", a: "Notre intervention porte sur le nettoyage, le tri et l'évacuation. Les opérations d'assèchement, d'expertise ou de réparation relèvent d'autres professionnels, que nous vous invitons à solliciter selon votre situation." },
      { q: "Pouvez-vous fournir un devis pour mon assurance ?", a: "Nous établissons un devis détaillé que vous pouvez transmettre à votre assureur. La prise en charge reste soumise à votre contrat." },
    ],
    related: ["nettoyage-logements", "debarras", "remise-en-etat"],
    photoPair: null,
    quoteValue: "Nettoyage après sinistre",
  },
  {
    slug: "entretien-mensuel",
    icon: "calendar",
    title: "Entretien mensuel",
    short: "Contrats d'entretien réguliers sur mesure",
    cardText: "Contrats d'entretien réguliers, sur mesure.",
    h1: "Contrats d'entretien mensuel de logements dans le Loiret",
    metaTitle: "Entretien mensuel de logements — contrats sur mesure dans le Loiret",
    metaDescription:
      "Contrats d'entretien mensuel de logements à Orléans et dans le Loiret : interventions régulières, notamment à la demande des mandataires judiciaires, pour maintenir un logement en bon état.",
    keywords: ["entretien logement mandataire judiciaire", "nettoyage régulier Orléans"],
    intro: [
      "Après une remise en état, l'enjeu est de maintenir le logement dans la durée. OGEP NETTOYAGE propose des interventions régulières, programmées selon un rythme défini avec vous.",
      "Ces contrats d'entretien mensuels sont particulièrement adaptés aux logements suivis par des mandataires judiciaires, des associations ou des services sociaux, qui souhaitent éviter une dégradation progressive de l'état du logement.",
    ],
    situations: [
      "Maintien en état d'un logement après une remise en état",
      "Logement suivi par un mandataire judiciaire ou un service social",
      "Personne ayant besoin d'un appui régulier pour l'entretien de son logement",
      "Entretien régulier d'un bien occupé ou vacant",
    ],
    approachTitle: "Une régularité pour éviter la dégradation progressive",
    approach: [
      "Le rythme, la durée et le contenu des interventions sont définis ensemble : cuisine, sanitaires, sols, surfaces. Le contrat est établi sur mesure, sur devis.",
      "Pour les professionnels, un suivi est assuré avec le référent du dossier. Un contrôle régulier permet d'ajuster l'intervention si la situation évolue.",
    ],
    steps: [
      { title: "Définition du besoin", text: "Fréquence, durée, pièces concernées." },
      { title: "Devis sur mesure", text: "Une proposition adaptée, sans prestation superflue." },
      { title: "Interventions programmées", text: "Passages réguliers aux jours convenus." },
      { title: "Suivi", text: "Point régulier avec vous ou le référent, ajustement si nécessaire." },
    ],
    benefits: [
      "Programmation sur mesure",
      "Prévient la dégradation progressive du logement",
      "Interlocuteur unique et suivi du dossier",
      "Adapté aux demandes des mandataires judiciaires",
    ],
    faq: [
      { q: "Quelle fréquence peut-on prévoir ?", a: "Elle est définie ensemble selon l'état du logement et le besoin : une intervention mensuelle ou un rythme différent, sur devis." },
      { q: "Le contrat est-il sans engagement ?", a: "Les conditions du contrat (durée, reconduction) sont précisées dans le devis. Parlons-en lors de votre demande." },
    ],
    related: ["remise-en-etat", "nettoyage-diogene", "nettoyage-logements"],
    photoPair: 11,
    quoteValue: "Entretien mensuel",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
