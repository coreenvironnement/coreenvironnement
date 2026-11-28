import type { Metadata } from "next"

import { VitrineJsonLd } from "@/components/seo/vitrine-json-ld"
import { VitrineVolumeGuide } from "@/components/vitrine/vitrine-volume-guide"
import { SEO_BRAND_NAME, withBrandTitle } from "@/lib/seo/page-title"
import {
  getShareOpenGraphImages,
  getShareTwitterImages,
} from "@/lib/seo/share-metadata"
import { getSiteUrl } from "@/lib/seo/site-url"
import {
  VOLUME_GUIDE_DESCRIPTION,
  VOLUME_GUIDE_TITLE,
} from "@/lib/seo/volume-guide-content"

const CANONICAL_PATH = "/location-benne/volume"
const PAGE_TITLE = withBrandTitle(VOLUME_GUIDE_TITLE)

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: VOLUME_GUIDE_DESCRIPTION,
  alternates: { canonical: `${getSiteUrl()}${CANONICAL_PATH}` },
  openGraph: {
    title: PAGE_TITLE,
    description: VOLUME_GUIDE_DESCRIPTION,
    url: `${getSiteUrl()}${CANONICAL_PATH}`,
    siteName: SEO_BRAND_NAME,
    locale: "fr_FR",
    type: "article",
    images: getShareOpenGraphImages(),
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: VOLUME_GUIDE_DESCRIPTION,
    images: getShareTwitterImages(),
  },
  robots: { index: true, follow: true },
}

export default function VolumeGuidePage() {
  return (
    <>
      <VitrineJsonLd
        faqSource="none"
        description={VOLUME_GUIDE_DESCRIPTION}
        includeAggregateRating={false}
      />
      <VitrineVolumeGuide />
    </>
  )
}