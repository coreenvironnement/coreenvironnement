import type { Metadata } from "next"

import { VitrineJsonLd } from "@/components/seo/vitrine-json-ld"
import { VitrineLocationBenneIdfGuide } from "@/components/vitrine/vitrine-location-benne-idf-guide"
import {
  LOCATION_BENNE_IDF_FAQ,
  LOCATION_BENNE_IDF_META_DESCRIPTION,
  LOCATION_BENNE_IDF_META_TITLE,
} from "@/lib/seo/location-benne-idf-guide-content"
import { SEO_BRAND_NAME, withBrandTitle } from "@/lib/seo/page-title"
import {
  getShareOpenGraphImages,
  getShareTwitterImages,
} from "@/lib/seo/share-metadata"
import { getSiteUrl } from "@/lib/seo/site-url"
const CANONICAL_PATH = "/location-benne-ile-de-france"
const PAGE_TITLE = withBrandTitle(LOCATION_BENNE_IDF_META_TITLE)

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: LOCATION_BENNE_IDF_META_DESCRIPTION,
  alternates: { canonical: `${getSiteUrl()}${CANONICAL_PATH}` },
  openGraph: {
    title: PAGE_TITLE,
    description: LOCATION_BENNE_IDF_META_DESCRIPTION,
    url: `${getSiteUrl()}${CANONICAL_PATH}`,
    siteName: SEO_BRAND_NAME,
    locale: "fr_FR",
    type: "article",
    images: getShareOpenGraphImages(),
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: LOCATION_BENNE_IDF_META_DESCRIPTION,
    images: getShareTwitterImages(),
  },
  robots: { index: true, follow: true },
}

export default function LocationBenneIleDeFranceGuidePage() {
  return (
    <>
      <VitrineJsonLd
        faqSource="none"
        faqItems={LOCATION_BENNE_IDF_FAQ}
        description={LOCATION_BENNE_IDF_META_DESCRIPTION}
      />
      <VitrineLocationBenneIdfGuide />
    </>
  )
}