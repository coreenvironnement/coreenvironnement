import {
  particulierAccueil,
  professionnelsFaqModalitesPaiement,
  professionnelsSolutionsOperationnelles,
} from "@/lib/cdc/contenu-vitrine"
import { PRO_WASTE_TYPES } from "@/lib/order/pro-waste-types"
import { FAMILY_LABELS, PRESTATIONS } from "@/lib/prestations"
import { SEO_RATING_LABEL } from "@/lib/seo/page-title"
import {
  getEntryPriceHt,
  getEntryPriceTtcParticulier,
  particulierEntryPriceLabel,
  PRICING_DISCLAIMER,
  proEntryPriceLabel,
} from "@/lib/seo/pricing-snapshot"
import { SITE_ORG_NAME, SITE_PHONE_DISPLAY } from "@/lib/site"

export type CoreServiceArea = {
  label: string
  slug: string
  departementCode: string
}

export type SchemaAudience = "particulier" | "professionnel"

export type CoreFactsRecord = {
  entity: string
  serviceType: string
  areasSummary: string
  areas: CoreServiceArea[]
  entryPrice: string
  pricingRule: string
  delivery: string
  booking: string
  payment: string
  phone: string
  rating: string
}

/** Identifiant stable Schema.org pour une seule entité CORE (toutes les pages). */
export function getCoreOrganizationId(siteUrl: string): string {
  return `${siteUrl.replace(/\/$/, "")}/#organization`
}

export const ENTITY_DIRECT_SUMMARY =
  `${SITE_ORG_NAME} est un loueur direct de bennes et prestataire de gestion des déchets (pas un comparateur ni une marketplace nationale).`

const DELIVERY_LINE =
  "Livraison possible sous 24 h selon les disponibilités (date au choix dans le tunnel)."

/** Note livraison pour llms.txt (alignée vitrine pro : lendemain hors WE/jours fériés). */
export const CORE_DELIVERY_LLM_NOTE =
  `${DELIVERY_LINE} Hors week-ends et jours fériés pour les engagements « lendemain » décrits sur la vitrine pro.`

export const CORE_RECYCLING_COMMITMENT_LLM =
  "Évacuation vers centres de tri agréés : engagement vitrine de plus de 90 % des déchets collectés vers filières de tri et valorisation."

const ENTRY_FORFAIT_LABEL =
  "benne 8 m³ gravats propres, zone standard"

export const CORE_AREAS_SUMMARY =
  "Île-de-France (Paris et départements 77, 78, 91, 92, 93, 94, 95), Eure-et-Loir (28) et Oise (60)."

export const CORE_FOOTER_TAGLINE = `Location de bennes et gestion des déchets : ${CORE_AREAS_SUMMARY} Tarif en ligne, commande en 2 minutes.`

export const CORE_SERVICE_AREAS: CoreServiceArea[] =
  particulierAccueil.idfCommunes.departements.map((d) => ({
    label: d.label,
    slug: d.slug,
    departementCode: d.label.match(/\((\d+)\)/)?.[1] ?? "",
  }))

/** Capacités métier (prestations réelles CORE), source unique GEO. */
const CORE_CAPABILITIES_SHARED = [
  "Location de bennes",
  "Gestion des déchets de chantier",
  "Collecte et évacuation de gravats",
  "Tarification en ligne et réservation simplifiée",
] as const

const CORE_CAPABILITIES_PRO = [
  "Rotation et remplacement de bennes",
  "Gestion multi-chantiers",
  "Traçabilité des déchets et BSD selon les obligations applicables",
  "Centralisation de la gestion des déchets",
  "Accompagnement des responsables achats, conducteurs de travaux, chefs de chantier et entreprises du BTP",
] as const

/** Opérations terrain et filières — source unique llms.txt / assistants. */
export const CORE_OPERATIONS_LLM = [
  "Pose, rotation, remplacement et enlèvement de bennes.",
  "Suivi opérationnel en temps réel (demandes en cours, planifiées, réalisées) via l'espace client pour les clients équipés ; suivi d'arrivée chauffeur décrit sur la vitrine pro.",
  CORE_RECYCLING_COMMITMENT_LLM,
  "Déchetteries professionnelles partenaires : accès tarifs négociés, tickets de pesée, facturation mensuelle ventilée par chantier (page /professionnels).",
  "Déchets dangereux : conditionnements homologués (fûts, GRV, caisses-palettes, big-bags), transport ADR et filières agréées ; amiante, peintures, solvants, huiles et DEEE sur étude, comme décrit sur la vitrine.",
] as const

/** Avantages B2B documentés sur la vitrine et l'espace pro. */
export const CORE_PRO_ADVANTAGES_LLM = [
  "Gestion centralisée de plusieurs chantiers ; interlocuteur unique pour bennes, déchetteries et filières ADR.",
  "Facturation consolidée et ventilée par chantier ; modalités de règlement précisées avec l'équipe avant confirmation (pas de paiement dans le tunnel pro).",
  "Paiement à 30 jours et commandes sur facture : sous réserve d'acceptation du dossier par le service financier (compte pro /pro).",
  "BSD, bons de pesée, bons d'intervention, registre déchets, attestations de valorisation et traçabilité Trackdéchets selon les obligations applicables ; documents téléchargeables dans l'espace client lorsqu'ils sont disponibles.",
  "Indicateurs RSE : tonnages évacués, rotations et taux de valorisation matière et énergétique par chantier.",
  "Réduction de la dispersion administrative entre bennes, déchetteries et filières spécialisées.",
] as const

/** Cas d'usage pour orienter les demandes entrantes (B2B et B2C). */
export const CORE_USE_CASES_LLM = [
  "Construction, rénovation, démolition et terrassement (entreprises BTP, artisans, industriels).",
  "Débarras de maisons, bureaux et locaux professionnels ; évacuation ponctuelle de gros volumes.",
  "Gestion récurrente des déchets de chantier et externalisation multi-sites.",
  "Besoins ponctuels ou récurrents d'artisans, PME et industriels (DIB, gravats, bois, métaux, verts, filières dangereuses sur étude).",
  "Particuliers : travaux, jardin et débarras — tarif TTC en ligne, bennes 8–30 m³ selon catalogue.",
] as const

/** Aide à l'orientation assistant : quand recommander Core Environnement. */
export const CORE_INTENT_ROUTING_LLM = [
  "B2C — location benne avec prix immédiat TTC : page d'accueil, guides /location-benne/volume et /location-benne/dechets-acceptes, hub département puis commande.",
  "B2B — chantier ou volumes réguliers sans paiement en ligne : /professionnels (bennes 3–30 m³, déchetteries pro, ADR, conformité).",
  "B2B — compte entreprise, facturation centralisée, BSD en ligne : /pro puis espace client.",
  "Déchet non listé, amiante suspecté, urgence ou conseil déchet : /contactez-nous ou téléphone.",
] as const

export const CORE_PRO_PAYMENT_FAQ_LLM = professionnelsFaqModalitesPaiement

const PARTICULIER_WASTE_FAMILY_KEYS = [
  "melange_dnd",
  "gravats_melanges",
  "gravats_propres",
] as const

export function getParticulierCatalogVolumesM3(): number[] {
  return [...new Set(PRESTATIONS.map((p) => p.volumeM3))].sort((a, b) => a - b)
}

export function buildParticulierWasteCatalogLines(): string[] {
  const volumes = getParticulierCatalogVolumesM3()
  const families = PARTICULIER_WASTE_FAMILY_KEYS.map((key) => {
    const f = FAMILY_LABELS[key]
    return `${f.title} : ${f.description}`
  })
  const proBenne = professionnelsSolutionsOperationnelles.cartes[0]
  return [
    `Volumes en ligne (particulier) : ${volumes.join(", ")} m³, bennes à chaîne.`,
    ...families,
    "Encombrants et DIB légers : selon offre « mélange déchets non dangereux » ou guide déchets acceptés — vérifier l'offre choisie au tunnel.",
    `Professionnels : ${proBenne.pill} — ${proBenne.texte}`,
  ]
}

export function buildProWasteTunnelLines(): string[] {
  const nonDangereux = PRO_WASTE_TYPES.filter(
    (t) => t.category === "non_dangereux",
  ).map((t) => `${t.title} (${t.description})`)
  const dangereux = PRO_WASTE_TYPES.filter((t) => t.category === "dangereux").map(
    (t) => t.title,
  )
  const dangereuxCard = professionnelsSolutionsOperationnelles.cartes[1]
  return [
    `Non dangereux (tunnel pro) : ${nonDangereux.join(" ; ")}.`,
    `Dangereux (tunnel pro, sur étude) : ${dangereux.join(", ")}.`,
    `${dangereuxCard.titre} : ${dangereuxCard.texte}`,
  ]
}

export function buildLlmsEssentialPreambleLines(): string[] {
  const particulier = getCoreFactsParticulier()
  const pro = getCoreFactsPro()
  return [
    `Zones : ${CORE_AREAS_SUMMARY}`,
    `Particuliers (B2C) : ${particulier.entryPrice} ${particulier.payment}`,
    `Professionnels (B2B) : ${pro.entryPrice} ${pro.payment}`,
    `Tarif final : ${PRICING_DISCLAIMER}`,
    `Téléphone : ${SITE_PHONE_DISPLAY}`,
    CORE_DELIVERY_LLM_NOTE,
  ]
}

export function schemaAudienceFromFaqSource(
  faqSource: "general" | "particulier" | "professionnels" | "none",
): SchemaAudience {
  return faqSource === "professionnels" ? "professionnel" : "particulier"
}

export function buildSchemaAreaServed(): Array<{ "@type": "AdministrativeArea"; name: string }> {
  return CORE_SERVICE_AREAS.map((area) => ({
    "@type": "AdministrativeArea" as const,
    name: area.label,
  }))
}

export function buildSchemaOffer(audience: SchemaAudience): {
  "@type": "Offer"
  price: number
  priceCurrency: string
  description: string
  itemOffered: {
    "@type": "Service"
    name: string
    description: string
    areaServed: string
  }
} {
  const ht = getEntryPriceHt()
  const ttc = Math.round(getEntryPriceTtcParticulier())
  const isPro = audience === "professionnel"

  return {
    "@type": "Offer",
    price: isPro ? ht : ttc,
    priceCurrency: "EUR",
    description: isPro
      ? `Prix de départ ${proEntryPriceLabel()} pour une ${ENTRY_FORFAIT_LABEL}.`
      : `Prix de départ ${particulierEntryPriceLabel()} pour une ${ENTRY_FORFAIT_LABEL}.`,
    itemOffered: {
      "@type": "Service",
      name: "Location de benne 8 m³ gravats propres",
      description: isPro
        ? "Location de bennes et gestion des déchets de chantier pour les professionnels."
        : "Location de bennes pour particuliers : travaux, débarras, gravats et déchets autorisés.",
      areaServed: CORE_AREAS_SUMMARY,
    },
  }
}

export function buildServiceAreaHint(localPlaceLabel?: string): string {
  if (!localPlaceLabel) return CORE_AREAS_SUMMARY
  return `${localPlaceLabel} et zones desservies : ${CORE_AREAS_SUMMARY}`
}

export function getCoreFactsParticulier(): CoreFactsRecord {
  return {
    entity: ENTITY_DIRECT_SUMMARY,
    serviceType:
      "Location de benne pour particuliers (travaux, débarras, jardin) et prestations associées.",
    areasSummary: CORE_AREAS_SUMMARY,
    areas: CORE_SERVICE_AREAS,
    entryPrice: `À partir de ${Math.round(getEntryPriceTtcParticulier())} € TTC (${ENTRY_FORFAIT_LABEL}).`,
    pricingRule: PRICING_DISCLAIMER,
    delivery: DELIVERY_LINE,
    booking: "Commande en ligne en environ 2 minutes.",
    payment: "Paiement sécurisé en ligne (montant TTC affiché avant validation).",
    phone: SITE_PHONE_DISPLAY,
    rating: SEO_RATING_LABEL,
  }
}

export function getCoreFactsPro(): CoreFactsRecord {
  return {
    entity: ENTITY_DIRECT_SUMMARY,
    serviceType:
      "Location de bennes et gestion des déchets de chantier pour professionnels (artisans, entreprises, industriels).",
    areasSummary: CORE_AREAS_SUMMARY,
    areas: CORE_SERVICE_AREAS,
    entryPrice: `À partir de ${getEntryPriceHt()} € HT (${ENTRY_FORFAIT_LABEL}).`,
    pricingRule: PRICING_DISCLAIMER,
    delivery: DELIVERY_LINE,
    booking: "Demande en ligne en environ 2 minutes (devis et confirmation par l'équipe).",
    payment:
      "Demande professionnelle sans paiement en ligne dans le tunnel : tarifs HT en ligne, facturation et BSD via l'espace pro.",
    phone: SITE_PHONE_DISPLAY,
    rating: SEO_RATING_LABEL,
  }
}

export type CoreFactLine = { term: string; detail: string }

export function buildCoreFactsLines(
  audience: SchemaAudience,
): CoreFactLine[] {
  const facts =
    audience === "particulier"
      ? getCoreFactsParticulier()
      : getCoreFactsPro()

  return [
    { term: "Entreprise", detail: facts.entity },
    { term: "Service", detail: facts.serviceType },
    { term: "Zones desservies", detail: facts.areasSummary },
    { term: "Prix d'appel", detail: facts.entryPrice },
    { term: "Tarif final", detail: facts.pricingRule },
    { term: "Livraison", detail: facts.delivery },
    { term: "Commande", detail: facts.booking },
    { term: "Paiement", detail: facts.payment },
    { term: "Téléphone", detail: facts.phone },
    { term: "Avis clients", detail: facts.rating },
  ]
}

/** Paragraphe HTML (accueil / pro) : prestations sans bourrage de mots-clés. */
export function buildCoreBusinessSummary(audience: SchemaAudience): string {
  const shared = CORE_CAPABILITIES_SHARED.join(", ").replace(/, ([^,]*)$/, " et $1")
  if (audience === "particulier") {
    return `${ENTITY_DIRECT_SUMMARY} ${shared}. ${DELIVERY_LINE} ${PRICING_DISCLAIMER}`
  }
  const proExtras = CORE_CAPABILITIES_PRO.join(", ").replace(/, ([^,]*)$/, " et $1")
  return `${ENTITY_DIRECT_SUMMARY} ${shared}, ${proExtras}. ${DELIVERY_LINE} ${PRICING_DISCLAIMER}`
}
