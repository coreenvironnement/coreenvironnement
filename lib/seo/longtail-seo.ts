import type { LocalPage } from "@/lib/seo/local-copy"
import { SEO_RATING_LABEL, SEO_TITLE_MAX } from "@/lib/seo/page-title"
import { particulierEntryPriceLabel } from "@/lib/seo/pricing-snapshot"

const PREFIX_LABELS: Record<string, string> = {
  gravats: "Benne gravats",
  dib: "Benne DIB",
  deblais: "Benne déblais",
  encombrants: "Benne encombrants",
  chantier: "Benne chantier",
  particulier: "Location benne particulier",
  professionnel: "Location benne professionnel",
  "benne-8m3": "Location benne 8 m³",
  "benne-10m3": "Location benne 10 m³",
  "livraison-24h": "Benne livraison 24 h",
  "pas-cher": "Location benne pas cher",
  urgence: "Location benne urgence",
  "enlevement-gravats": "Enlèvement gravats",
}

function longtailPrefix(slug: string): string | null {
  const sorted = Object.keys(PREFIX_LABELS).sort((a, b) => b.length - a.length)
  for (const prefix of sorted) {
    if (slug === prefix || slug.startsWith(`${prefix}-`)) {
      return prefix
    }
  }
  return null
}

export function getLongtailSlugPrefix(slug: string): string | null {
  return longtailPrefix(slug)
}

const LONGTAIL_INTRO_BY_PREFIX: Record<string, string> = {
  gravats:
    "Les gravats propres et mélanges de chantier non dangereux vont dans une benne dédiée : indiquez l’adresse et le volume pour afficher un tarif adapté.",
  dib: "DIB, cartons et encombrants légers : précisez la nature des déchets et votre adresse pour voir les volumes disponibles et le prix HT.",
  deblais:
    "Terrassement et déblais : le type de sol et le volume influencent le forfait — renseignez votre chantier pour obtenir un montant avant validation.",
  encombrants:
    "Meubles, électroménager et encombrants : sélectionnez la bonne famille de déchets dans le tunnel, puis indiquez où la benne doit être posée.",
  chantier:
    "Chantier BTP ou rénovation : décrivez vos déchets (gravats, DIB, mélange) et votre adresse pour commander une benne adaptée.",
  "benne-8m3":
    "Forfait 8 m³ : adapté aux petits volumes de gravats ou de débarras — vérifiez le prix à votre adresse avant de valider.",
  "benne-10m3":
    "Forfait 10 m³ : pour des chantiers plus importants — le tarif dépend de l’adresse et du type de déchet.",
  "livraison-24h":
    "Besoin d’une livraison rapide : après commande, l’intervention est planifiée dès 24 h ouvrées selon disponibilité.",
  "pas-cher":
    "Comparez le tarif en ligne selon votre adresse et le déchet — le forfait le plus accessible reste la benne 8 m³ gravats propres.",
  urgence:
    "Pour une demande urgente, renseignez l’adresse et le déchet : le créneau le plus proche s’affiche avant paiement.",
  "enlevement-gravats":
    "Enlèvement et évacuation de gravats : indiquez le volume estimé et l’accès camion pour afficher votre tarif.",
  particulier:
    "Commande particulier en ligne : montant TTC au récapitulatif, paiement sécurisé et suivi de livraison.",
  professionnel:
    "Demande professionnelle : consultez la page dédiée aux entreprises pour une commande HT et le suivi BSD.",
}

export function buildLongtailIntroParagraph(page: LocalPage): string {
  const prefix = longtailPrefix(page.slug)
  const specific = prefix ? LONGTAIL_INTRO_BY_PREFIX[prefix] : null
  const geo = page.city
    ? `à ${page.city} (${page.departementCode})`
    : `en ${page.departementNom} (${page.departementCode})`
  const lead =
    specific ??
    "Indiquez votre adresse et votre type de déchet : le montant s’affiche avant validation."
  return `Service ${geo}. ${lead}`
}

const LONGTAIL_META_LEAD_BY_PREFIX: Record<string, string> = {
  gravats: "Benne gravats",
  dib: "Benne DIB (bois, cartons)",
  encombrants: "Benne encombrants",
  chantier: "Benne de chantier",
  "benne-8m3": "Location de benne 8 m³",
  "livraison-24h": "Location de benne express",
  "enlevement-gravats": "Enlèvement de gravats en benne",
}

export function buildLongtailTitle(page: LocalPage): string {
  const prefix = longtailPrefix(page.slug)
  const label = prefix ? PREFIX_LABELS[prefix] : "Location de benne"
  const geo = page.city ?? `${page.departementNom} (${page.departementCode})`
  const full = `${label} ${geo} · ${particulierEntryPriceLabel()}`
  return full.length <= SEO_TITLE_MAX ? full : `${label} ${geo}`
}

export function buildLongtailDescription(page: LocalPage): string {
  const prefix = longtailPrefix(page.slug)
  const lead = (prefix && LONGTAIL_META_LEAD_BY_PREFIX[prefix]) ?? "Location de benne"
  const geo = page.city
    ? `à ${page.city} (${page.departementCode})`
    : `en ${page.departementNom} (${page.departementCode})`
  return `${lead} ${geo} livrée sous 24 h. Tout compris ${particulierEntryPriceLabel()}, ${SEO_RATING_LABEL}. Tarif immédiat, réservez en ligne.`
}
