import { SITE_ORG_NAME } from "@/lib/site"

/** Marque officielle (SEO, Open Graph, JSON-LD) — alignée sur SITE_ORG_NAME. */
export const SEO_BRAND_NAME = SITE_ORG_NAME

const BRAND_SUFFIX = ` | ${SEO_BRAND_NAME}`

/** Suffixe layout Next (`%s | …`) — voir `app/layout.tsx`. */
export const SEO_TITLE_TEMPLATE = `%s${BRAND_SUFFIX}`

/**
 * Titres indexables : Google tronque souvent vers ~60 caractères visibles.
 * Les guides départementaux gardent « dès 330 € » ; les fiches ville restent sans € (volontaire).
 */
export function withBrandTitle(title: string): string {
  const trimmed = title.trim()
  if (trimmed.endsWith(BRAND_SUFFIX)) return trimmed
  return `${trimmed}${BRAND_SUFFIX}`
}
