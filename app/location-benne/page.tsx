import type { Metadata } from "next"

import { VitrineJsonLd } from "@/components/seo/vitrine-json-ld"
import { VitrineHome } from "@/components/vitrine/vitrine-home"
import {
  getShareOpenGraphImages,
  getShareTwitterImages,
} from "@/lib/seo/share-metadata"
import { SEO_BRAND_NAME, withBrandTitle } from "@/lib/seo/page-title"
import { getSiteUrl } from "@/lib/seo/site-url"
import { SITE_ORG_NAME } from "@/lib/site"

const HUB_TITLE =
  "Location de benne Île-de-France, Oise et Eure-et-Loir · communes desservies"
const HUB_DESCRIPTION = `Dès 330 € HT, tarif selon adresse et déchet, commande en 2 minutes. Île-de-France, Oise (60) et Eure-et-Loir (28) : commande en ligne ${SITE_ORG_NAME}.`

export const metadata: Metadata = {
  title: { absolute: withBrandTitle(HUB_TITLE) },
  description: HUB_DESCRIPTION,
  alternates: { canonical: `${getSiteUrl()}/location-benne` },
  openGraph: {
    title: withBrandTitle(HUB_TITLE),
    description: HUB_DESCRIPTION,
    url: `${getSiteUrl()}/location-benne`,
    siteName: SEO_BRAND_NAME,
    locale: "fr_FR",
    type: "website",
    images: getShareOpenGraphImages(),
  },
  twitter: {
    card: "summary_large_image",
    title: withBrandTitle(HUB_TITLE),
    description: HUB_DESCRIPTION,
    images: getShareTwitterImages(),
  },
  robots: { index: true, follow: true },
}

export default function LocationBenneHubPage() {
  return (
    <>
      <VitrineJsonLd
        faqSource="particulier"
        description={HUB_DESCRIPTION}
        includeAggregateRating={false}
      />
      <VitrineHome
        hubPage
        seoVariant={{
          intent: "default",
          title: HUB_TITLE,
          description: HUB_DESCRIPTION,
          h1Line1: "Location de benne : Île-de-France, Oise et Eure-et-Loir",
          h1Line2: "Commande en ligne, tarif avant validation",
          intro:
            "Dès 330 € HT · tarif selon adresse et déchet · commande en 2 minutes · IDF, 60 et 28.",
          chipLabel: "Gestion des déchets · IDF · Oise · Eure-et-Loir",
          canonicalPath: "/location-benne",
        }}
      />
    </>
  )
}
