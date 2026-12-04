import { readFileSync } from "node:fs"
import { join } from "node:path"

import { CORE_SERVICE_AREAS, getCoreFactsParticulier } from "../lib/seo/core-facts"
import {
  extractLlmsInternalPaths,
  isLlmsPathResolvable,
} from "../lib/seo/llms-content"
import { CONVERSATIONAL_BENCHMARK_100 } from "../lib/seo/semantic-coverage"
import { DEFAULT_VARIANT } from "../lib/seo/landing-variants"
import { getSiteUrl } from "../lib/seo/site-url"
import {
  buildLocalDescription,
  buildLocalH1,
  buildLocalTitle,
} from "../lib/seo/local-copy"
import { buildLongtailTitle } from "../lib/seo/longtail-seo"
import { resolveParticulierLocalIndexing } from "../lib/seo/local-canonical"
import { getLocalPageBySlug, getLocalPageCount } from "../lib/seo/local-pages"
import { getProGeoLocalSlugs } from "../lib/seo/pro-local-copy"
import { assertLocalSeoParity } from "../lib/seo/local-seo-parity"

const result = assertLocalSeoParity()
if (!result.ok) {
  console.error(result.errors.join("\n"))
  process.exit(1)
}

const meaux = getLocalPageBySlug("meaux")
if (!meaux) {
  console.error("meaux missing")
  process.exit(1)
}

const checks: Array<[string, boolean]> = [
  [
    "title meaux",
    buildLocalTitle(meaux) === "Location benne Meaux (77) dès 396 € TTC · 24 h",
  ],
  [
    "h1 meaux",
    buildLocalH1(meaux) === "Louez votre benne à Meaux",
  ],
  [
    "desc meaux",
    buildLocalDescription(meaux) ===
      "Benne livrée sous 24 h à Meaux. Tout compris dès 396 € TTC (livraison, enlèvement, traitement), 4,9/5 Google. Tarif immédiat en ligne.",
  ],
  ["intro homepage", DEFAULT_VARIANT.intro.length > 0],
]

const paris = getLocalPageBySlug("75-paris")
if (
  !paris ||
  buildLocalTitle(paris) !== "Location benne Paris (75) dès 396 € TTC · 24 h"
) {
  checks.push(["title paris dept", false])
}

const longtail = getLocalPageBySlug("enlevement-gravats-meaux")
if (
  !longtail ||
  buildLongtailTitle(longtail) !== "Enlèvement gravats Meaux · dès 396 € TTC"
) {
  checks.push(["longtail meaux title", false])
}

const particulierPoissy = getLocalPageBySlug("particulier-poissy")
if (
  !particulierPoissy ||
  resolveParticulierLocalIndexing(particulierPoissy).canonicalPath !==
    "/location-benne/poissy" ||
  resolveParticulierLocalIndexing(particulierPoissy).index !== false
) {
  checks.push(["canonical particulier-poissy", false])
}

const professionnelVersailles = getLocalPageBySlug("professionnel-versailles")
if (
  !professionnelVersailles ||
  resolveParticulierLocalIndexing(professionnelVersailles).canonicalPath !==
    "/professionnels/location-benne/versailles" ||
  resolveParticulierLocalIndexing(professionnelVersailles).index !== false
) {
  checks.push(["canonical professionnel-versailles", false])
}

const chartres = getLocalPageBySlug("chartres")
if (!chartres || chartres.departementCode !== "28") {
  checks.push(["ville chartres 28", false])
}

const gravatsChartres = getLocalPageBySlug("gravats-chartres")
if (!gravatsChartres || gravatsChartres.departementCode !== "28") {
  checks.push(["longtail gravats-chartres", false])
}

const proSlugs = getProGeoLocalSlugs()
if (
  !proSlugs.includes("28-eure-et-loir") ||
  !proSlugs.includes("chartres") ||
  !proSlugs.includes("60-oise")
) {
  checks.push(["pro geo slugs", false])
}

const count = getLocalPageCount()
if (count.villes < 330) {
  checks.push(["villes count 28/60", false])
}

const llmsPath = join(process.cwd(), "public", "llms.txt")
const llmsBody = readFileSync(llmsPath, "utf8")
const llmsHost = new URL(getSiteUrl()).host
checks.push(
  ["llms.txt host", llmsBody.includes(llmsHost)],
  ["llms.txt prix particulier", llmsBody.includes(getCoreFactsParticulier().entryPrice)],
  [
    "llms.txt dept codes",
    CORE_SERVICE_AREAS.every((a) => a.departementCode && llmsBody.includes(`(${a.departementCode})`)),
  ],
  ["llms.txt loueur direct", llmsBody.includes("loueur direct")],
  [
    "llms.txt dept pages",
    CORE_SERVICE_AREAS.every(
      (a) =>
        llmsBody.includes(`/location-benne/${a.slug}`) &&
        llmsBody.includes(`/professionnels/location-benne/${a.slug}`),
    ),
  ],
)

for (const path of extractLlmsInternalPaths(llmsBody)) {
  checks.push([`llms path ${path}`, isLlmsPathResolvable(path)])
}

checks.push(["benchmark ia 100", CONVERSATIONAL_BENCHMARK_100.length === 100])
checks.push([
  "llms semantic section",
  llmsBody.includes("Cartographie sémantique") &&
    llmsBody.includes("Réponses factuelles citables"),
])

for (const row of CONVERSATIONAL_BENCHMARK_100) {
  const path = row.expectedCanonicalPath.split("#")[0]
  if (path.startsWith("/location-benne/") || path.startsWith("/professionnels/")) {
    checks.push([`benchmark path ${row.id}`, isLlmsPathResolvable(path)])
  }
}

const failed = checks.filter(([, ok]) => !ok)
if (failed.length > 0) {
  console.error(failed.map(([name]) => name).join("\n"))
  process.exit(1)
}

console.log(
  `OK pages=${result.count.total} depts=${result.count.departements} villes=${result.count.villes} longtail=${result.count.longtail} proGeo=${proSlugs.length}`,
)
