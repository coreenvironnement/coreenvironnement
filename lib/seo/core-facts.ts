import { particulierAccueil } from "@/lib/cdc/contenu-vitrine"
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

const FEATURED_CITY_SLUGS = ["meaux", "versailles", "villepinte"] as const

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

function llmsCapabilityBullets(): string[] {
  return [
    ...CORE_CAPABILITIES_SHARED.map((c) => `- ${c}`),
    ...CORE_CAPABILITIES_PRO.map((c) => `- ${c} (professionnels)`),
    `- Particuliers : ${getCoreFactsParticulier().entryPrice}`,
    `- Professionnels : ${getCoreFactsPro().entryPrice}`,
  ]
}

type LlmsLink = { href: string; description: string }

function abs(siteUrl: string, path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`
  return `${siteUrl.replace(/\/$/, "")}${normalized}`
}

export function buildLlmsTxt(siteUrl: string): string {
  const particulier = getCoreFactsParticulier()
  const pro = getCoreFactsPro()
  const lastUpdated = new Date().toISOString().slice(0, 10)
  const orgId = getCoreOrganizationId(siteUrl)

  const particulierLinks: LlmsLink[] = [
    {
      href: abs(siteUrl, "/"),
      description: "Accueil particulier : tarif en ligne et commande",
    },
    {
      href: abs(siteUrl, "/location-benne"),
      description: "Index départements et communes desservies",
    },
    {
      href: abs(siteUrl, "/location-benne/volume"),
      description: "Guide pour choisir le volume de benne",
    },
    {
      href: abs(siteUrl, "/location-benne/dechets-acceptes"),
      description: "Déchets acceptés et refusés",
    },
    {
      href: abs(siteUrl, "/blog/prix-location-benne"),
      description: "Article sur le prix d'une location de benne",
    },
    {
      href: abs(siteUrl, "/contactez-nous"),
      description: "Contact et conseils avant réservation",
    },
  ]

  const proLinks: LlmsLink[] = [
    {
      href: abs(siteUrl, "/professionnels"),
      description: "Offre professionnels : tarifs HT, chantiers, BSD",
    },
    {
      href: abs(siteUrl, "/qui-sommes-nous"),
      description: "Présentation de CORE Environnement",
    },
    ...CORE_SERVICE_AREAS.map((area) => ({
      href: abs(siteUrl, `/professionnels/location-benne/${area.slug}`),
      description: `Location benne pro : ${area.label}`,
    })),
  ]

  const featuredCityLines = FEATURED_CITY_SLUGS.map(
    (slug) =>
      `- [${slug}](${abs(siteUrl, `/location-benne/${slug}`)}) : exemple de commune desservie`,
  ).join("\n")

  const formatLink = (l: LlmsLink) => `- [${l.description}](${l.href})`

  return [
    `# ${SITE_ORG_NAME}`,
    "",
    `> Location de bennes et gestion des déchets de chantier. ${CORE_AREAS_SUMMARY} Tarif affiché en ligne selon l'adresse, le type de déchet et le volume. Commande en quelques minutes.`,
    "",
    `Last-Updated: ${lastUpdated}`,
    `Schema-Organization-Id: ${orgId}`,
    "",
    "## Faits essentiels",
    "",
    `- Entité : ${ENTITY_DIRECT_SUMMARY}`,
    `- Zones : ${CORE_AREAS_SUMMARY}`,
    `- Particuliers : ${particulier.entryPrice} ${particulier.payment}`,
    `- Professionnels : ${pro.entryPrice} ${pro.payment}`,
    `- Tarif final : ${PRICING_DISCLAIMER}`,
    `- Livraison : ${DELIVERY_LINE}`,
    `- Téléphone : ${SITE_PHONE_DISPLAY}`,
    `- Avis Google (site vitrine) : ${SEO_RATING_LABEL}`,
    "",
    "## Prestations",
    "",
    ...llmsCapabilityBullets(),
    "",
    "## Particuliers",
    "",
    ...particulierLinks.map(formatLink),
    "",
    "## Professionnels",
    "",
    ...proLinks.map(formatLink),
    "",
    "## Exemples de communes",
    "",
    featuredCityLines,
    "",
    "Les autres communes sont listées sur la page index zones (lien ci-dessus).",
    "",
  ].join("\n")
}