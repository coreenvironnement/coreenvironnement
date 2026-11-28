import { SITE_ORG_NAME, SITE_PHONE_DISPLAY, SITE_PHONE_HREF } from "@/lib/site"

/** Titre document sans suffixe marque (voir withBrandTitle). */
export const VOLUME_GUIDE_TITLE = "Quel volume de benne choisir ? Guide m³"

export const VOLUME_GUIDE_DESCRIPTION =
  "Estimez votre volume de déchets en m³, comparez les bennes et comprenez le rôle du poids avant de consulter votre tarif en Île-de-France."

export const VOLUME_GUIDE_INTRO =
  `Vous préparez des travaux ou un débarras ? Pour choisir votre benne, deux éléments comptent : la place occupée par vos déchets et leur poids. Voici des repères simples pour estimer votre volume et comparer les offres de ${SITE_ORG_NAME} en Île-de-France.`

export const VOLUME_GUIDE_TOC = [
  {
    href: "#volume-et-poids",
    label: "Comprendre le volume et le poids",
  },
  {
    href: "#estimer-volume",
    label: "Estimer mon volume de déchets",
  },
  {
    href: "#choisir-dechets",
    label: "Choisir selon mes déchets",
  },
  {
    href: "#exemples-tarifs",
    label: "Comparer les exemples de tarifs",
  },
  {
    href: "#consulter-offres",
    label: "Consulter les offres disponibles",
  },
] as const

export const VOLUME_GUIDE_PRICING_ROWS = [
  {
    offre: "8 m³ · gravats propres",
    priceTtc: "396 €",
    priceHt: "330 €",
  },
  {
    offre: "10 m³ · gravats propres",
    priceTtc: "432 €",
    priceHt: "360 €",
  },
  {
    offre: "8 m³ · mélange DND",
    priceTtc: "528 €",
    priceHt: "440 €",
  },
  {
    offre: "10 m³ · mélange DND",
    priceTtc: "636 €",
    priceHt: "530 €",
  },
] as const

export const VOLUME_GUIDE_ESTIMATEUR_HREF =
  "https://core-environnement.fr/blog#estimer-volume"
export const VOLUME_GUIDE_ORDER_CTA_HREF = "https://core-environnement.fr/#parcours"
export const VOLUME_GUIDE_COMMUNES_HREF = "https://core-environnement.fr/location-benne"
export const VOLUME_GUIDE_PHONE_DISPLAY = SITE_PHONE_DISPLAY
export const VOLUME_GUIDE_PHONE_HREF = SITE_PHONE_HREF
