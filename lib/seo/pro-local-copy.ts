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
import { formatPriceLabel, getEntryPriceHt } from "@/lib/seo/pricing-snapshot"
import { getAllLocalPageSlugs, getLocalPageBySlug } from "@/lib/seo/local-pages"

export function getProGeoLocalSlugs(): string[] {
  return getAllLocalPageSlugs().filter((slug) => {
    const page = getLocalPageBySlug(slug)
    return page?.type === "departement" || page?.type === "ville"
  })
}

export function buildProLocalTitle(page: LocalPage): string {
  const price = formatPriceLabel(getEntryPriceHt(), { prefix: "dès", ht: true })
  if (isCityScoped(page) && page.city) {
    return `Location de benne pro à ${page.city} (${page.departementCode}) ${price}`
  }
  if (page.departementCode === "75") {
    return `Location de benne pro Paris ${price}`
  }
  return `Location de benne pro en ${page.departementNom} ${price}`
}

export function buildProLocalDescription(page: LocalPage): string {
  const geo = isCityScoped(page)
    ? `à ${geoCoverageLabel(page)}`
    : page.departementCode === "75"
      ? "à Paris"
      : `en ${page.departementNom}`
  return (
    PROFESSIONNELS_HERO_VARIANT.description
      .replace(HOME_GEO_PHRASE, geo)
      .replace("en Île-de-France", geo) + " Tarifs HT, demande pro et BSD en ligne."
  )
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