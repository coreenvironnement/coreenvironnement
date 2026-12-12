import { SITE_ORG_NAME, SITE_PHONE_DISPLAY, SITE_PHONE_HREF } from "@/lib/site"
import { DEPARTMENT_GUIDE_SLUGS } from "@/lib/seo/department-guides"
import { particulierEntryPriceLabel, PRICING_DISCLAIMER } from "@/lib/seo/pricing-snapshot"

/** Titre document sans suffixe marque (voir withBrandTitle). */
export const LOCATION_BENNE_IDF_META_TITLE =
  "Location de benne en Île-de-France : prix et guide 2026"

export const LOCATION_BENNE_IDF_META_DESCRIPTION =
  "Gravats, DIB, bois, déchets verts : découvrez comment louer une benne en Île-de-France, quelle taille choisir et combien ça coûte. Devis gratuit."

export const LOCATION_BENNE_IDF_H1 =
  "Location de benne en Île-de-France : comment ça marche et combien ça coûte en 2026 ?"

export const LOCATION_BENNE_IDF_INTRO = [
  "Rénovation, démolition, débarras ou chantier de construction : la location de benne est le moyen le plus simple d'évacuer vos déchets sans enchaîner les allers-retours en déchetterie. Particulier, artisan, entreprise du bâtiment ou industriel, il existe une benne adaptée à votre chantier.",
  `Dans ce guide, ${SITE_ORG_NAME} répond aux questions que l'on se pose avant de louer une benne : comment se déroule la location, quelle taille de benne choisir, quels déchets sont acceptés et quel est le prix d'une location de benne en Île-de-France.`,
] as const

export const LOCATION_BENNE_IDF_TOC = [
  { href: "#pourquoi-louer", label: "Pourquoi louer une benne ?" },
  { href: "#etapes", label: "Les 4 étapes de la location" },
  { href: "#prix", label: "Prix et exemples de tarifs" },
  { href: "#type-dechets", label: "Quelle benne selon vos déchets ?" },
  { href: "#particuliers-pros", label: "Particuliers et professionnels" },
  { href: "#core-environnement", label: `Pourquoi ${SITE_ORG_NAME} ?` },
  { href: "#zones", label: "Zones d'intervention" },
  { href: "#faq", label: "Questions fréquentes" },
  { href: "#devis", label: "Demander un devis" },
] as const

/** Grille marché indicative 2026 — pas les tarifs affichés chez CORE (voir disclaimer). */
export const LOCATION_BENNE_IDF_MARKET_PRICE_ROWS = [
  { waste: "Gravats", volume: "8 m³", priceHt: "330 €" },
  { waste: "Gravats", volume: "10 m³", priceHt: "360 €" },
  { waste: "DIB", volume: "8 m³", priceHt: "440 €" },
  { waste: "DIB", volume: "10 m³", priceHt: "530 €" },
] as const

export const LOCATION_BENNE_IDF_MARKET_PRICE_DISCLAIMER =
  "Ces exemples correspondent à une grille tarifaire commerciale observée en 2026, avec jusqu'à sept jours de mise à disposition, transport et traitement inclus. Ils sont donnés à titre indicatif et ne constituent ni une moyenne du marché ni les tarifs affichés en ligne par CORE Environnement."

export const LOCATION_BENNE_IDF_CORE_PRICING_NOTE = `Chez ${SITE_ORG_NAME}, le prix d'appel particulier est ${particulierEntryPriceLabel()} pour une benne 8 m³ gravats propres (zone standard). ${PRICING_DISCLAIMER}`

export const LOCATION_BENNE_IDF_ORDER_HREF = "/#parcours"
export const LOCATION_BENNE_IDF_CONTACT_HREF = "/contactez-nous"

export const LOCATION_BENNE_IDF_DEPARTMENT_SLUGS = DEPARTMENT_GUIDE_SLUGS

export type LocationBenneIdfFaqItem = { q: string; r: string }

export const LOCATION_BENNE_IDF_FAQ: readonly LocationBenneIdfFaqItem[] = [
  {
    q: "Combien coûte la location d'une benne en Île-de-France ?",
    r: "Le prix dépend du volume, de la nature et du poids des déchets, de la durée et de la localisation. À titre d'exemple, une grille commerciale 2026 affiche 330 € HT pour une benne à gravats de 8 m³ et 530 € HT pour une benne DIB de 10 m³, transport et traitement inclus. Demandez un devis ou consultez le tarif en ligne pour un montant adapté à votre chantier.",
  },
  {
    q: "Quelle taille de benne choisir pour une rénovation ?",
    r: "Les bennes de 8 m³ et 10 m³ conviennent généralement aux travaux de rénovation et aux gravats. Pour des déchets volumineux ou un grand chantier, privilégiez 15 m³ ou plus. Pensez au poids : les gravats saturent une benne avant qu'elle soit pleine.",
  },
  {
    q: "Combien de temps peut-on garder une benne ?",
    r: "La durée dépend de l'offre. Certaines grilles incluent jusqu'à sept jours de mise à disposition. Une prolongation peut entraîner des frais supplémentaires : précisez la durée souhaitée dès le devis.",
  },
  {
    q: "Peut-on mélanger plusieurs types de déchets dans une benne ?",
    r: "Pas toujours. Tous les matériaux ne peuvent pas être mélangés : indiquez la composition de vos déchets dès la demande de devis pour choisir la bonne benne (gravats, DIB, bois, plâtre, déchets verts, encombrants).",
  },
  {
    q: "Faut-il une autorisation pour poser une benne sur la voie publique ?",
    r: "Oui. Sur un trottoir, une chaussée ou une place de stationnement, une autorisation préalable est nécessaire auprès de la mairie ou de l'autorité compétente. Sur un terrain privé, ce n'est pas requis.",
  },
  {
    q: "Que faire des déchets dangereux comme l'amiante ?",
    r: "Ils ne doivent pas être jetés dans une benne classique. Ils nécessitent une prise en charge spécifique : contactez-nous avant tout chargement.",
  },
  {
    q: "Peut-on louer une benne en tant que particulier ?",
    r: "Oui. La location de benne s'adresse aussi bien aux particuliers (rénovation, débarras, aménagement extérieur) qu'aux professionnels.",
  },
] as const

export const LOCATION_BENNE_IDF_DEPARTMENT_LABELS: Record<
  (typeof DEPARTMENT_GUIDE_SLUGS)[number],
  string
> = {
  "75-paris": "Paris (75)",
  "77-seine-et-marne": "Seine-et-Marne (77)",
  "78-yvelines": "Yvelines (78)",
  "91-essonne": "Essonne (91)",
  "92-hauts-de-seine": "Hauts-de-Seine (92)",
  "93-seine-saint-denis": "Seine-Saint-Denis (93)",
  "94-val-de-marne": "Val-de-Marne (94)",
  "95-val-d-oise": "Val-d'Oise (95)",
  "28-eure-et-loir": "Eure-et-Loir (28)",
  "60-oise": "Oise (60)",
}

export { SITE_PHONE_DISPLAY, SITE_PHONE_HREF }