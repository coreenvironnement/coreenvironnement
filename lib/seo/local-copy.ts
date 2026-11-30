import {
  DEFAULT_VARIANT,
  HOME_GEO_PHRASE,
  HOME_GEO_TOKEN,
  type SeoVariant,
} from "@/lib/seo/landing-variants"
import {
  buildLongtailDescription,
  buildLongtailTitle,
} from "@/lib/seo/longtail-seo"
import { SEO_RATING_LABEL, SEO_TITLE_MAX } from "@/lib/seo/page-title"
import { particulierEntryPriceLabel } from "@/lib/seo/pricing-snapshot"

export type LocalPageType = "departement" | "ville" | "longtail"

/** Dataset géo uniquement - aucun texte commercial ville par ville. */
export type LocalPage = {
  slug: string
  type: LocalPageType
  nom: string
  city?: string
  departementCode: string
  departementNom: string
  departementSlug: string
  villesPrincipales?: string[]
}

export const LOCAL_SEO_WHITELIST_FIELDS = [
  "title",
  "description",
  "h1Line1",
  "chipLabel",
  "canonicalPath",
  "relatedCityLinks",
  "departementLink",
] as const

function departmentWithArticle(code: string, nom: string): string {
  switch (code) {
    case "75":
      return "Paris"
    case "77":
      return "la Seine-et-Marne"
    case "78":
      return "les Yvelines"
    case "91":
      return "l'Essonne"
    case "92":
      return "les Hauts-de-Seine"
    case "93":
      return "la Seine-Saint-Denis"
    case "94":
      return "le Val-de-Marne"
    case "95":
      return "le Val-d'Oise"
    case "28":
      return "l'Eure-et-Loir"
    case "60":
      return "l'Oise"
    default:
      return nom
  }
}

function isCityScoped(page: LocalPage): boolean {
  return Boolean(page.city)
}

export function geoCoverageLabel(page: LocalPage): string {
  if (isCityScoped(page) && page.city) {
    if (page.departementCode === "75") return page.city
    return `${page.city} et ${departmentWithArticle(page.departementCode, page.departementNom)}`
  }
  return page.departementNom
}

export function geoPrepositionalPhrase(page: LocalPage): string {
  if (isCityScoped(page) && page.city) {
    return `à ${page.city}`
  }
  if (page.departementCode === "75") {
    return "à Paris"
  }
  return `en ${page.departementNom}`
}

const PARTICULIER_FAQ_TITLE_BASE = "Vos questions sur la location de benne"

export function buildParticulierFaqSectionTitle(
  localSeoData: LocalPage | undefined,
  options: { hubPage?: boolean; particulierHome?: boolean },
): string {
  if (options.particulierHome || options.hubPage) {
    return `${PARTICULIER_FAQ_TITLE_BASE} en Île-de-France`
  }

  if (!localSeoData) {
    return `${PARTICULIER_FAQ_TITLE_BASE} en Île-de-France`
  }

  const cityName =
    localSeoData.city ??
    (localSeoData.type === "ville" ? localSeoData.nom : undefined)

  if (cityName) {
    return `${PARTICULIER_FAQ_TITLE_BASE} à ${cityName}`
  }

  if (localSeoData.departementCode === "75") {
    return `${PARTICULIER_FAQ_TITLE_BASE} à Paris`
  }

  const labeled = departmentWithArticle(
    localSeoData.departementCode,
    localSeoData.departementNom,
  )
  return `${PARTICULIER_FAQ_TITLE_BASE} dans ${labeled}`
}

/** Title particulier : mot-clé + géo + prix TTC, avec repli plus court si > 60 caractères. */
export function buildLocalTitle(page: LocalPage): string {
  if (page.type === "longtail") {
    return buildLongtailTitle(page)
  }
  const geo = isCityScoped(page) && page.city
    ? `${page.city} (${page.departementCode})`
    : `${page.departementNom} (${page.departementCode})`
  const price = particulierEntryPriceLabel()
  const candidates = [
    `Location benne ${geo} ${price} · 24 h`,
    `Location benne ${geo} ${price}`,
    `Location benne ${geo} · ${price.replace(" TTC", "")}`,
    `Location benne ${geo}`,
  ]
  return candidates.find((title) => title.length <= SEO_TITLE_MAX) ?? candidates[candidates.length - 1]
}

export function buildLocalDescription(page: LocalPage): string {
  if (page.type === "longtail") {
    return buildLongtailDescription(page)
  }
  const price = particulierEntryPriceLabel()
  if (isCityScoped(page) && page.city) {
    return `Benne livrée sous 24 h à ${page.city}. Tout compris ${price} (livraison, enlèvement, traitement), ${SEO_RATING_LABEL}. Tarif immédiat en ligne.`
  }
  const villes = page.villesPrincipales?.slice(0, 3).join(", ")
  const zone = page.departementCode === "75" ? "à Paris" : `en ${page.departementNom}`
  return `Benne livrée sous 24 h ${zone}${villes ? ` (${villes}…)` : ""}. Tout compris ${price}, ${SEO_RATING_LABEL}. Réservez en ligne.`
}

export function buildLocalH1(page: LocalPage): string {
  return DEFAULT_VARIANT.h1Line1.replace(HOME_GEO_PHRASE, geoPrepositionalPhrase(page))
}

export function buildLocalChip(page: LocalPage): string {
  return DEFAULT_VARIANT.chipLabel.replace(HOME_GEO_TOKEN, geoCoverageLabel(page))
}

export function buildLocalSeoVariant(
  page: LocalPage,
  extras: Pick<SeoVariant, "relatedCityLinks" | "departementLink">,
): SeoVariant {
  return {
    intent: "default",
    title: buildLocalTitle(page),
    description: buildLocalDescription(page),
    h1Line1: buildLocalH1(page),
    h1Line2: DEFAULT_VARIANT.h1Line2,
    intro: DEFAULT_VARIANT.intro,
    chipLabel: buildLocalChip(page),
    canonicalPath: `/location-benne/${page.slug}`,
    relatedCityLinks: extras.relatedCityLinks,
    departementLink: extras.departementLink,
  }
}

export function stripGeoTokens(text: string, page: LocalPage): string {
  const tokens = [
    geoCoverageLabel(page),
    page.city,
    page.nom,
    page.departementNom,
    departmentWithArticle(page.departementCode, page.departementNom),
    page.departementCode,
  ].filter((token): token is string => Boolean(token))

  const unique = [...new Set(tokens)].sort((a, b) => b.length - a.length)
  let next = text
  for (const token of unique) {
    next = next.split(token).join(HOME_GEO_TOKEN)
  }
  next = next.replace(/à Île-de-France/g, HOME_GEO_PHRASE)
  next = next.replace(/en Île-de-France et Île-de-France/g, HOME_GEO_PHRASE)
  next = next.replace(/à Île-de-France et Île-de-France/g, HOME_GEO_PHRASE)
  return next
}
