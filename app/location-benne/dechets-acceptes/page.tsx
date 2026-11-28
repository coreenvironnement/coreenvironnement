import type { Metadata } from "next"

import { VitrineJsonLd } from "@/components/seo/vitrine-json-ld"
import { VitrineDechetsAcceptesGuide } from "@/components/vitrine/vitrine-dechets-acceptes-guide"
import { SEO_BRAND_NAME, withBrandTitle } from "@/lib/seo/page-title"
import {
  getShareOpenGraphImages,
  getShareTwitterImages,
} from "@/lib/seo/share-metadata"
import { getSiteUrl } from "@/lib/seo/site-url"
import {
  DECHETS_ACCEPTES_GUIDE_DESCRIPTION,
  DECHETS_ACCEPTES_GUIDE_TITLE,
} from "@/lib/seo/dechets-acceptes-guide-content"

const CANONICAL_PATH = "/location-benne/dechets-acceptes"
const PAGE_TITLE = withBrandTitle(DECHETS_ACCEPTES_GUIDE_TITLE)

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: DECHETS_ACCEPTES_GUIDE_DESCRIPTION,
  alternates: {
    canonical: `${getSiteUrl()}${CANONICAL_PATH}`,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: DECHETS_ACCEPTES_GUIDE_DESCRIPTION,
    url: `${getSiteUrl()}${CANONICAL_PATH}`,
    siteName: SEO_BRAND_NAME,
    locale: "fr_FR",
    type: "article",
    images: getShareOpenGraphImages(),
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: DECHETS_ACCEPTES_GUIDE_DESCRIPTION,
    images: getShareTwitterImages(),
  },
  robots: { index: true, follow: true },
}

export default function DechetsAcceptesGuidePage() {
  return (
    <>
      <VitrineJsonLd
        faqSource="none"
        description={DECHETS_ACCEPTES_GUIDE_DESCRIPTION}
        includeAggregateRating={false}
      />
      <VitrineDechetsAcceptesGuide />
    </>
  )
}