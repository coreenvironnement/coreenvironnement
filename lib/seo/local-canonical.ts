import type { LocalPage } from "@/lib/seo/local-copy"
import { getLocalPageBySlug } from "@/lib/seo/local-pages"
import { getLongtailSlugPrefix } from "@/lib/seo/longtail-seo"

export type LocalIndexing = {
  /** Chemin sans origine, ex. /location-benne/meaux */
  canonicalPath: string
  index: boolean
  follow: boolean
}

function slugifyCity(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/['']/g, "-")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

function villeSlugForPage(page: LocalPage): string | null {
  if (page.city) {
    const byCity = getLocalPageBySlug(slugifyCity(page.city))
    if (byCity?.type === "ville") return byCity.slug
  }
  return null
}

function deptPath(page: LocalPage) {
  return `/location-benne/${page.departementSlug}`
}

function proGeoPath(page: LocalPage) {
  const ville = villeSlugForPage(page)
  const slug = ville ?? page.departementSlug
  return `/professionnels/location-benne/${slug}`
}

/** Variantes trop proches de la page ville : non indexées, canonique vers la ville ou le département. */
const LOW_INTENT_PREFIXES = new Set(["pas-cher", "urgence", "benne-10m3", "deblais"])

/**
 * Règles anti-cannibalisation sur le tree particulier `/location-benne/*`.
 */
export function resolveParticulierLocalIndexing(page: LocalPage): LocalIndexing {
  const self = `/location-benne/${page.slug}`

  if (page.type !== "longtail") {
    return { canonicalPath: self, index: true, follow: true }
  }

  const prefix = getLongtailSlugPrefix(page.slug)

  if (prefix && LOW_INTENT_PREFIXES.has(prefix)) {
    const ville = villeSlugForPage(page)
    return {
      canonicalPath: ville ? `/location-benne/${ville}` : deptPath(page),
      index: false,
      follow: true,
    }
  }

  if (prefix === "particulier") {
    const ville = villeSlugForPage(page)
    return {
      canonicalPath: ville ? `/location-benne/${ville}` : deptPath(page),
      index: false,
      follow: true,
    }
  }

  if (prefix === "professionnel") {
    return {
      canonicalPath: proGeoPath(page),
      index: false,
      follow: true,
    }
  }

  return { canonicalPath: self, index: true, follow: true }
}

export function shouldIncludeParticulierLocalInSitemap(page: LocalPage): boolean {
  return resolveParticulierLocalIndexing(page).index
}

/** Slugs indexables côté particulier (déduit de l’inventaire). */
export function filterParticulierSitemapSlugs(slugs: string[]): string[] {
  return slugs.filter((slug) => {
    const page = getLocalPageBySlug(slug)
    return page ? shouldIncludeParticulierLocalInSitemap(page) : false
  })
}