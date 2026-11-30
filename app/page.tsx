import type { Metadata } from "next"

import { VitrineJsonLd } from "@/components/seo/vitrine-json-ld"
import { VitrineHome } from "@/components/vitrine/vitrine-home"
import { parseOrderDemoParam } from "@/lib/order/dev-order-demo"
import {
  getShareOpenGraphImages,
  getShareTwitterImages,
} from "@/lib/seo/share-metadata"
import { DEFAULT_VARIANT } from "@/lib/seo/landing-variants"
import { SEO_BRAND_NAME, withBrandTitle } from "@/lib/seo/page-title"
import { particulierEntryPriceLabel } from "@/lib/seo/pricing-snapshot"
import { getSiteUrl } from "@/lib/seo/site-url"

/** Métadonnées document homepage uniquement (H1 / contenu visuel inchangés). */
const HOME_PAGE_TITLE_BASE = `Location de benne Île-de-France ${particulierEntryPriceLabel()}`
const HOME_PAGE_DOCUMENT_TITLE = withBrandTitle(HOME_PAGE_TITLE_BASE)
const HOME_PAGE_META_DESCRIPTION = DEFAULT_VARIANT.description

type PageProps = {
  searchParams: Promise<{
    order?: string
    intent?: string
    reprise?: string
    demo?: string
  }>
}

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = getSiteUrl()

  return {
    title: { absolute: HOME_PAGE_DOCUMENT_TITLE },
    description: HOME_PAGE_META_DESCRIPTION,
    alternates: {
      canonical: siteUrl,
    },
    openGraph: {
      title: HOME_PAGE_DOCUMENT_TITLE,
      description: HOME_PAGE_META_DESCRIPTION,
      url: siteUrl,
      siteName: SEO_BRAND_NAME,
      locale: "fr_FR",
      type: "website",
      images: getShareOpenGraphImages(),
    },
    twitter: {
      card: "summary_large_image",
      title: HOME_PAGE_DOCUMENT_TITLE,
      description: HOME_PAGE_META_DESCRIPTION,
      images: getShareTwitterImages(),
    },
    robots: {
      index: true,
      follow: true,
    },
  }
}

export default async function HomePage({ searchParams }: PageProps) {
  const { order: orderParam, reprise: repriseToken, demo: demoRaw } =
    await searchParams
  const orderDemo = parseOrderDemoParam(demoRaw)

  return (
    <>
      <VitrineJsonLd
        faqSource="particulier"
        websiteName={SEO_BRAND_NAME}
        description={HOME_PAGE_META_DESCRIPTION}
      />
      <VitrineHome
        orderParam={orderParam}
        repriseToken={repriseToken}
        orderDemo={orderDemo}
      />
    </>
  )
}
