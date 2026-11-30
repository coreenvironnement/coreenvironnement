import type { LocalPage } from "@/lib/seo/local-copy"
import { SITE_GOOGLE_MAPS_URL } from "@/lib/site"

/** Fiche Google Maps par hub département (slug page locale). */
const DEPARTMENT_GOOGLE_MAPS_URL: Partial<Record<string, string>> = {
  "78-yvelines": "https://maps.app.goo.gl/XhnL6SNTUJMniEg88",
  "93-seine-saint-denis":
    "https://maps.app.goo.gl/eTnDJkTUkWqETu1c6",
}

export function resolveGoogleMapsUrl(localPage?: LocalPage): string {
  if (!localPage) return SITE_GOOGLE_MAPS_URL
  return (
    DEPARTMENT_GOOGLE_MAPS_URL[localPage.departementSlug] ?? SITE_GOOGLE_MAPS_URL
  )
}