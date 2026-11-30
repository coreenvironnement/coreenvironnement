import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { VitrineJsonLd } from "@/components/seo/vitrine-json-ld"
import { VitrineProfessionnelsHome } from "@/components/vitrine/vitrine-professionnels-home"
import {
  buildProLocalDescription,
  buildProLocalSeoVariant,
  buildProLocalTitle,
  getProGeoLocalSlugs,
} from "@/lib/seo/pro-local-copy"
import { getLocalPageBySlug } from "@/lib/seo/local-pages"
import {
  getShareOpenGraphImages,
  getShareTwitterImages,
} from "@/lib/seo/share-metadata"
import { SEO_BRAND_NAME, withBrandTitle } from "@/lib/seo/page-title"
import { getSiteUrl } from "@/lib/seo/site-url"

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getProGeoLocalSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const page = getLocalPageBySlug(slug)
  if (!page || (page.type !== "departement" && page.type !== "ville")) return {}

  const siteUrl = getSiteUrl()
  const variant = buildProLocalSeoVariant(page)
  const canonical = `${siteUrl}${variant.canonicalPath ?? `/professionnels/location-benne/${slug}`}`
  const pageTitle = withBrandTitle(buildProLocalTitle(page))
  const description = buildProLocalDescription(page)

  return {
    title: { absolute: pageTitle },
    description,
    alternates: { canonical },
    openGraph: {
      title: pageTitle,
      description,
      url: canonical,
      siteName: SEO_BRAND_NAME,
      locale: "fr_FR",
      type: "website",
      images: getShareOpenGraphImages(),
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: getShareTwitterImages(),
    },
    robots: { index: true, follow: true },
  }
}

export default async function ProfessionnelsLocationBennePage({ params }: PageProps) {
  const { slug } = await params
  const page = getLocalPageBySlug(slug)

  if (!page || (page.type !== "departement" && page.type !== "ville")) {
    notFound()
  }

  return (
    <>
      <VitrineJsonLd
        localPage={page}
        pagePath={`/professionnels/location-benne/${page.slug}`}
        faqSource="professionnels"
        description={buildProLocalDescription(page)}
        includeAggregateRating={false}
      />
      <VitrineProfessionnelsHome localSeoData={page} />
    </>
  )
}