import {
  buildLocalDescription,
  buildLocalTitle,
  type LocalPage,
} from "@/lib/seo/local-copy"
import {
  formatPriceLabel,
  getEntryPriceHt,
  getEntryPriceTtcParticulier,
  particulierEntryPriceLabel,
} from "@/lib/seo/pricing-snapshot"

export const DEPARTMENT_GUIDE_SLUGS = [
  "75-paris",
  "77-seine-et-marne",
  "78-yvelines",
  "91-essonne",
  "92-hauts-de-seine",
  "93-seine-saint-denis",
  "94-val-de-marne",
  "95-val-d-oise",
  "28-eure-et-loir",
  "60-oise",
] as const

export type DepartmentGuideSlug = (typeof DEPARTMENT_GUIDE_SLUGS)[number]

export type DepartmentGuideCopy = {
  lead: string
  tarif: string
  particuliers: string
  professionnels: string
  pose: string
}

const ENTRY_PRICE_LABEL = particulierEntryPriceLabel()
const ENTRY_PRICE_HT_LABEL = formatPriceLabel(getEntryPriceHt(), {
  prefix: "dès",
  ht: true,
})
const ENTRY_TTC = getEntryPriceTtcParticulier()

const TARIF_BLOCK = `Le forfait le plus accessible est la benne 8 m³ gravats propres : ${ENTRY_PRICE_HT_LABEL}, soit ${ENTRY_TTC} € TTC pour un particulier. Les autres volumes et déchets sont plus élevés. Le récapitulatif affiche le montant avant validation.`

function proBloc(deptSlug: DepartmentGuideSlug): string {
  return `Chantiers et entreprises : tarifs HT, BSD et demandes récurrentes — page professionnels dédiée au département (/professionnels/location-benne/${deptSlug}).`
}

const GUIDES: Record<DepartmentGuideSlug, DepartmentGuideCopy> = {
  "75-paris": {
    lead:
      `Travaux, rénovation ou débarras à Paris : ${ENTRY_PRICE_LABEL} pour une benne 8 m³ gravats propres. Tarif selon adresse et déchet, livraison sous 24 h selon disponibilité.`,
    tarif: TARIF_BLOCK,
    particuliers:
      "Commande en ligne en quelques minutes. Choisissez le type de déchet, le volume et la date à partir de 24 h après votre demande.",
    professionnels: proBloc("75-paris"),
    pose:
      "Précisez l’accès camion et l’emplacement de pose. Sur voie publique, vérifiez les règles locales avant de valider.",
  },
  "77-seine-et-marne": {
    lead:
      `Meaux, Melun, Chelles et le reste du 77 : ${ENTRY_PRICE_LABEL} pour une benne 8 m³ gravats propres. Même catalogue, tarif en ligne selon adresse et déchet.`,
    tarif: TARIF_BLOCK,
    particuliers:
      "Particuliers et pros : décrivez vos déchets via les catégories du site, puis validez adresse et date.",
    professionnels: proBloc("77-seine-et-marne"),
    pose:
      "Indiquez rue, accès et stationnement. En cas de doute, contactez CORE avant la livraison.",
  },
  "78-yvelines": {
    lead:
      `Versailles, Sartrouville, Poissy, Mantes-la-Jolie : ${ENTRY_PRICE_LABEL} pour une benne 8 m³ gravats propres. Tarif selon adresse et déchet, livraison suivie.`,
    tarif: TARIF_BLOCK,
    particuliers:
      "Travaux, rénovation ou débarras : choisissez le flux dans le tunnel, puis indiquez l’adresse et la date souhaitée.",
    professionnels: proBloc("78-yvelines"),
    pose:
      "Signalez l’emplacement prévu et les contraintes d’accès. Les règles de voirie dépendent de la commune.",
  },
  "91-essonne": {
    lead:
      `Massy, Évry-Courcouronnes, Corbeil-Essonnes et l’Essonne : ${ENTRY_PRICE_LABEL} pour une benne 8 m³ gravats propres. Tarif calculé en ligne, sans appeler pour un premier prix.`,
    tarif: TARIF_BLOCK,
    particuliers:
      "Le tunnel vous guide vers les forfaits disponibles. Date minimale : 24 h après la commande.",
    professionnels: proBloc("91-essonne"),
    pose:
      "Décrivez où la benne peut être déposée et la largeur disponible pour le camion.",
  },
  "92-hauts-de-seine": {
    lead:
      `Nanterre, Boulogne-Billancourt ou ailleurs dans le 92 : ${ENTRY_PRICE_LABEL} pour une benne 8 m³ gravats propres. Tarif selon adresse et déchet, commande en 2 minutes.`,
    tarif: TARIF_BLOCK,
    particuliers:
      "Gravats, mélange non dangereux et autres flux du catalogue : adresse, accès et date dans le formulaire en ligne.",
    professionnels: proBloc("92-hauts-de-seine"),
    pose:
      "Précisez emplacement, largeur de rue et stationnement. Appelez si l’accès est incertain.",
  },
  "93-seine-saint-denis": {
    lead:
      `Saint-Denis, Montreuil, Aubervilliers et le 93 : ${ENTRY_PRICE_LABEL} pour une benne 8 m³ gravats propres. Tarif selon adresse et déchet, suivi de livraison.`,
    tarif: TARIF_BLOCK,
    particuliers:
      "Identifiez le type de déchets, le volume et l’adresse. Les flux acceptés sont ceux affichés dans le tunnel.",
    professionnels: proBloc("93-seine-saint-denis"),
    pose:
      "Indiquez accès camion et emplacement. Les contraintes de voirie varient selon l’adresse exacte.",
  },
  "94-val-de-marne": {
    lead:
      `Créteil, Vitry-sur-Seine, Vincennes ou ailleurs dans le 94 : ${ENTRY_PRICE_LABEL} pour une benne 8 m³ gravats propres. Prix affiché avant validation en ligne.`,
    tarif: TARIF_BLOCK,
    particuliers:
      "Rénovation, travaux ou débarras : sélectionnez la famille de déchets, puis complétez adresse et date.",
    professionnels: proBloc("94-val-de-marne"),
    pose:
      "Précisez la pose prévue et les obstacles éventuels (portail, rue étroite).",
  },
  "95-val-d-oise": {
    lead:
      `Argenteuil, Cergy, Sarcelles et le Val-d'Oise : ${ENTRY_PRICE_LABEL} pour une benne 8 m³ gravats propres. Tarif en ligne selon adresse et déchet.`,
    tarif: TARIF_BLOCK,
    particuliers:
      "Commande particulier ou demande pro : même point de départ en ligne, montant TTC visible pour les particuliers au récapitulatif.",
    professionnels: proBloc("95-val-d-oise"),
    pose:
      "Signalez l’accès et l’emplacement. Contactez CORE si la rue ou le stationnement est complexe.",
  },
  "28-eure-et-loir": {
    lead:
      `Chartres, Dreux, Lucé, Châteaudun et l’Eure-et-Loir : ${ENTRY_PRICE_LABEL} pour une benne 8 m³ gravats propres. Tarif selon adresse et déchet, commande en ligne.`,
    tarif: TARIF_BLOCK,
    particuliers:
      "Travaux, rénovation ou débarras : sélectionnez le type de déchets, le volume et l’adresse dans le tunnel en ligne.",
    professionnels: proBloc("28-eure-et-loir"),
    pose:
      "Précisez l’emplacement de pose et l’accès camion. Contactez CORE en cas de doute sur la voirie.",
  },
  "60-oise": {
    lead:
      `Beauvais, Compiègne, Creil, Chambly et l’Oise : ${ENTRY_PRICE_LABEL} pour une benne 8 m³ gravats propres. Même catalogue, tarif en ligne selon adresse et déchet.`,
    tarif: TARIF_BLOCK,
    particuliers:
      "Commande particulier en quelques minutes : déchets, volume, date et adresse au récapitulatif TTC.",
    professionnels: proBloc("60-oise"),
    pose:
      "Indiquez rue, accès et stationnement. Les contraintes de pose dépendent de votre commune.",
  },
}

export function isDepartmentGuideSlug(slug: string): slug is DepartmentGuideSlug {
  return (DEPARTMENT_GUIDE_SLUGS as readonly string[]).includes(slug)
}

export function getDepartmentGuideCopy(page: LocalPage): DepartmentGuideCopy | null {
  if (page.type !== "departement" || !isDepartmentGuideSlug(page.slug)) return null
  return GUIDES[page.slug]
}

/** Title / meta des hubs département : gabarit commun (nom du département + prix TTC), cf. local-copy. */
export function getDepartmentGuideMeta(
  page: LocalPage,
): { title: string; description: string } | null {
  if (!getDepartmentGuideCopy(page)) return null
  return { title: buildLocalTitle(page), description: buildLocalDescription(page) }
}
