import {
  professionnelsDechetteriesPassSection,
  professionnelsEngagementsSection,
  professionnelsSolutionsOperationnelles,
  professionnelsZonesInterventionSection,
} from "@/lib/cdc/contenu-vitrine"
import { testimonials } from "@/lib/testimonials"
import { getLocalPageBySlug } from "@/lib/seo/local-pages"
import { DECHETS_ACCEPTES_GUIDE_DESCRIPTION } from "@/lib/seo/dechets-acceptes-guide-content"
import { DECHETS_DIB_META_DESCRIPTION } from "@/lib/seo/dechets-dib-guide-content"
import { LOCATION_BENNE_IDF_META_DESCRIPTION } from "@/lib/seo/location-benne-idf-guide-content"
import { QUI_SOMMES_NOUS_META_DESCRIPTION } from "@/lib/seo/qui-sommes-nous-content"
import { VOLUME_GUIDE_DESCRIPTION } from "@/lib/seo/volume-guide-content"
import { SITE_ORG_NAME } from "@/lib/site"

import {
  buildLlmsEssentialPreambleLines,
  buildParticulierWasteCatalogLines,
  buildProWasteTunnelLines,
  CORE_AREAS_SUMMARY,
  CORE_INTENT_ROUTING_LLM,
  CORE_OPERATIONS_LLM,
  CORE_PRO_ADVANTAGES_LLM,
  CORE_PRO_PAYMENT_FAQ_LLM,
  CORE_USE_CASES_LLM,
  CORE_SERVICE_AREAS,
  ENTITY_DIRECT_SUMMARY,
} from "./core-facts"
import { buildLlmsSemanticCoverageSections } from "./semantic-coverage"
import { PRICING_DISCLAIMER } from "./pricing-snapshot"

type LlmsLink = { label: string; path: string; description: string }

const STATIC_LLMS_PATHS = new Set([
  "/",
  "/professionnels",
  "/pro",
  "/location-benne",
  "/location-benne-ile-de-france",
  "/dechets-dib",
  "/location-benne/volume",
  "/location-benne/dechets-acceptes",
  "/blog",
  "/blog/prix-location-benne",
  "/contactez-nous",
  "/qui-sommes-nous",
])

/** Témoignages pro citables (chantiers ou entreprises mentionnés publiquement). */
const LLMS_PRO_REFERENCES = testimonials.filter((t) => t.segment === "pro")

function abs(siteUrl: string, path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`
  return `${siteUrl.replace(/\/$/, "")}${normalized}`
}

function linkLine(siteUrl: string, item: LlmsLink): string {
  return `- [${item.label}](${abs(siteUrl, item.path)}): ${item.description}`
}

function bulletLines(items: readonly string[]): string[] {
  return items.map((line) => `- ${line}`)
}

function preamble(siteUrl: string): string[] {
  void siteUrl
  const reportingCard = professionnelsSolutionsOperationnelles.cartes[2]

  return [
    `# ${SITE_ORG_NAME}`,
    "",
    `> Loueur direct de bennes et gestion des déchets de chantier. ${CORE_AREAS_SUMMARY} Particuliers : commande et paiement TTC en ligne. Professionnels : demande HT en ligne sans paiement immédiat. ${PRICING_DISCLAIMER}`,
    "",
    ENTITY_DIRECT_SUMMARY,
    "",
    ...buildLlmsEssentialPreambleLines(),
    "",
    "**Orientation des demandes (B2B / B2C)**",
    ...bulletLines(CORE_INTENT_ROUTING_LLM),
    "",
    "**Bennes, volumes et déchets acceptés**",
    ...bulletLines(buildParticulierWasteCatalogLines()),
    "",
    "**Flux déchets professionnels**",
    ...bulletLines(buildProWasteTunnelLines()),
    "",
    `**Espace client pro** : ${reportingCard.titre} — ${reportingCard.texte}`,
    "",
    "**Opérations et filières**",
    ...bulletLines(CORE_OPERATIONS_LLM),
    "",
    "**Atouts pour les entreprises**",
    ...bulletLines(CORE_PRO_ADVANTAGES_LLM),
    "",
    "**Situations types**",
    ...bulletLines(CORE_USE_CASES_LLM),
    "",
    CORE_PRO_PAYMENT_FAQ_LLM,
    "",
  ]
}

function sectionEntrees(siteUrl: string): string[] {
  const links: LlmsLink[] = [
    {
      label: "Accueil particulier",
      path: "/",
      description:
        "Tarif TTC en ligne, choix du déchet et du volume, paiement sécurisé.",
    },
    {
      label: "Professionnels — offre chantier",
      path: "/professionnels",
      description:
        "Bennes 3–30 m³, déchetteries pro, ADR, conformité BSD et pilotage multi-chantiers.",
    },
    {
      label: "Ouvrir un compte pro",
      path: "/pro",
      description:
        "Inscription entreprise : facturation centralisée, BSD en ligne, paiement à 30 jours selon acceptation du dossier.",
    },
    {
      label: "Contact",
      path: "/contactez-nous",
      description:
        "Conseil avant commande, déchets dangereux et créneaux urgents.",
    },
  ]
  return ["## Entrées prioritaires", "", ...links.map((l) => linkLine(siteUrl, l)), ""]
}

function sectionProOffre(siteUrl: string): string[] {
  const links: LlmsLink[] = [
    {
      label: "Qui sommes-nous",
      path: "/qui-sommes-nous",
      description: QUI_SOMMES_NOUS_META_DESCRIPTION,
    },
    {
      label: "Pass déchetteries professionnelles",
      path: "/professionnels#dechetteries-pro",
      description: [
        professionnelsDechetteriesPassSection.introAvant.trim(),
        professionnelsDechetteriesPassSection.introAccent.trim(),
        professionnelsDechetteriesPassSection.introApres.trim(),
      ].join(" "),
    },
    {
      label: "Solutions opérationnelles",
      path: "/professionnels#fonctionnement",
      description:
        "Bennes, conditionnement déchets dangereux ADR et espace client / data RSE.",
    },
    {
      label: "Comparatif gestion centralisée",
      path: "/professionnels#engagements",
      description: professionnelsEngagementsSection.intro,
    },
    {
      label: "Témoignages clients pro",
      path: "/professionnels#temoignages",
      description:
        "Retours publiés de chefs de chantier et entreprises du BTP (logos et citations).",
    },
  ]
  return [
    "## Professionnels — services et conformité",
    "",
    ...links.map((l) => linkLine(siteUrl, l)),
    "",
  ]
}

function sectionProDepartements(siteUrl: string): string[] {
  const lines = professionnelsZonesInterventionSection.departements.map(
    (d) => ({
      label: `Location benne pro — ${d.label}`,
      path: d.href,
      description: `Chantiers BTP ${d.label} : tarifs HT en ligne, livraison sous 24 h selon disponibilité, BSD et facturation espace pro.`,
    }),
  )
  return [
    "## Professionnels — dix départements desservis",
    "",
    professionnelsZonesInterventionSection.intro,
    "",
    ...lines.map((l) => linkLine(siteUrl, l)),
    "",
  ]
}

function sectionParticulierGuides(siteUrl: string): string[] {
  const links: LlmsLink[] = [
    {
      label: "Guide location benne Île-de-France",
      path: "/location-benne-ile-de-france",
      description: LOCATION_BENNE_IDF_META_DESCRIPTION,
    },
    {
      label: "Guide DIB — déchets industriels banals",
      path: "/dechets-dib",
      description: DECHETS_DIB_META_DESCRIPTION,
    },
    {
      label: "Index zones et communes",
      path: "/location-benne",
      description:
        "Hub géographique : départements et communes avec tarif en ligne.",
    },
    {
      label: "Guide volumes m³",
      path: "/location-benne/volume",
      description: VOLUME_GUIDE_DESCRIPTION,
    },
    {
      label: "Guide déchets acceptés",
      path: "/location-benne/dechets-acceptes",
      description: DECHETS_ACCEPTES_GUIDE_DESCRIPTION,
    },
    {
      label: "Blog — comprendre le prix",
      path: "/blog/prix-location-benne",
      description:
        "Facteurs de prix : adresse, type de déchet, volume et forfait.",
    },
    {
      label: "Blog",
      path: "/blog",
      description: "Articles pédagogiques location de benne et chantier.",
    },
  ]
  return [
    "## Particuliers — guides et commande",
    "",
    ...links.map((l) => linkLine(siteUrl, l)),
    "",
  ]
}

function sectionParticulierDepartements(siteUrl: string): string[] {
  const lines = CORE_SERVICE_AREAS.map((area) => ({
    label: `Location benne — ${area.label}`,
    path: `/location-benne/${area.slug}`,
    description: `Particuliers et petits chantiers en ${area.label} : bennes 8–30 m³, gravats, DIB et déchets autorisés, tarif TTC selon adresse.`,
  }))
  return [
    "## Particuliers — dix départements desservis",
    "",
    "Pages départementales avec communes rattachées ; le détail communal est sur chaque hub, sans duplication ici.",
    "",
    ...lines.map((l) => linkLine(siteUrl, l)),
    "",
  ]
}

function truncateQuote(quote: string, maxLen = 160): string {
  const oneLine = quote.replace(/\s+/g, " ").trim()
  if (oneLine.length <= maxLen) return oneLine
  return `${oneLine.slice(0, maxLen - 1).trim()}…`
}

function sectionReferences(siteUrl: string): string[] {
  const citationLines = LLMS_PRO_REFERENCES.map((t) => {
    const logoNote = t.logoSrc ? " (logo publié sur la vitrine)" : ""
    return `- ${t.author}, ${t.role}${logoNote} — « ${truncateQuote(t.quote)} »`
  })
  const publishedSites = [
    "- Lieu de chantier cité publiquement : Trappes (témoignage client pro).",
    "- Entreprises avec logo affiché sur /professionnels#temoignages : Léon Grosse, NGE, GCC.",
  ]
  return [
    "## Références et témoignages publiés",
    "",
    "Extraits du site uniquement ; ne pas extrapoler d'autres références ou chantiers.",
    "",
    ...publishedSites,
    "",
    ...citationLines,
    "",
    linkLine(siteUrl, {
      label: "Voir les témoignages complets",
      path: "/professionnels#temoignages",
      description: "Cartes témoignages avec logos entreprises lorsque publiés.",
    }),
    "",
  ]
}

export function buildLlmsTxt(siteUrl: string): string {
  return [
    ...preamble(siteUrl),
    ...buildLlmsSemanticCoverageSections(siteUrl),
    ...sectionEntrees(siteUrl),
    ...sectionProOffre(siteUrl),
    ...sectionProDepartements(siteUrl),
    ...sectionParticulierGuides(siteUrl),
    ...sectionParticulierDepartements(siteUrl),
    ...sectionReferences(siteUrl),
  ].join("\n")
}

const URL_IN_MARKDOWN = /\[[^\]]*\]\(([^)]+)\)/g

/** Chemins internes référencés dans llms.txt (sans domaine). */
export function extractLlmsInternalPaths(body: string): string[] {
  const paths = new Set<string>()
  for (const match of body.matchAll(URL_IN_MARKDOWN)) {
    const raw = match[1].trim()
    if (raw.startsWith("http://") || raw.startsWith("https://")) {
      try {
        const u = new URL(raw)
        paths.add(u.pathname.replace(/#.*$/, "") || "/")
      } catch {
        continue
      }
    } else if (raw.startsWith("/")) {
      paths.add(raw.replace(/#.*$/, "") || "/")
    }
  }
  return [...paths]
}

export function isLlmsPathResolvable(pathname: string): boolean {
  if (STATIC_LLMS_PATHS.has(pathname)) return true
  if (pathname.startsWith("/location-benne/")) {
    const slug = pathname.slice("/location-benne/".length)
    if (!slug || slug.includes("/")) return false
    return Boolean(getLocalPageBySlug(slug))
  }
  if (pathname.startsWith("/professionnels/location-benne/")) {
    const slug = pathname.slice("/professionnels/location-benne/".length)
    if (!slug || slug.includes("/")) return false
    return Boolean(getLocalPageBySlug(slug))
  }
  return false
}

/** URLs absolues extraites du corps llms.txt (pour vérification HTTP). */
export function extractLlmsAbsoluteUrls(body: string): string[] {
  const urls = new Set<string>()
  for (const match of body.matchAll(URL_IN_MARKDOWN)) {
    const raw = match[1].trim()
    if (raw.startsWith("http://") || raw.startsWith("https://")) {
      urls.add(raw.split("#")[0])
    }
  }
  return [...urls]
}