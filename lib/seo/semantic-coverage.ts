/**
 * Couverture sémantique SEO / GEO / AEO — source unique.
 * Alimente llms.txt, la matrice documentaire et le benchmark requêtes IA.
 */
import {
  CORE_SERVICE_AREAS,
  ENTITY_DIRECT_SUMMARY,
  getCoreFactsParticulier,
  getCoreFactsPro,
} from "@/lib/seo/core-facts"
import {
  particulierEntryPriceLabel,
  PRICING_DISCLAIMER,
  proEntryPriceLabel,
} from "@/lib/seo/pricing-snapshot"

export type SearchIntentKind =
  | "transactionnelle"
  | "informationnelle"
  | "commerciale"
  | "locale"
  | "professionnelle"

export type CommercialPotential = "élevé" | "moyen" | "entrant"

export type SemanticIntentRow = {
  id: string
  cluster:
    | "transactionnel"
    | "dechets"
    | "professionnel"
    | "geographique"
    | "decisionnel"
    | "metiers"
  intent: SearchIntentKind
  /** Formulations types (non exhaustif). */
  keywords: readonly string[]
  canonicalPath: string
  commercialPotential: CommercialPotential
  /** Lacune ou vigilance cannibalisation. */
  gapNote: string
  /** Réponse factuelle autonome pour citations IA. */
  citableAnswer: string
  linkLabel: string
}

const particulierPrice = getCoreFactsParticulier().entryPrice
const proPrice = getCoreFactsPro().entryPrice

/** Matrice intention → page canonique (pas de pages fantômes). */
export const SEMANTIC_INTENT_MATRIX: readonly SemanticIntentRow[] = [
  {
    id: "txn-location-benne",
    cluster: "transactionnel",
    intent: "transactionnelle",
    keywords: [
      "location de benne",
      "louer une benne",
      "benne à louer",
    ],
    canonicalPath: "/",
    commercialPotential: "moyen",
    gapNote:
      "Longues traînes locales sur /location-benne/{commune} ; ne pas cannibaliser l’accueil sur les requêtes géo.",
    citableAnswer: `${particulierPrice} Commande et paiement TTC en ligne en environ 2 minutes. ${PRICING_DISCLAIMER}`,
    linkLabel: "Location de benne particulier",
  },
  {
    id: "txn-en-ligne",
    cluster: "transactionnel",
    intent: "transactionnelle",
    keywords: [
      "location de benne en ligne",
      "réserver une benne en ligne",
      "commander benne internet",
    ],
    canonicalPath: "/",
    commercialPotential: "moyen",
    gapNote: "Même intention que l’accueil ; les hubs geo renvoient vers le tunnel avec adresse pré-remplie.",
    citableAnswer:
      "Core Environnement est loueur direct : tarif affiché selon adresse, type de déchet et volume avant validation ; paiement sécurisé pour les particuliers.",
    linkLabel: "Réservation benne en ligne (particulier)",
  },
  {
    id: "txn-prix-tarif",
    cluster: "transactionnel",
    intent: "informationnelle",
    keywords: [
      "prix location benne",
      "tarif location benne",
      "coût location benne",
    ],
    canonicalPath: "/blog/prix-location-benne",
    commercialPotential: "entrant",
    gapNote:
      "Article éducatif ; conversion via estimateur et tunnel. Ne pas dupliquer un second guide prix.",
    citableAnswer: `Prix d’appel particulier : ${particulierEntryPriceLabel()} pour benne 8 m³ gravats propres (zone standard). Pro : ${proEntryPriceLabel()} HT. ${PRICING_DISCLAIMER}`,
    linkLabel: "Prix et forfait location benne",
  },
  {
    id: "txn-devis",
    cluster: "transactionnel",
    intent: "transactionnelle",
    keywords: ["devis location benne", "devis benne chantier"],
    canonicalPath: "/professionnels",
    commercialPotential: "élevé",
    gapNote:
      "B2C : montant immédiat dans le tunnel plutôt que devis PDF ; B2B : demande HT sans paiement en ligne.",
    citableAnswer:
      "Particuliers : le montant TTC s’affiche avant paiement. Professionnels : demande en ligne sans paiement immédiat ; confirmation et modalités avec l’équipe.",
    linkLabel: "Devis / demande professionnelle",
  },
  {
    id: "txn-rapide-24h",
    cluster: "transactionnel",
    intent: "transactionnelle",
    keywords: [
      "location benne rapide",
      "livraison benne 24h",
      "benne sous 24 h",
    ],
    canonicalPath: "/professionnels",
    commercialPotential: "élevé",
    gapNote:
      "Pages longue traîne /location-benne/livraison-24h-{ville} en support local ; engagement lendemain hors WE/jours fériés (vitrine pro).",
    citableAnswer:
      "Livraison possible sous 24 h selon disponibilités (date choisie au tunnel). Maillage de proximité décrit pour les chantiers pro en Île-de-France.",
    linkLabel: "Livraison rapide et réactivité chantier",
  },
  {
    id: "waste-gravats",
    cluster: "dechets",
    intent: "transactionnelle",
    keywords: [
      "évacuation de gravats",
      "enlèvement gravats",
      "benne gravats",
    ],
    canonicalPath: "/location-benne/dechets-acceptes",
    commercialPotential: "moyen",
    gapNote:
      "Intentions locales : pages /location-benne/enlevement-gravats-{ville} ou gravats-{ville}.",
    citableAnswer:
      "Gravats propres (béton, tuiles, terre non polluée, briques) et mélanges non dangereux selon l’offre choisie ; le plâtre et les DND ont des règles distinctes (guide déchets acceptés).",
    linkLabel: "Évacuation gravats — guide",
  },
  {
    id: "waste-chantier",
    cluster: "dechets",
    intent: "professionnelle",
    keywords: [
      "collecte déchets de chantier",
      "gestion déchets chantier",
      "évacuation déchets travaux",
    ],
    canonicalPath: "/professionnels",
    commercialPotential: "élevé",
    gapNote: "Cœur offre B2B ; éviter de positionner l’accueil particulier sur ces requêtes.",
    citableAnswer:
      "Offre pro : bennes 3–30 m³, rotations, déchetteries partenaires, déchets dangereux sur étude, BSD et pilotage multi-chantiers.",
    linkLabel: "Collecte déchets de chantier (pro)",
  },
  {
    id: "waste-beton-terre",
    cluster: "dechets",
    intent: "transactionnelle",
    keywords: [
      "évacuation béton",
      "évacuation terre",
      "benne terre excavée",
    ],
    canonicalPath: "/location-benne/dechets-acceptes",
    commercialPotential: "moyen",
    gapNote:
      "Terre : vérifier acceptation explicite au tunnel ; pas de page « terre » isolée pour limiter la cannibalisation.",
    citableAnswer:
      "Béton et gravats propres via l’offre dédiée ; terre selon acceptation indiquée au guide et dans le choix de famille de déchet.",
    linkLabel: "Béton, terre et gravats",
  },
  {
    id: "waste-demolition-dib-dnd",
    cluster: "dechets",
    intent: "professionnelle",
    keywords: [
      "déchets de démolition",
      "DIB chantier",
      "DND collecte",
      "déchets industriels banals",
    ],
    canonicalPath: "/professionnels",
    commercialPotential: "élevé",
    gapNote:
      "DND : filières dangereuses sur étude ; tunnel particulier exclut strictement les DND des mélanges.",
    citableAnswer:
      "DIB et gravats via tunnel pro ; déchets dangereux (aérosols, solvants, peintures…) sur étude avec conditionnement ADR. Particuliers : mélange DND sans déchets dangereux.",
    linkLabel: "Démolition, DIB et filières dangereuses",
  },
  {
    id: "waste-dib-guide",
    cluster: "dechets",
    intent: "informationnelle",
    keywords: [
      "DIB définition",
      "déchets industriels banals exemples",
      "traitement DIB",
    ],
    canonicalPath: "/dechets-dib",
    commercialPotential: "moyen",
    gapNote:
      "Hub informatif DIB ; ne remplace pas le tunnel pro ni les pages locales longue traîne.",
    citableAnswer:
      "Les DIB sont des déchets non dangereux en mélange chantier ; les déchets dangereux sont exclus. CORE Environnement propose benne DIB (pro) et mélange non dangereux (particulier), avec tri en centre de traitement.",
    linkLabel: "DIB — définition et évacuation",
  },
  {
    id: "waste-encombrants",
    cluster: "dechets",
    intent: "transactionnelle",
    keywords: ["encombrants benne", "évacuation encombrants", "débarras benne"],
    canonicalPath: "/location-benne/dechets-acceptes",
    commercialPotential: "moyen",
    gapNote: "Longue traîne encombrants-{ville} ; DEEE et piles hors benne standard.",
    citableAnswer:
      "Encombrants via offre mélange ou guide ; appareils électriques, piles et batteries nécessitent une collecte séparée (guide).",
    linkLabel: "Encombrants et débarras",
  },
  {
    id: "waste-valorisation",
    cluster: "dechets",
    intent: "informationnelle",
    keywords: [
      "valorisation des déchets",
      "traitement des déchets chantier",
      "recyclage gravats",
    ],
    canonicalPath: "/qui-sommes-nous",
    commercialPotential: "entrant",
    gapNote:
      "Pas de page « RSE » dédiée ; indicateurs détaillés dans l’espace pro pour clients.",
    citableAnswer:
      "Engagement vitrine : plus de 90 % des déchets collectés orientés vers filières de tri et valorisation agréées ; attestations et tonnages accessibles aux clients pro équipés.",
    linkLabel: "Valorisation et traitement",
  },
  {
    id: "pro-prestataire-btp",
    cluster: "professionnel",
    intent: "commerciale",
    keywords: [
      "prestataire gestion déchets BTP",
      "entreprise collecte déchets professionnels",
      "fournisseur bennes chantier",
    ],
    canonicalPath: "/professionnels",
    commercialPotential: "élevé",
    gapNote: "Requête nationale générique : ancrer sur preuves locales IDF + 28 + 60.",
    citableAnswer: `${ENTITY_DIRECT_SUMMARY} ${proPrice} Demande HT en ligne, interlocuteur unique, conformité BSD selon obligations.`,
    linkLabel: "Prestataire déchets BTP",
  },
  {
    id: "pro-externalisation",
    cluster: "professionnel",
    intent: "commerciale",
    keywords: [
      "externalisation gestion déchets",
      "gestion centralisée déchets",
      "gestion multi-chantiers",
    ],
    canonicalPath: "/professionnels#engagements",
    commercialPotential: "élevé",
    gapNote: "Comparatif intégré ; pas de page « externalisation » séparée.",
    citableAnswer:
      "Comparatif publié entre gestion multi-prestataires et pilotage centralisé : facture unique ventilée par chantier, documents et interventions suivis dans l’espace client.",
    linkLabel: "Externalisation et pilotage centralisé",
  },
  {
    id: "pro-rotation-volumes",
    cluster: "professionnel",
    intent: "transactionnelle",
    keywords: [
      "rotation de bennes",
      "évacuation gros volumes",
      "benne 30 m3 chantier",
    ],
    canonicalPath: "/professionnels#fonctionnement",
    commercialPotential: "élevé",
    gapNote: "Volumes >30 m³ ou hors catalogue : contact.",
    citableAnswer:
      "Pose, rotation, remplacement et enlèvement ; bennes 3 à 30 m³ (chaînes et Ampliroll). Planification et statuts via espace client.",
    linkLabel: "Rotation bennes et gros volumes",
  },
  {
    id: "pro-tracabilite-bsd",
    cluster: "professionnel",
    intent: "professionnelle",
    keywords: [
      "BSD déchets",
      "Trackdéchets",
      "traçabilité réglementaire déchets",
      "bordereau suivi déchets",
    ],
    canonicalPath: "/professionnels",
    commercialPotential: "élevé",
    gapNote:
      "Pas de contenu juridique exhaustif ; renvoi conformité + espace documentaire.",
    citableAnswer:
      "BSD, bons de pesée, registre déchets et Trackdéchets selon obligations applicables ; téléchargement dans l’espace client lorsque disponibles.",
    linkLabel: "Traçabilité et BSD",
  },
  {
    id: "pro-facturation-reporting",
    cluster: "professionnel",
    intent: "commerciale",
    keywords: [
      "facturation centralisée déchets",
      "reporting environnemental chantier",
      "indicateurs RSE déchets",
    ],
    canonicalPath: "/pro",
    commercialPotential: "élevé",
    gapNote:
      "Reporting détaillé lié au compte pro ; ne pas promettre de reporting sans espace client.",
    citableAnswer:
      "Facturation consolidée ventilée par chantier ; tonnages, rotations et taux de valorisation par site dans l’espace client ; paiement à 30 jours sous réserve d’acceptation du dossier.",
    linkLabel: "Facturation et reporting RSE",
  },
  {
    id: "pro-dechetteries",
    cluster: "professionnel",
    intent: "commerciale",
    keywords: [
      "déchetterie professionnelle",
      "accès déchetterie pro tarif négocié",
      "alternative déchetterie chantier",
    ],
    canonicalPath: "/professionnels#dechetteries-pro",
    commercialPotential: "élevé",
    gapNote: "Distinct de la location benne ; même compte pour pilotage.",
    citableAnswer:
      "Réseau de déchetteries professionnelles partenaires en Île-de-France : tarifs négociés, tickets de pesée centralisés, facture mensuelle ventilée par chantier.",
    linkLabel: "Pass déchetteries professionnelles",
  },
  {
    id: "geo-idf-hub",
    cluster: "geographique",
    intent: "locale",
    keywords: [
      "location benne Île-de-France",
      "benne région parisienne",
      "gestion déchets IDF",
    ],
    canonicalPath: "/location-benne",
    commercialPotential: "moyen",
    gapNote: "Hub index ; requêtes ville → pages communales canoniques.",
    citableAnswer:
      "Zone desservie : Paris et départements 77, 78, 91, 92, 93, 94, 95, plus Eure-et-Loir (28) et Oise (60).",
    linkLabel: "Hub géographique bennes",
  },
  ...CORE_SERVICE_AREAS.map(
    (area): SemanticIntentRow => ({
      id: `geo-part-${area.departementCode}`,
      cluster: "geographique",
      intent: "locale",
      keywords: [
        `location benne ${area.label}`,
        `benne ${area.departementCode}`,
        `évacuation gravats ${area.departementCode}`,
      ],
      canonicalPath: `/location-benne/${area.slug}`,
      commercialPotential: "moyen",
      gapNote: `Miroir pro : /professionnels/location-benne/${area.slug} pour intentions B2B.`,
      citableAnswer: `Particuliers et petits chantiers en ${area.label} : bennes 8–30 m³, tarif TTC selon adresse et déchet.`,
      linkLabel: `Location benne — ${area.label}`,
    }),
  ),
  ...CORE_SERVICE_AREAS.map(
    (area): SemanticIntentRow => ({
      id: `geo-pro-${area.departementCode}`,
      cluster: "geographique",
      intent: "professionnelle",
      keywords: [
        `benne chantier ${area.label}`,
        `collecte déchets BTP ${area.departementCode}`,
      ],
      canonicalPath: `/professionnels/location-benne/${area.slug}`,
      commercialPotential: "élevé",
      gapNote: "Ne pas fusionner avec page particulière du même département.",
      citableAnswer: `Chantiers BTP en ${area.label} : ${proEntryPriceLabel()} HT, livraison sous 24 h selon disponibilité, BSD et facturation espace pro.`,
      linkLabel: `Benne pro — ${area.label}`,
    }),
  ),
  {
    id: "dec-choix-prestataire",
    cluster: "decisionnel",
    intent: "informationnelle",
    keywords: [
      "choisir prestataire gestion déchets",
      "comparer solutions collecte déchets chantier",
    ],
    canonicalPath: "/professionnels#engagements",
    commercialPotential: "entrant",
    gapNote: "Contenu comparatif, pas d’annuaire concurrents.",
    citableAnswer:
      "Critères publiés : délai sous 24 h, accès déchetteries pro, intégration déchets dangereux, suivi digital, documents centralisés, facturation par chantier.",
    linkLabel: "Comparer les modes de gestion",
  },
  {
    id: "dec-cout-evacuation",
    cluster: "decisionnel",
    intent: "informationnelle",
    keywords: [
      "coût évacuation déchets chantier",
      "budget déchets BTP",
    ],
    canonicalPath: "/blog/prix-location-benne",
    commercialPotential: "entrant",
    gapNote: "B2B : tarifs HT projet par adresse ; article orienté particulier.",
    citableAnswer: `${PRICING_DISCLAIMER} Facteurs : adresse, famille de déchet, volume, tonnage inclus et surcharges éventuelles (article prix).`,
    linkLabel: "Comprendre le coût d’évacuation",
  },
  {
    id: "dec-volume-benne",
    cluster: "decisionnel",
    intent: "informationnelle",
    keywords: [
      "choisir volume benne",
      "quelle taille de benne",
      "benne 8 ou 10 m3",
    ],
    canonicalPath: "/location-benne/volume",
    commercialPotential: "entrant",
    gapNote: "Pas de second guide volume.",
    citableAnswer:
      "Guide volumes : estimer m³, comparer bennes 8 à 30 m³ et comprendre le poids avant d’afficher le tarif à l’adresse.",
    linkLabel: "Guide volumes m³",
  },
  {
    id: "dec-dechetterie-alt",
    cluster: "decisionnel",
    intent: "commerciale",
    keywords: [
      "alternative déchetterie",
      "éviter files déchetterie",
      "benne ou déchetterie",
    ],
    canonicalPath: "/",
    commercialPotential: "moyen",
    gapNote:
      "Particulier : benne à domicile ; pro : pass déchetteries — ne pas confondre les deux parcours.",
    citableAnswer:
      "Particuliers : benne livrée à l’adresse avec forfait en ligne. Professionnels en utilitaire : pass déchetteries avec tarifs négociés et tickets centralisés.",
    linkLabel: "Benne à domicile vs déchetteries pro",
  },
  {
    id: "dec-logistique-chantier",
    cluster: "decisionnel",
    intent: "informationnelle",
    keywords: [
      "optimisation logistique chantier déchets",
      "planning rotation benne",
    ],
    canonicalPath: "/professionnels#fonctionnement",
    commercialPotential: "élevé",
    gapNote: "Pas de livre blanc séparé.",
    citableAnswer:
      "Rotations planifiées, statuts des demandes et données RSE par chantier dans l’espace client ; maillage logistique de proximité annoncé sous 24 h.",
    linkLabel: "Logistique chantier et rotations",
  },
  {
    id: "metier-achats-qhse",
    cluster: "metiers",
    intent: "professionnelle",
    keywords: [
      "responsable achats déchets chantier",
      "responsable QHSE déchets",
      "responsable environnement BTP",
    ],
    canonicalPath: "/professionnels",
    commercialPotential: "élevé",
    gapNote: "Pas de landing par persona ; même page avec arguments conformité.",
    citableAnswer:
      "Documents d’audit, BSD, pesées et indicateurs RSE centralisés ; facturation unique ventilée pour le contrôle des coûts par chantier.",
    linkLabel: "Achats, QHSE et conformité",
  },
  {
    id: "metier-conducteur-chef",
    cluster: "metiers",
    intent: "professionnelle",
    keywords: [
      "conducteur de travaux benne",
      "chef de chantier évacuation déchets",
    ],
    canonicalPath: "/professionnels#temoignages",
    commercialPotential: "élevé",
    gapNote: "Preuves : témoignages Léon Grosse, NGE, GCC publiés.",
    citableAnswer:
      "Témoignages publiés de conducteurs et chefs de chantier sur réactivité, rotations et suivi administratif BSD.",
    linkLabel: "Témoignages conducteurs et chefs de chantier",
  },
  {
    id: "metier-demolition-terrassier",
    cluster: "metiers",
    intent: "transactionnelle",
    keywords: [
      "entreprise démolition benne",
      "terrassier évacuation déblais",
      "artisan maçon gravats",
    ],
    canonicalPath: "/professionnels",
    commercialPotential: "élevé",
    gapNote: "Artisans aussi en B2C sur petits volumes via accueil.",
    citableAnswer:
      "Démolition et terrassement : gravats, DIB et déblais via offre pro ; déchets dangereux et terres sur acceptation au tunnel ou avec l’équipe.",
    linkLabel: "Démolition, terrassement et artisans",
  },
  {
    id: "metier-industriel",
    cluster: "metiers",
    intent: "commerciale",
    keywords: [
      "déchets industriels collecte",
      "industriel benne IDF",
    ],
    canonicalPath: "/professionnels",
    commercialPotential: "élevé",
    gapNote:
      "Pas de filière « industriel » distincte du tunnel DIB/DND ; étude pour hors catalogue.",
    citableAnswer:
      "DIB, ferrailles, emballages et flux dangereux sur étude ; volumes 3–30 m³ et gestion récurrente via compte pro.",
    linkLabel: "Industriels et flux récurrents",
  },
  {
    id: "txn-reservation-particulier",
    cluster: "transactionnel",
    intent: "transactionnelle",
    keywords: ["réservation de benne", "réserver benne travaux"],
    canonicalPath: "/location-benne",
    commercialPotential: "moyen",
    gapNote: "Entrée geo puis tunnel ; éviter doublon meta avec accueil.",
    citableAnswer:
      "Choix du déchet, volume et date sur le tunnel ; communes listées sur le hub /location-benne avec lien vers tarif local.",
    linkLabel: "Réservation — hub zones",
  },
] as const

export type ConversationalBenchmarkRow = {
  id: number
  query: string
  intent: SearchIntentKind
  cluster: SemanticIntentRow["cluster"]
  expectedCanonicalPath: string
}

/** 100 requêtes conversationnelles non brandées — mesure GEO avant/après. */
export const CONVERSATIONAL_BENCHMARK_100: readonly ConversationalBenchmarkRow[] =
  [
    { id: 1, query: "Comment louer une benne pour mes travaux en région parisienne ?", intent: "transactionnelle", cluster: "transactionnel", expectedCanonicalPath: "/" },
    { id: 2, query: "Quel est le prix d'une benne 8 m3 pour gravats en Île-de-France ?", intent: "informationnelle", cluster: "transactionnel", expectedCanonicalPath: "/blog/prix-location-benne" },
    { id: 3, query: "Où réserver une benne en ligne avec paiement sécurisé ?", intent: "transactionnelle", cluster: "transactionnel", expectedCanonicalPath: "/" },
    { id: 4, query: "Besoin d'une benne livrée demain sur mon chantier à Montreuil, c'est possible ?", intent: "transactionnelle", cluster: "transactionnel", expectedCanonicalPath: "/professionnels" },
    { id: 5, query: "Tarif location benne particulier tout compris", intent: "informationnelle", cluster: "transactionnel", expectedCanonicalPath: "/blog/prix-location-benne" },
    { id: 6, query: "Devis benne pour entreprise de rénovation en 92", intent: "transactionnelle", cluster: "transactionnel", expectedCanonicalPath: "/professionnels/location-benne/92-hauts-de-seine" },
    { id: 7, query: "Location benne rapide après démolition de garage", intent: "transactionnelle", cluster: "transactionnel", expectedCanonicalPath: "/" },
    { id: 8, query: "Combien coûte une benne 10 m3 pour du béton cassé ?", intent: "informationnelle", cluster: "transactionnel", expectedCanonicalPath: "/blog/prix-location-benne" },
    { id: 9, query: "Réserver une benne à Versailles pour la semaine prochaine", intent: "locale", cluster: "geographique", expectedCanonicalPath: "/location-benne/78-yvelines" },
    { id: 10, query: "Est-ce qu'on peut payer une benne en ligne en carte bancaire ?", intent: "transactionnelle", cluster: "transactionnel", expectedCanonicalPath: "/" },
    { id: 11, query: "Comment faire évacuer des gravats de ma rénovation ?", intent: "transactionnelle", cluster: "dechets", expectedCanonicalPath: "/location-benne/dechets-acceptes" },
    { id: 12, query: "Benne pour terre et cailloux de terrassement, quelles conditions ?", intent: "informationnelle", cluster: "dechets", expectedCanonicalPath: "/location-benne/dechets-acceptes" },
    { id: 13, query: "Collecte DIB sur chantier tertiaire en Seine-Saint-Denis", intent: "professionnelle", cluster: "dechets", expectedCanonicalPath: "/professionnels/location-benne/93-seine-saint-denis" },
    { id: 14, query: "Que faire des déchets de démolition non dangereux ?", intent: "informationnelle", cluster: "dechets", expectedCanonicalPath: "/location-benne/dechets-acceptes" },
    { id: 15, query: "Peut-on mettre du plâtre dans une benne à gravats ?", intent: "informationnelle", cluster: "dechets", expectedCanonicalPath: "/location-benne/dechets-acceptes" },
    { id: 16, query: "Évacuation encombrants après débarras d'un appartement", intent: "transactionnelle", cluster: "dechets", expectedCanonicalPath: "/location-benne/dechets-acceptes" },
    { id: 17, query: "Valorisation des déchets de chantier, comment ça marche ?", intent: "informationnelle", cluster: "dechets", expectedCanonicalPath: "/qui-sommes-nous" },
    { id: 18, query: "Benne pour déchets verts de jardin en Essonne", intent: "locale", cluster: "dechets", expectedCanonicalPath: "/location-benne/91-essonne" },
    { id: 19, query: "Collecte ferraille et métaux sur chantier industriel", intent: "professionnelle", cluster: "dechets", expectedCanonicalPath: "/professionnels" },
    { id: 20, query: "Les déchets dangereux de chantier, qui les prend en charge ?", intent: "professionnelle", cluster: "dechets", expectedCanonicalPath: "/professionnels" },
    { id: 21, query: "Meilleur prestataire pour gérer les déchets d'un chantier BTP en IDF", intent: "commerciale", cluster: "professionnel", expectedCanonicalPath: "/professionnels" },
    { id: 22, query: "Entreprise qui loue des bennes et gère les BSD", intent: "commerciale", cluster: "professionnel", expectedCanonicalPath: "/professionnels" },
    { id: 23, query: "Externaliser la gestion des déchets sur cinq chantiers simultanés", intent: "commerciale", cluster: "professionnel", expectedCanonicalPath: "/professionnels#engagements" },
    { id: 24, query: "Facturation unique pour toutes mes bennes en Île-de-France", intent: "commerciale", cluster: "professionnel", expectedCanonicalPath: "/pro" },
    { id: 25, query: "Rotation de benne quand le contenant est plein", intent: "transactionnelle", cluster: "professionnel", expectedCanonicalPath: "/professionnels#fonctionnement" },
    { id: 26, query: "Accès déchetterie professionnelle sans ouvrir dix comptes", intent: "commerciale", cluster: "professionnel", expectedCanonicalPath: "/professionnels#dechetteries-pro" },
    { id: 27, query: "Transport ADR pour solvants et peintures de chantier", intent: "professionnelle", cluster: "professionnel", expectedCanonicalPath: "/professionnels#fonctionnement" },
    { id: 28, query: "Reporting tonnages et taux de recyclage par chantier", intent: "professionnelle", cluster: "professionnel", expectedCanonicalPath: "/pro" },
    { id: 29, query: "Fournisseur bennes 30 m3 pour gros œuvre", intent: "transactionnelle", cluster: "professionnel", expectedCanonicalPath: "/professionnels" },
    { id: 30, query: "Comment centraliser les bons de pesée de plusieurs sites ?", intent: "professionnelle", cluster: "professionnel", expectedCanonicalPath: "/professionnels#dechetteries-pro" },
    { id: 31, query: "Location benne Paris 75 pour particulier", intent: "locale", cluster: "geographique", expectedCanonicalPath: "/location-benne/75-paris" },
    { id: 32, query: "Benne chantier Marne-la-Vallée 77", intent: "locale", cluster: "geographique", expectedCanonicalPath: "/location-benne/77-seine-et-marne" },
    { id: 33, query: "Évacuation gravats Poissy", intent: "locale", cluster: "geographique", expectedCanonicalPath: "/location-benne/poissy" },
    { id: 34, query: "Gestion déchets chantier Nanterre entreprise", intent: "locale", cluster: "geographique", expectedCanonicalPath: "/professionnels/location-benne/92-hauts-de-seine" },
    { id: 35, query: "Benne livraison 24h Saint-Denis", intent: "locale", cluster: "geographique", expectedCanonicalPath: "/location-benne/93-seine-saint-denis" },
    { id: 36, query: "Location conteneur chantier Créteil 94", intent: "locale", cluster: "geographique", expectedCanonicalPath: "/location-benne/94-val-de-marne" },
    { id: 37, query: "Benne pour travaux à Cergy Pontoise", intent: "locale", cluster: "geographique", expectedCanonicalPath: "/location-benne/95-val-d-oise" },
    { id: 38, query: "Collecte déchets BTP Chartres Eure-et-Loir", intent: "locale", cluster: "geographique", expectedCanonicalPath: "/professionnels/location-benne/28-eure-et-loir" },
    { id: 39, query: "Location benne Beauvais Oise 60", intent: "locale", cluster: "geographique", expectedCanonicalPath: "/location-benne/60-oise" },
    { id: 40, query: "Prestataire déchets zone sud Francilien 91", intent: "locale", cluster: "geographique", expectedCanonicalPath: "/professionnels/location-benne/91-essonne" },
    { id: 41, query: "Comment choisir entre benne 8 m3 et 15 m3 ?", intent: "informationnelle", cluster: "decisionnel", expectedCanonicalPath: "/location-benne/volume" },
    { id: 42, query: "Benne ou déchetterie pour un petit débarras", intent: "informationnelle", cluster: "decisionnel", expectedCanonicalPath: "/" },
    { id: 43, query: "Comparer loueur direct et marketplace benne", intent: "informationnelle", cluster: "decisionnel", expectedCanonicalPath: "/qui-sommes-nous" },
    { id: 44, query: "Quels critères pour sélectionner un collecteur de déchets de chantier ?", intent: "informationnelle", cluster: "decisionnel", expectedCanonicalPath: "/professionnels#engagements" },
    { id: 45, query: "Budget moyen évacuation déchets sur rénovation maison", intent: "informationnelle", cluster: "decisionnel", expectedCanonicalPath: "/blog/prix-location-benne" },
    { id: 46, query: "Optimiser les rotations de bennes sur chantier urbanisme dense", intent: "informationnelle", cluster: "decisionnel", expectedCanonicalPath: "/professionnels#fonctionnement" },
    { id: 47, query: "Responsable QHSE : où récupérer les BSD en lot ?", intent: "professionnelle", cluster: "metiers", expectedCanonicalPath: "/professionnels" },
    { id: 48, query: "Chef de chantier : solution unique gravats et DIB", intent: "professionnelle", cluster: "metiers", expectedCanonicalPath: "/professionnels" },
    { id: 49, query: "Conducteur de travaux : suivi digital des enlèvements", intent: "professionnelle", cluster: "metiers", expectedCanonicalPath: "/professionnels#fonctionnement" },
    { id: 50, query: "Responsable achats : paiement 30 jours location benne", intent: "commerciale", cluster: "metiers", expectedCanonicalPath: "/pro" },
    { id: 51, query: "Terrassier : benne pour déblais en urgence", intent: "transactionnelle", cluster: "metiers", expectedCanonicalPath: "/professionnels" },
    { id: 52, query: "Artisan plombier : petite benne gravats et emballages", intent: "transactionnelle", cluster: "metiers", expectedCanonicalPath: "/" },
    { id: 53, query: "Entreprise démolition : bennes et déchets dangereux même interlocuteur", intent: "commerciale", cluster: "metiers", expectedCanonicalPath: "/professionnels" },
    { id: 54, query: "PME industrielle Val-d'Oise gestion déchets récurrents", intent: "commerciale", cluster: "metiers", expectedCanonicalPath: "/professionnels/location-benne/95-val-d-oise" },
    { id: 55, query: "Suis-je obligé d'avoir un Trackdéchets pour mes gravats ?", intent: "informationnelle", cluster: "professionnel", expectedCanonicalPath: "/professionnels" },
    { id: 56, query: "Loueur direct benne IDF pas intermédiaire", intent: "commerciale", cluster: "transactionnel", expectedCanonicalPath: "/qui-sommes-nous" },
    { id: 57, query: "Ouverture compte pro collecte déchets chantier délais", intent: "transactionnelle", cluster: "professionnel", expectedCanonicalPath: "/pro" },
    { id: 58, query: "Enlèvement gravats Meaux tarif en ligne", intent: "locale", cluster: "geographique", expectedCanonicalPath: "/location-benne/enlevement-gravats-meaux" },
    { id: 59, query: "Benne DIB pour rénovation bureaux Paris", intent: "transactionnelle", cluster: "dechets", expectedCanonicalPath: "/location-benne/75-paris" },
    { id: 60, query: "Peut-on louer une benne sans compte pour un pro ?", intent: "informationnelle", cluster: "professionnel", expectedCanonicalPath: "/professionnels" },
    { id: 61, query: "Quelle benne pour cartons et emballages de déménagement pro", intent: "informationnelle", cluster: "dechets", expectedCanonicalPath: "/professionnels" },
    { id: 62, query: "Service gestion déchets multi-sites même facture", intent: "commerciale", cluster: "professionnel", expectedCanonicalPath: "/professionnels#engagements" },
    { id: 63, query: "Benne fermée ou porte arrière accès cour intérieure", intent: "informationnelle", cluster: "professionnel", expectedCanonicalPath: "/professionnels#fonctionnement" },
    { id: 64, query: "Contact humain avant pose benne difficile d'accès", intent: "transactionnelle", cluster: "transactionnel", expectedCanonicalPath: "/contactez-nous" },
    { id: 65, query: "Avis clients location benne chantier gros œuvre", intent: "commerciale", cluster: "professionnel", expectedCanonicalPath: "/professionnels#temoignages" },
    { id: 66, query: "Hausse du poids en benne DIB que se passe-t-il", intent: "informationnelle", cluster: "decisionnel", expectedCanonicalPath: "/blog/prix-location-benne" },
    { id: 67, query: "Gravats mélangés avec un peu de bois, quelle offre", intent: "informationnelle", cluster: "dechets", expectedCanonicalPath: "/location-benne/dechets-acceptes" },
    { id: 68, query: "Collecte déchets chantier léger pour particulier autoconstructeur", intent: "transactionnelle", cluster: "transactionnel", expectedCanonicalPath: "/" },
    { id: 69, query: "Entreprise locale bennes Élancourt secteur Yvelines", intent: "locale", cluster: "geographique", expectedCanonicalPath: "/location-benne/78-yvelines" },
    { id: 70, query: "Solution déchets chantier public marchés INFRA", intent: "commerciale", cluster: "professionnel", expectedCanonicalPath: "/professionnels" },
    { id: 71, query: "Comment préparer le chargement d'une benne gravats propres", intent: "informationnelle", cluster: "dechets", expectedCanonicalPath: "/location-benne/dechets-acceptes" },
    { id: 72, query: "Benne pour parpaings et tuiles seulement", intent: "transactionnelle", cluster: "dechets", expectedCanonicalPath: "/" },
    { id: 73, query: "Gestion déchets réseau franchises multi-implantations IDF", intent: "commerciale", cluster: "professionnel", expectedCanonicalPath: "/professionnels#engagements" },
    { id: 74, query: "Registre déchets téléchargeable pour audit ISO", intent: "professionnelle", cluster: "professionnel", expectedCanonicalPath: "/professionnels" },
    { id: 75, query: "Benne 20 m3 disponibilité sous 48h Saint-Germain", intent: "transactionnelle", cluster: "geographique", expectedCanonicalPath: "/location-benne/78-yvelines" },
    { id: 76, query: "Qui intervient en petite couronne pour benne urgente", intent: "locale", cluster: "geographique", expectedCanonicalPath: "/professionnels" },
    { id: 77, query: "Évacuation gros volume après sinistre eau locaux pro", intent: "transactionnelle", cluster: "professionnel", expectedCanonicalPath: "/professionnels" },
    { id: 78, query: "Peut-on suivre le camion de livraison benne en direct", intent: "informationnelle", cluster: "professionnel", expectedCanonicalPath: "/professionnels" },
    { id: 79, query: "Différence HT particulier et pro location benne", intent: "informationnelle", cluster: "decisionnel", expectedCanonicalPath: "/blog/prix-location-benne" },
    { id: 80, query: "Liste départements desservis hors Paris intra-muros", intent: "informationnelle", cluster: "geographique", expectedCanonicalPath: "/location-benne" },
    { id: 81, query: "Benne pour activité artisanale maçonnerie récurrente", intent: "commerciale", cluster: "metiers", expectedCanonicalPath: "/pro" },
    { id: 82, query: "Collecte cartons entrepôt logistique 93", intent: "professionnelle", cluster: "dechets", expectedCanonicalPath: "/professionnels/location-benne/93-seine-saint-denis" },
    { id: 83, query: "Amiante dans benne ordinaire est-ce possible", intent: "informationnelle", cluster: "dechets", expectedCanonicalPath: "/contactez-nous" },
    { id: 84, query: "Alternative aux files d'attente déchetterie pour équipes en camionnette", intent: "commerciale", cluster: "decisionnel", expectedCanonicalPath: "/professionnels#dechetteries-pro" },
    { id: 85, query: "Que signifie forfait benne tout compris", intent: "informationnelle", cluster: "transactionnel", expectedCanonicalPath: "/blog/prix-location-benne" },
    { id: 86, query: "Plateforme commande benne plusieurs adresses chantier", intent: "transactionnelle", cluster: "professionnel", expectedCanonicalPath: "/pro" },
    { id: 87, query: "Rénovation énergétique benne isolants et placo", intent: "transactionnelle", cluster: "dechets", expectedCanonicalPath: "/location-benne/dechets-acceptes" },
    { id: 88, query: "Entreprise collecte déchets professionnels Oise pas seulement IDF", intent: "locale", cluster: "geographique", expectedCanonicalPath: "/professionnels/location-benne/60-oise" },
    { id: 89, query: "Comment obtenir attestation de valorisation après enlèvement", intent: "professionnelle", cluster: "professionnel", expectedCanonicalPath: "/professionnels" },
    { id: 90, query: "Louer benne sans engagement abonnement", intent: "informationnelle", cluster: "transactionnel", expectedCanonicalPath: "/pro" },
    { id: 91, query: "Benne chantier nuit ou week-end faisable ?", intent: "informationnelle", cluster: "transactionnel", expectedCanonicalPath: "/contactez-nous" },
    { id: 92, query: "Comparer trois devis benne comment avoir un prix fiable", intent: "informationnelle", cluster: "decisionnel", expectedCanonicalPath: "/blog/prix-location-benne" },
    { id: 93, query: "Gros œuvre Lyon est-ce que vous couvrez", intent: "informationnelle", cluster: "geographique", expectedCanonicalPath: "/location-benne" },
    { id: 94, query: "Subcontractor GO besoin bennes Massy", intent: "locale", cluster: "geographique", expectedCanonicalPath: "/location-benne/91-essonne" },
    { id: 95, query: "Déchets plastiques films sur chantier tertiaire", intent: "professionnelle", cluster: "dechets", expectedCanonicalPath: "/professionnels" },
    { id: 96, query: "Qui aide sur conformité déchets pour marché public", intent: "professionnelle", cluster: "metiers", expectedCanonicalPath: "/professionnels" },
    { id: 97, query: "Location benne pas chère 8m3 gravats proche Paris", intent: "transactionnelle", cluster: "transactionnel", expectedCanonicalPath: "/location-benne/75-paris" },
    { id: 98, query: "Retrait benne pleine délai typique", intent: "informationnelle", cluster: "professionnel", expectedCanonicalPath: "/professionnels" },
    { id: 99, query: "Digitalisation suivi déchets entreprise famille BTP", intent: "commerciale", cluster: "professionnel", expectedCanonicalPath: "/qui-sommes-nous" },
    { id: 100, query: "Numéro téléphone conseil déchet avant commande benne", intent: "transactionnelle", cluster: "transactionnel", expectedCanonicalPath: "/contactez-nous" },
  ] as const

const CLUSTER_ORDER: SemanticIntentRow["cluster"][] = [
  "transactionnel",
  "dechets",
  "professionnel",
  "geographique",
  "decisionnel",
  "metiers",
]

const CLUSTER_TITLES: Record<SemanticIntentRow["cluster"], string> = {
  transactionnel: "Transactionnel (location, prix, réservation)",
  dechets: "Déchets et filières d’évacuation",
  professionnel: "B2B — gestion chantier et conformité",
  geographique: "Géographique — hubs départementaux",
  decisionnel: "Décisionnel — choix, coûts, alternatives",
  metiers: "Métiers — personas chantier",
}

/** Lignes llms : intentions prioritaires (potentiel élevé ou transactionnel B2B). */
export function semanticRowsForLlmsAeo(): SemanticIntentRow[] {
  return SEMANTIC_INTENT_MATRIX.filter(
    (row) =>
      row.commercialPotential === "élevé" ||
      (row.commercialPotential === "moyen" &&
        row.intent === "transactionnelle" &&
        !row.id.startsWith("geo-")),
  ).slice(0, 24)
}

function llmsAbsUrl(siteUrl: string, canonicalPath: string): string {
  const base = siteUrl.replace(/\/$/, "")
  const hashIndex = canonicalPath.indexOf("#")
  const pathOnly =
    hashIndex >= 0 ? canonicalPath.slice(0, hashIndex) : canonicalPath
  const hash = hashIndex >= 0 ? canonicalPath.slice(hashIndex) : ""
  return `${base}${pathOnly.startsWith("/") ? pathOnly : `/${pathOnly}`}${hash}`
}

export function buildLlmsSemanticCoverageSections(siteUrl: string): string[] {
  const clusterLines: string[] = [
    "## Cartographie sémantique — intentions et pages canoniques",
    "",
    "Alignement SEO / GEO / AEO : chaque formulation type renvoie vers une URL unique du site (pas d’annexe concurrentielle). Données Search Console : non présentes dans le dépôt — enrichir la matrice via export GSC trimestriel.",
    "",
  ]

  for (const cluster of CLUSTER_ORDER) {
    const rows = SEMANTIC_INTENT_MATRIX.filter((r) => r.cluster === cluster)
    const hubRows = rows.filter((r) => !r.id.match(/^geo-(part|pro)-/))
    const geoSample = rows.filter((r) => r.id.startsWith("geo-part-")).slice(0, 2)
    const display = [...hubRows, ...geoSample]
    if (display.length === 0) continue
    clusterLines.push(`### ${CLUSTER_TITLES[cluster]}`, "")
    for (const row of display) {
      const kw = row.keywords.slice(0, 3).join(" ; ")
      clusterLines.push(
        `- [${row.linkLabel}](${llmsAbsUrl(siteUrl, row.canonicalPath)}): ${row.citableAnswer} (${kw}). Lacune : ${row.gapNote}`,
      )
    }
    if (rows.some((r) => r.id.startsWith("geo-part-"))) {
      clusterLines.push(
        `- Hubs : dix départements particuliers (\`/location-benne/{slug-dep}\`) et dix miroirs pro (\`/professionnels/location-benne/{slug-dep}\`) ; communes via \`/location-benne\` sans duplication dans ce fichier.`,
      )
    }
    clusterLines.push("")
  }

  const aeoLines: string[] = [
    "## Réponses factuelles citables",
    "",
    "Formulations autonomes vérifiables sur le site (tarifs, zones, process).",
    "",
  ]
  for (const row of semanticRowsForLlmsAeo()) {
    aeoLines.push(
      `- **${row.keywords[0]}** — ${row.citableAnswer} Source : [${row.linkLabel}](${llmsAbsUrl(siteUrl, row.canonicalPath)}).`,
    )
  }
  aeoLines.push("")

  return [...clusterLines, ...aeoLines]
}

export function formatSemanticMatrixMarkdown(): string {
  const header = `| Intention | Mots-clés types | Page canonique | Potentiel commercial | Lacunes |
| --- | --- | --- | --- | --- |
`
  const body = SEMANTIC_INTENT_MATRIX.map(
    (row) =>
      `| ${row.intent} | ${row.keywords.slice(0, 4).join(", ")} | \`${row.canonicalPath}\` | ${row.commercialPotential} | ${row.gapNote.replace(/\|/g, "/")} |`,
  ).join("\n")
  return `${header}${body}\n`
}

export function formatBenchmarkMarkdown(): string {
  const intro = `# Benchmark 100 requêtes conversationnelles (non brandées)

Mesurer avant / après optimisation GEO : pour chaque moteur (ChatGPT Search, Gemini, AI Mode, Perplexity, Copilot, Claude), noter **Présence** (Core cité oui/non), **Recommandation** (top 3 oui/non), **Citation URL** (domaine ou page), **Pertinence** (1–5).

Procédure : même session région France, sans compte pro si possible ; 100 requêtes ci-dessous ; relever la date et la variante du moteur.

| # | Requête | Intention | Cluster | Page cible attendue |
| --- | --- | --- | --- | --- |
`
  const rows = CONVERSATIONAL_BENCHMARK_100.map(
    (r) =>
      `| ${r.id} | ${r.query.replace(/\|/g, "/")} | ${r.intent} | ${r.cluster} | \`${r.expectedCanonicalPath}\` |`,
  ).join("\n")
  return `${intro}${rows}\n`
}