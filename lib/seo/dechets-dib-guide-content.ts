import { SITE_ORG_NAME, SITE_PHONE_DISPLAY, SITE_PHONE_HREF } from "@/lib/site"
import { DEPARTMENT_GUIDE_SLUGS } from "@/lib/seo/department-guides"

/** Titre document sans suffixe marque (voir withBrandTitle). */
export const DECHETS_DIB_META_TITLE =
  "DIB : définition, exemples et solutions de traitement"

export const DECHETS_DIB_META_DESCRIPTION =
  "DIB : définition, exemples, tri et benne pour évacuer vos déchets industriels banals. Solutions de collecte en Île-de-France avec CORE Environnement."

export const DECHETS_DIB_H1 =
  "DIB : définition, exemples et solutions de traitement des déchets industriels banals"

export const DECHETS_DIB_INTRO = [
  "Vous êtes une entreprise du bâtiment, un artisan, un industriel ou un professionnel et vous devez évacuer des déchets issus de votre activité ? Vous avez probablement déjà entendu parler des DIB, également appelés déchets industriels banals.",
  "Cartons, emballages plastiques, bois, textiles et déchets résiduels : de nombreuses matières peuvent se retrouver dans une benne DIB lorsqu'elles sont collectées en mélange et qu'elles ne présentent pas de caractère dangereux.",
  "Mais que signifie exactement DIB ? Quels déchets peut-on mettre dans une benne DIB ? Comment sont-ils triés et quelles solutions existent pour leur traitement et leur recyclage ?",
  `${SITE_ORG_NAME} vous explique les caractéristiques des déchets DIB et les différentes solutions pour organiser leur collecte et leur évacuation.`,
] as const

export const DECHETS_DIB_TOC = [
  { href: "#definition", label: "DIB : définition" },
  { href: "#exemples", label: "Exemples de déchets DIB" },
  { href: "#interdits", label: "Déchets interdits dans une benne DIB" },
  { href: "#tri-traitement", label: "Tri et traitement des DIB" },
  { href: "#organisation", label: "Organiser la collecte en entreprise" },
  { href: "#location-benne", label: "Location de benne DIB" },
  { href: "#core-environnement", label: `${SITE_ORG_NAME} et zones d'intervention` },
  { href: "#faq", label: "Questions fréquentes" },
  { href: "#devis", label: "Demander un devis" },
] as const

export const DECHETS_DIB_ORDER_HREF = "/#parcours"
export const DECHETS_DIB_PRO_HREF = "/professionnels"
export const DECHETS_DIB_CONTACT_HREF = "/contactez-nous"

export const DECHETS_DIB_DEPARTMENT_SLUGS = DEPARTMENT_GUIDE_SLUGS

export type DechetsDibFaqItem = { q: string; r: string }

/** FAQ — section 8 du brief éditorial. */
export const DECHETS_DIB_FAQ: readonly DechetsDibFaqItem[] = [
  {
    q: "Que signifie DIB ?",
    r: "DIB signifie Déchets Industriels Banals. Dans le langage professionnel de la collecte, ce terme désigne généralement les déchets non dangereux et non inertes collectés en mélange.",
  },
  {
    q: "Quels déchets peut-on mettre dans une benne DIB ?",
    r: "Une benne DIB peut recevoir différents déchets non dangereux en mélange : emballages, plastiques, cartons, textiles, bois compatible et déchets résiduels. Leur acceptation dépend des consignes de l'installation de traitement.",
  },
  {
    q: "Peut-on mettre des gravats dans une benne DIB ?",
    r: "Non, les gravats tels que le béton, les briques, les tuiles et le carrelage sont généralement considérés comme des déchets inertes. Ils doivent être évacués dans une benne adaptée.",
  },
  {
    q: "Peut-on mettre du bois dans une benne DIB ?",
    r: "Cela dépend de la nature du bois et des conditions d'acceptation de la filière. Les déchets de bois triés, notamment les bois A et B, disposent de filières spécifiques et ne doivent pas être automatiquement mélangés aux DIB.",
  },
  {
    q: "Que deviennent les déchets après leur collecte ?",
    r: "Les DIB sont acheminés vers un centre de tri ou une installation adaptée. Les matières pouvant être récupérées sont séparées pour être recyclées ou valorisées. Les refus de tri sont orientés vers des installations de traitement adaptées.",
  },
  {
    q: "Quel volume de benne choisir pour des déchets DIB ?",
    r: "Le choix dépend de la quantité et du poids des déchets à évacuer. Les volumes de 8, 10, 15, 20 ou 30 m³ peuvent répondre à différents besoins. CORE Environnement peut vous accompagner dans le choix du contenant adapté à votre chantier ou à votre entreprise.",
  },
] as const

export const DECHETS_DIB_DEPARTMENT_LABELS: Record<
  (typeof DEPARTMENT_GUIDE_SLUGS)[number],
  string
> = {
  "75-paris": "Paris (75)",
  "77-seine-et-marne": "Seine-et-Marne (77)",
  "78-yvelines": "Yvelines (78)",
  "91-essonne": "Essonne (91)",
  "92-hauts-de-seine": "Hauts-de-Seine (92)",
  "93-seine-saint-denis": "Seine-Saint-Denis (93)",
  "94-val-de-marne": "Val-de-Marne (94)",
  "95-val-d-oise": "Val-d'Oise (95)",
  "28-eure-et-loir": "Eure-et-Loir (28)",
  "60-oise": "Oise (60)",
}

export { SITE_PHONE_DISPLAY, SITE_PHONE_HREF }