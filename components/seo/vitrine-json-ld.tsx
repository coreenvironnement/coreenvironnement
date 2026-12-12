import {
  faq,
  particulierFaq,
  professionnelsFaqModalitesPaiement,
} from "@/lib/cdc/contenu-vitrine"
import { buildLocalBreadcrumbs } from "@/lib/seo/breadcrumbs"
import {
  buildSchemaAreaServed,
  buildSchemaOffer,
  buildServiceAreaHint,
  ENTITY_DIRECT_SUMMARY,
  getCoreOrganizationId,
  schemaAudienceFromFaqSource,
} from "@/lib/seo/core-facts"
import { resolveGoogleMapsUrl } from "@/lib/seo/department-google-maps"
import { DEFAULT_VARIANT } from "@/lib/seo/landing-variants"
import { buildLocalDescription } from "@/lib/seo/local-copy"
import type { LocalPage } from "@/lib/seo/local-pages"
import { SEO_BRAND_NAME } from "@/lib/seo/page-title"
import { getSiteUrl } from "@/lib/seo/site-url"
import {
  SITE_PHONE_DISPLAY,
  SITE_PHONE_HREF,
  SITE_SOCIAL_FACEBOOK_URL,
  SITE_SOCIAL_INSTAGRAM_URL,
  SITE_SOCIAL_LINKEDIN_URL,
} from "@/lib/site"

const PROFESSIONNELS_PAYMENT_QUESTION = "Quelles sont les modalités de paiement ?"

export type VitrineFaqSource = "general" | "particulier" | "professionnels" | "none"

function faqAnswerText(item: { r: string; linkLabel?: string; linkHref?: string }) {
  if (item.linkLabel && item.linkHref) {
    return `${item.r} ${item.linkLabel} : ${item.linkHref}`
  }
  return item.r
}

function buildGeneralFaqSchema() {
  const mainEntity = faq.flatMap((section) =>
    section.questions.map((item) => ({
      "@type": "Question" as const,
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer" as const,
        text: item.r,
      },
    })),
  )

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity,
  }
}

function buildParticulierFaqSchema() {
  const mainEntity = particulierFaq.map((item) => ({
    "@type": "Question" as const,
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer" as const,
      text: faqAnswerText(item),
    },
  }))

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity,
  }
}

function buildProfessionnelsFaqSchema() {
  const mainEntity = faq.flatMap((section) =>
    section.questions.map((item) => {
      const answer =
        item.q === PROFESSIONNELS_PAYMENT_QUESTION
          ? professionnelsFaqModalitesPaiement
          : item.r
      return {
        "@type": "Question" as const,
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer" as const,
          text: answer,
        },
      }
    }),
  )

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity,
  }
}

function buildFaqSchema(source: VitrineFaqSource) {
  if (source === "none") return null
  if (source === "particulier") return buildParticulierFaqSchema()
  if (source === "professionnels") return buildProfessionnelsFaqSchema()
  return buildGeneralFaqSchema()
}

export type VitrineFaqSchemaItem = { q: string; r: string }

function buildCustomFaqSchema(items: readonly VitrineFaqSchemaItem[]) {
  if (items.length === 0) return null
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question" as const,
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer" as const,
        text: item.r,
      },
    })),
  }
}

function buildBreadcrumbListSchema(siteUrl: string, localPage?: LocalPage) {
  if (!localPage) return null

  const items = buildLocalBreadcrumbs(localPage)

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: item.href.startsWith("http")
        ? item.href
        : `${siteUrl}${item.href === "/" ? "" : item.href}`,
    })),
  }
}

function localPlaceLabel(localPage?: LocalPage): string | undefined {
  if (!localPage) return undefined
  return localPage.city ?? localPage.nom
}

function buildOrganizationSchema(
  siteUrl: string,
  options: {
    localPage?: LocalPage
    description?: string
    schemaAudience: ReturnType<typeof schemaAudienceFromFaqSource>
  },
) {
  const { localPage, description, schemaAudience } = options
  const orgId = getCoreOrganizationId(siteUrl)
  const place = localPlaceLabel(localPage)
  const pageDescription =
    description ??
    (localPage ? buildLocalDescription(localPage) : DEFAULT_VARIANT.description)
  const businessDescription = pageDescription.startsWith(ENTITY_DIRECT_SUMMARY)
    ? pageDescription
    : `${ENTITY_DIRECT_SUMMARY} ${pageDescription}`

  const offer = buildSchemaOffer(schemaAudience)
  if (place) {
    offer.itemOffered.description = `${offer.itemOffered.description} ${buildServiceAreaHint(place)}`
  }

  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "@id": orgId,
    name: SEO_BRAND_NAME,
    url: siteUrl,
    telephone: SITE_PHONE_HREF.replace("tel:", ""),
    description: businessDescription,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Villepinte",
      postalCode: "93420",
      addressRegion: "Île-de-France",
      addressCountry: "FR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 48.962,
      longitude: 2.533,
    },
    hasMap: resolveGoogleMapsUrl(localPage),
    sameAs: [
      SITE_SOCIAL_LINKEDIN_URL,
      SITE_SOCIAL_INSTAGRAM_URL,
      SITE_SOCIAL_FACEBOOK_URL,
    ],
    areaServed: buildSchemaAreaServed(),
    priceRange: "€€",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: SITE_PHONE_DISPLAY,
      contactType: "customer service",
      areaServed: "FR",
      availableLanguage: "French",
    },
    makesOffer: offer,
  }
}

function buildWebSiteSchema(
  siteUrl: string,
  websiteName: string,
  description: string,
  organizationId: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: websiteName,
    description,
    inLanguage: "fr-FR",
    publisher: { "@id": organizationId },
  }
}

const DEFAULT_WEBSITE_NAME = SEO_BRAND_NAME

export function VitrineJsonLd({
  localPage,
  faqSource = "general",
  faqItems,
  websiteName = DEFAULT_WEBSITE_NAME,
  description,
}: {
  localPage?: LocalPage
  /** Conservé pour compatibilité des pages ; l’entité schema reste unique (#organization). */
  pagePath?: string
  faqSource?: VitrineFaqSource
  /** FAQ visible sur la page : prioritaire sur faqSource pour le schéma FAQPage. */
  faqItems?: readonly VitrineFaqSchemaItem[]
  websiteName?: string
  description?: string
} = {}) {
  const siteUrl = getSiteUrl()
  const organizationId = getCoreOrganizationId(siteUrl)
  const resolvedDescription =
    description ??
    (localPage ? buildLocalDescription(localPage) : DEFAULT_VARIANT.description)
  const schemaAudience = schemaAudienceFromFaqSource(faqSource)

  const faqSchema = faqItems?.length
    ? buildCustomFaqSchema(faqItems)
    : buildFaqSchema(faqSource)

  const schemas = [
    buildWebSiteSchema(siteUrl, websiteName, resolvedDescription, organizationId),
    buildOrganizationSchema(siteUrl, {
      localPage,
      description: resolvedDescription,
      schemaAudience,
    }),
    faqSchema,
    buildBreadcrumbListSchema(siteUrl, localPage),
  ].filter((schema): schema is NonNullable<typeof schema> => schema !== null)

  return (
    <>
      {schemas.map((schema, index) => {
        const typeLabel = Array.isArray(schema["@type"])
          ? schema["@type"].join("-")
          : String(schema["@type"])
        return (
          <script
            key={`${typeLabel}-${index}`}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        )
      })}
    </>
  )
}