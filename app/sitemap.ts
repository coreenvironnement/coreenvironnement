import type { MetadataRoute } from "next"

import { getAllLocalPageSlugs, getLocalPageBySlug } from "@/lib/seo/local-pages"
import { getSiteUrl } from "@/lib/seo/site-url"

/**
 * Pas de lastModified global : évite des dates identiques trompeuses à chaque build.
 * Ajouter lastModified au cas par cas quand une date de révision contenu est connue.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl()

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: base,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${base}/location-benne`,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${base}/location-benne/volume`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${base}/location-benne/dechets-acceptes`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${base}/blog`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/blog/prix-location-benne`,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    // /pro : parcours compte / onboarding - retiré du sitemap (toujours crawlable, pas de noindex).
    {
      url: `${base}/professionnels`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${base}/contactez-nous`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${base}/politique-confidentialite`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${base}/cgv`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ]

  const localPages: MetadataRoute.Sitemap = getAllLocalPageSlugs().map((slug) => {
    const page = getLocalPageBySlug(slug)
    return {
      url: `${base}/location-benne/${slug}`,
      changeFrequency: "monthly" as const,
      priority:
        page?.type === "departement" ? 0.9 : page?.type === "longtail" ? 0.65 : 0.7,
    }
  })

  return [...staticPages, ...localPages]
}
