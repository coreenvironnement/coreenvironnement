import { SITE_GOOGLE_RATING, SITE_ORG_NAME } from "@/lib/site"

/** « 4,9/5 Google » pour les metas. */
export const SEO_RATING_LABEL = `${String(SITE_GOOGLE_RATING).replace(".", ",")}/5 Google`

/** Marque officielle (SEO, Open Graph, JSON-LD) — alignée sur SITE_ORG_NAME. */
export const SEO_BRAND_NAME = SITE_ORG_NAME

/** Largeur au-delà de laquelle Google tronque généralement le title. */
export const SEO_TITLE_MAX = 60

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
