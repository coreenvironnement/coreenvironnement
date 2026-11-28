import type { SeoLink } from "@/lib/seo/landing-variants"
import type { LocalPage } from "@/lib/seo/local-copy"
import { getLocalPageBySlug } from "@/lib/seo/local-pages"
import { LONGTAIL_PAGES } from "@/lib/seo/longtail-pages"

/** Maillage prestations géo — gravats, DIB, enlèvement, chantier, déblais. */
export const PRESTATION_MESH_PREFIXES = [
  "gravats",
  "dib",
  "enlevement-gravats",
  "chantier",
  "deblais",
] as const

export type PrestationMeshPrefix = (typeof PRESTATION_MESH_PREFIXES)[number]

const MESH_LONGTAILS = LONGTAIL_PAGES.filter((p) =>
  PRESTATION_MESH_PREFIXES.some(
    (prefix) => p.slug === prefix || p.slug.startsWith(`${prefix}-`),
  ),
)

function longtailExists(slug: string): boolean {
  const page = getLocalPageBySlug(slug)
  return page?.type === "longtail"
}

function labelForPrefix(
  prefix: PrestationMeshPrefix,
  geo: { kind: "ville"; name: string } | { kind: "dept"; nom: string; code: string },
): string {
  switch (prefix) {
    case "gravats":
      return geo.kind === "ville"
        ? `Benne gravats à ${geo.name}`
        : `Benne gravats en ${geo.nom} (${geo.code})`
    case "dib":
      return geo.kind === "ville"
        ? `Benne DIB à ${geo.name}`
        : `Benne DIB en ${geo.nom} (${geo.code})`
    case "enlevement-gravats":
      return geo.kind === "ville"
        ? `Enlèvement gravats à ${geo.name}`
        : `Enlèvement gravats en ${geo.nom} (${geo.code})`
    case "chantier":
      return geo.kind === "ville"
        ? `Benne chantier à ${geo.name}`
        : `Benne chantier en ${geo.nom} (${geo.code})`
    case "deblais":
      return geo.kind === "ville"
        ? `Benne déblais à ${geo.name}`
        : `Benne déblais en ${geo.nom} (${geo.code})`
    default:
      return ""
  }
}

function linkForSlug(
  slug: string,
  prefix: PrestationMeshPrefix,
  geo: Parameters<typeof labelForPrefix>[1],
): SeoLink | null {
  if (!longtailExists(slug)) return null
  return {
    href: `/location-benne/${slug}`,
    label: labelForPrefix(prefix, geo),
  }
}

export function getPrestationMeshLinksForCityPage(page: LocalPage): SeoLink[] {
  if (page.type !== "ville") return []

  const cityName = page.city ?? page.nom
  const geo = { kind: "ville" as const, name: cityName }
  const links: SeoLink[] = []

  for (const prefix of PRESTATION_MESH_PREFIXES) {
    const slug = `${prefix}-${page.slug}`
    const link = linkForSlug(slug, prefix, geo)
    if (link) links.push(link)
  }

  return links
}

export function getPrestationMeshLinksForDepartmentPage(page: LocalPage): SeoLink[] {
  if (page.type !== "departement") return []

  const geo = {
    kind: "dept" as const,
    nom: page.departementNom,
    code: page.departementCode,
  }
  const links: SeoLink[] = []

  for (const prefix of PRESTATION_MESH_PREFIXES) {
    const slug = `${prefix}-${page.slug}`
    const link = linkForSlug(slug, prefix, geo)
    if (link) links.push(link)
  }

  return links
}

export function getPrestationMeshInventory(): Array<{
  longtailSlug: string
  intent: PrestationMeshPrefix
  city: string | null
  departementSlug: string
}> {
  return MESH_LONGTAILS.map((p) => {
    const intent =
      PRESTATION_MESH_PREFIXES.find((prefix) => p.slug.startsWith(`${prefix}-`)) ??
      "gravats"
    return {
      longtailSlug: p.slug,
      intent,
      city: p.city ?? null,
      departementSlug: p.departementSlug,
    }
  })
}