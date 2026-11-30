/**
 * Contrôle des titles / meta descriptions des pages indexables.
 * Usage : npx tsx scripts/check-seo-meta.ts
 */
import { getDepartmentGuideMeta } from "../lib/seo/department-guides"
import { DEFAULT_VARIANT, PROFESSIONNELS_HERO_VARIANT } from "../lib/seo/landing-variants"
import { resolveParticulierLocalIndexing } from "../lib/seo/local-canonical"
import { buildLocalDescription, buildLocalTitle } from "../lib/seo/local-copy"
import { getAllLocalPageSlugs, getLocalPageBySlug } from "../lib/seo/local-pages"
import { SEO_TITLE_MAX } from "../lib/seo/page-title"
import { particulierEntryPriceLabel } from "../lib/seo/pricing-snapshot"
import {
  buildProLocalDescription,
  buildProLocalTitle,
  getProGeoLocalSlugs,
} from "../lib/seo/pro-local-copy"

type Audience = "particulier" | "pro"
type Entry = { path: string; title: string; description: string; audience: Audience }

const DESC_MIN = 120
const DESC_MAX = 160

const entries: Entry[] = [
  {
    path: "/",
    title: `Location de benne Île-de-France ${particulierEntryPriceLabel()}`,
    description: DEFAULT_VARIANT.description,
    audience: "particulier",
  },
  {
    path: "/professionnels",
    title: PROFESSIONNELS_HERO_VARIANT.title,
    description: PROFESSIONNELS_HERO_VARIANT.description,
    audience: "pro",
  },
]

for (const slug of getAllLocalPageSlugs()) {
  const page = getLocalPageBySlug(slug)
  if (!page || !resolveParticulierLocalIndexing(page).index) continue
  const guide = getDepartmentGuideMeta(page)
  entries.push({
    path: `/location-benne/${slug}`,
    title: guide?.title ?? buildLocalTitle(page),
    description: guide?.description ?? buildLocalDescription(page),
    audience: "particulier",
  })
}

for (const slug of getProGeoLocalSlugs()) {
  const page = getLocalPageBySlug(slug)
  if (!page) continue
  entries.push({
    path: `/professionnels/location-benne/${slug}`,
    title: buildProLocalTitle(page),
    description: buildProLocalDescription(page),
    audience: "pro",
  })
}

const errors: string[] = []
const warnings: string[] = []

for (const e of entries) {
  if (e.title.length > SEO_TITLE_MAX) {
    warnings.push(`title ${e.title.length} car. ${e.path} : ${e.title}`)
  }
  if (e.description.length < DESC_MIN || e.description.length > DESC_MAX) {
    warnings.push(`meta ${e.description.length} car. ${e.path}`)
  }
  const text = `${e.title} ${e.description}`
  if (e.audience === "particulier" && /\bHT\b/.test(text)) {
    errors.push(`prix HT sur page particulier ${e.path}`)
  }
  if (e.audience === "pro" && /\bTTC\b/.test(text)) {
    errors.push(`prix TTC sur page pro ${e.path}`)
  }
  if (/\b330 €(?! HT)/.test(text)) {
    errors.push(`prix 330 € sans mention HT ${e.path}`)
  }
}

function findDuplicates(key: "title" | "description") {
  const seen = new Map<string, string>()
  for (const e of entries) {
    const prev = seen.get(e[key])
    if (prev) errors.push(`${key} en doublon : ${prev} et ${e.path}`)
    else seen.set(e[key], e.path)
  }
}
findDuplicates("title")
findDuplicates("description")

console.log(`${entries.length} pages indexables contrôlées`)
if (warnings.length) {
  console.log(`\n${warnings.length} avertissement(s) de longueur :`)
  for (const w of warnings) console.log(`  - ${w}`)
}
if (errors.length) {
  console.error(`\n${errors.length} erreur(s) :`)
  for (const err of errors) console.error(`  - ${err}`)
  process.exit(1)
}
console.log("\nOK : aucune erreur de cohérence ni de doublon")
