import type { LocalPage } from "@/lib/seo/local-copy"
import { geoCoverageLabel, geoPrepositionalPhrase } from "@/lib/seo/local-copy"

function isCityScoped(page: LocalPage): boolean {
  return Boolean(page.city)
}
import {
  HOME_GEO_PHRASE,
  HOME_GEO_TOKEN,
  PROFESSIONNELS_HERO_VARIANT,
  type SeoVariant,
} from "@/lib/seo/landing-variants"
import { SEO_TITLE_MAX } from "@/lib/seo/page-title"
import { proEntryPriceLabel } from "@/lib/seo/pricing-snapshot"
import { getAllLocalPageSlugs, getLocalPageBySlug } from "@/lib/seo/local-pages"

export function getProGeoLocalSlugs(): string[] {
  return getAllLocalPageSlugs().filter((slug) => {
    const page = getLocalPageBySlug(slug)
    return page?.type === "departement" || page?.type === "ville"
  })
}

export function buildProLocalTitle(page: LocalPage): string {
  const geo = isCityScoped(page) && page.city
    ? `${page.city} (${page.departementCode})`
    : `${page.departementNom} (${page.departementCode})`
  const price = proEntryPriceLabel()
  const candidates = [
    `Location benne pro ${geo} ${price}`,
    `Benne pro ${geo} ${price}`,
    `Location benne pro ${geo}`,
  ]
  return candidates.find((title) => title.length <= SEO_TITLE_MAX) ?? candidates[candidates.length - 1]
}

export function buildProLocalDescription(page: LocalPage): string {
  const geo = isCityScoped(page) && page.city
    ? `à ${page.city}`
    : page.departementCode === "75"
      ? "à Paris"
      : `en ${page.departementNom}`
  return `Bennes pour chantiers ${geo} : tarifs HT en ligne, livraison sous 24 h, BSD et factures dans votre espace pro. Rotations sur demande.`
}

export function buildProLocalH1(page: LocalPage): string {
  return PROFESSIONNELS_HERO_VARIANT.h1Line1.replace(
    HOME_GEO_PHRASE,
    geoPrepositionalPhrase(page),
  )
}

export function buildProLocalChip(page: LocalPage): string {
  return `Professionnels · ${geoCoverageLabel(page)}`
}

export function buildProLocalSeoVariant(page: LocalPage): SeoVariant {
  const particulierMirror = `/location-benne/${page.slug}`
  return {
    intent: "default",
    title: buildProLocalTitle(page),
    description: buildProLocalDescription(page),
    h1Line1: buildProLocalH1(page),
    h1Line2: PROFESSIONNELS_HERO_VARIANT.h1Line2,
    intro: PROFESSIONNELS_HERO_VARIANT.intro,
    chipLabel: buildProLocalChip(page),
    canonicalPath: `/professionnels/location-benne/${page.slug}`,
    relatedCityLinks: undefined,
    departementLink: {
      href: particulierMirror,
      label: "Version particulier",
    },
  }
}

export function getParticulierMirrorPath(page: LocalPage): string {
  return `/location-benne/${page.slug}`
}