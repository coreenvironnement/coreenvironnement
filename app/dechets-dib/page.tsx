import type { Metadata } from "next"

import { VitrineJsonLd } from "@/components/seo/vitrine-json-ld"
import { VitrineDechetsDibGuide } from "@/components/vitrine/vitrine-dechets-dib-guide"
import {
  DECHETS_DIB_FAQ,
  DECHETS_DIB_META_DESCRIPTION,
  DECHETS_DIB_META_TITLE,
} from "@/lib/seo/dechets-dib-guide-content"
import { SEO_BRAND_NAME, withBrandTitle } from "@/lib/seo/page-title"
import {
  getShareOpenGraphImages,
  getShareTwitterImages,
} from "@/lib/seo/share-metadata"
import { getSiteUrl } from "@/lib/seo/site-url"

const CANONICAL_PATH = "/dechets-dib"
const PAGE_TITLE = withBrandTitle(DECHETS_DIB_META_TITLE)

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: DECHETS_DIB_META_DESCRIPTION,
  alternates: { canonical: `${getSiteUrl()}${CANONICAL_PATH}` },
  openGraph: {
    title: PAGE_TITLE,
    description: DECHETS_DIB_META_DESCRIPTION,
    url: `${getSiteUrl()}${CANONICAL_PATH}`,
    siteName: SEO_BRAND_NAME,
    locale: "fr_FR",
    type: "article",
    images: getShareOpenGraphImages(),
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: DECHETS_DIB_META_DESCRIPTION,
    images: getShareTwitterImages(),
  },
  robots: { index: true, follow: true },
}

export default function DechetsDibGuidePage() {
  return (
    <>
      <VitrineJsonLd
        faqSource="none"
        faqItems={DECHETS_DIB_FAQ}
        description={DECHETS_DIB_META_DESCRIPTION}
      />
      <VitrineDechetsDibGuide />
    </>
  )
}