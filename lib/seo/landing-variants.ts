import { SEO_RATING_LABEL } from "@/lib/seo/page-title"
import { particulierEntryPriceLabel, proEntryPriceLabel } from "@/lib/seo/pricing-snapshot"

export type SeoIntent = "default"

export type SeoLink = {
  href: string
  label: string
}

export type SeoVariant = {
  intent: SeoIntent
  title: string
  description: string
  h1Line1: string
  h1Line2: string
  intro: string
  chipLabel: string
  canonicalPath?: string
  relatedCityLinks?: SeoLink[]
  departementLink?: SeoLink
}

/** Contenu homepage - source unique. Aucune variante commerciale. */
export const DEFAULT_VARIANT: SeoVariant = {
  intent: "default",
  title: "Location de benne en Île-de-France",
  description: `Benne livrée sous 24 h en Île-de-France. Forfait tout compris ${particulierEntryPriceLabel()}, ${SEO_RATING_LABEL}. Tarif selon votre adresse, réservation en 2 min.`,
  h1Line1: "Louez votre benne en Île-de-France",
  h1Line2: "",
  intro:
    "Un forfait tout inclus pensé pour les particuliers : travaux, débarras ou jardin, réservez en ligne et faites-vous livrer dès demain.",
  chipLabel: "Gestion des déchets · Île-de-France",
}

export const HOME_GEO_TOKEN = "Île-de-France"
export const HOME_GEO_PHRASE = "en Île-de-France"

export function parseSeoIntent(_raw?: string): SeoIntent {
  return "default"
}

export function getSeoVariant(_intent?: SeoIntent): SeoVariant {
  return DEFAULT_VARIANT
}

export function getDefaultSeoVariant(): SeoVariant {
  return DEFAULT_VARIANT
}

/** Hero page /professionnels (H1 distinct de l’accueil particulier). */
export const PROFESSIONNELS_HERO_VARIANT: SeoVariant = {
  intent: "default",
  title: `Location de benne pro Île-de-France ${proEntryPriceLabel()}`,
  description: `Bennes pour chantiers en Île-de-France ${proEntryPriceLabel()} : tarifs en ligne, livraison sous 24 h, BSD et factures dans votre espace pro.`,
  h1Line1: "Location de benne pour vos chantiers en Île-de-France",
  h1Line2: "",
  intro:
    "Chantiers, artisans, industriels : réservez votre contenant en 2 minutes et pilotez vos rotations, enlèvements et documents réglementaires depuis votre espace pro.",
  chipLabel: "Professionnels · Île-de-France",
  canonicalPath: "/professionnels",
}
