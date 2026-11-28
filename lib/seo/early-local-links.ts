import { particulierAccueil } from "@/lib/cdc/contenu-vitrine"
import type { SeoLink } from "@/lib/seo/landing-variants"
import type { LocalPage } from "@/lib/seo/local-copy"
import {
  getCityPagesForDepartement,
  getFeaturedCityPagesForDepartement,
} from "@/lib/seo/local-pages"

/** Départements desservis — accueil particulier (source CDC). */
export const HOME_EARLY_LOCAL_SECTOR_LINKS: SeoLink[] =
  particulierAccueil.idfCommunes.departements.map(({ slug, label }) => ({
    href: `/location-benne/${slug}`,
    label,
  }))

export const HOME_EARLY_ALL_COMMUNES_LINK: SeoLink = {
  href: "/location-benne",
  label: "Voir toutes les communes desservies",
}

/** Ancre estimateur (section conseils sur /blog ou pages locales). */
export const HOME_VOLUME_ESTIMATOR_HASH = "estimer-volume"

export const BLOG_VOLUME_ESTIMATOR_HREF = `/blog#${HOME_VOLUME_ESTIMATOR_HASH}`

export const HOME_EARLY_VOLUME_ESTIMATE_LINK: SeoLink = {
  href: BLOG_VOLUME_ESTIMATOR_HREF,
  label: "Estimer mon volume",
}

export const HOME_EARLY_VOLUME_GUIDE_LINK: SeoLink = {
  href: "/location-benne/volume",
  label: "Voir le guide des volumes",
}

export const HOME_EARLY_DECHETS_GUIDE_LINK: SeoLink = {
  href: "/location-benne/dechets-acceptes",
  label: "Déchets acceptés",
}

/** Liste plate - hub /location-benne (filtre « toutes les communes » côté UI). */
export const HOME_EARLY_LOCAL_LINKS: SeoLink[] = [
  ...HOME_EARLY_LOCAL_SECTOR_LINKS,
  HOME_EARLY_ALL_COMMUNES_LINK,
  {
    href: BLOG_VOLUME_ESTIMATOR_HREF,
    label: "Je ne sais pas quelle benne choisir",
  },
]

export function getEarlyLocalLinksForPage(page: LocalPage): SeoLink[] {
  const links: SeoLink[] = [
    { href: "/location-benne", label: "Index communes IDF" },
    {
      href: `/location-benne/${page.departementSlug}`,
      label: `Benne ${page.departementNom}`,
    },
    { href: "/location-benne/volume", label: "Guide volumes" },
  ]

  const featured = getFeaturedCityPagesForDepartement(page.departementSlug)
  for (const city of featured) {
    if (page.type === "ville" && city.slug === page.slug) continue
    if (links.some((l) => l.href === `/location-benne/${city.slug}`)) continue
    links.push({
      href: `/location-benne/${city.slug}`,
      label: city.nom,
    })
    if (links.length >= 8) break
  }

  if (page.type === "longtail" && page.city) {
    const parent = getCityPagesForDepartement(page.departementSlug).find(
      (city) => city.nom === page.city
    )
    if (parent) {
      links.splice(2, 0, {
        href: `/location-benne/${parent.slug}`,
        label: `Location benne ${parent.nom}`,
      })
    }
  }

  return links
}
