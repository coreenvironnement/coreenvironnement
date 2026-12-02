import type { BenneFamily } from "@/lib/prestations"
import { SITE_IMAGES } from "@/lib/media/site-images"

export type ProWasteCategory = "non_dangereux" | "dangereux"

export type ProWasteTypeId =
  | "dib"
  | "gravats_propres"
  | "bois_a"
  | "bois_b"
  | "dechets_verts"
  | "ferrailles"
  | "papiers_carton"
  | "plastiques"
  | "aerosols"
  | "chiffons_souilles"
  | "emballages_vides_souilles"
  | "acides_bases"
  | "solvants_diluants"
  | "peintures_colles_vernis"

export type ProWasteTypeOption = {
  id: ProWasteTypeId
  category: ProWasteCategory
  title: string
  description: string
  /** Famille forfait pour le tunnel commande */
  family: BenneFamily
  imageSrc: string
  imageAlt: string
}

const W = SITE_IMAGES.proWaste

export const PRO_WASTE_CATEGORY_LABELS: Record<
  ProWasteCategory,
  { title: string; description: string }
> = {
  non_dangereux: {
    title: "Déchets non dangereux",
    description: "DIB, gravats, bois, ferrailles, emballages…",
  },
  dangereux: {
    title: "Déchets dangereux",
    description: "Aérosols, solvants, peintures… sur étude.",
  },
}

export const PRO_WASTE_TYPES: ProWasteTypeOption[] = [
  {
    id: "dib",
    category: "non_dangereux",
    title: "DIB",
    description: "Mélange de déchets non dangereux",
    family: "melange_dnd",
    imageSrc: W.dib,
    imageAlt:
      "Tas de déchets de travaux en mélange pour benne DIB professionnelle",
  },
  {
    id: "gravats_propres",
    category: "non_dangereux",
    title: "Gravats propres",
    description: "Béton, tuiles, briques non pollués",
    family: "gravats_propres",
    imageSrc: W.gravats,
    imageAlt: "Gravats propres de chantier : béton, tuiles et briques",
  },
  {
    id: "bois_a",
    category: "non_dangereux",
    title: "Bois A",
    description: "Bois non traités",
    family: "melange_dnd",
    imageSrc: W.bois,
    imageAlt: "Tas de bois non traité issu de travaux",
  },
  {
    id: "bois_b",
    category: "non_dangereux",
    title: "Bois B",
    description: "Bois traités ou peints",
    family: "melange_dnd",
    imageSrc: W.bois,
    imageAlt: "Planches et bois traité ou peint à évacuer en benne",
  },
  {
    id: "dechets_verts",
    category: "non_dangereux",
    title: "Déchets verts",
    description: "Végétaux",
    family: "melange_dnd",
    imageSrc: W.verts,
    imageAlt: "Branchages et déchets verts de jardin",
  },
  {
    id: "ferrailles",
    category: "non_dangereux",
    title: "Ferrailles",
    description: "Métaux ferreux et non ferreux",
    family: "melange_dnd",
    imageSrc: W.ferrailles,
    imageAlt: "Ferrailles et métaux dans une benne de chantier",
  },
  {
    id: "papiers_carton",
    category: "non_dangereux",
    title: "Papiers & carton",
    description: "Emballages secs triés",
    family: "melange_dnd",
    imageSrc: W.emballages,
    imageAlt: "Cartons et papiers triés pour recyclage",
  },
  {
    id: "plastiques",
    category: "non_dangereux",
    title: "Plastiques",
    description: "Films, flacons, emballages plastique",
    family: "melange_dnd",
    imageSrc: W.emballages,
    imageAlt: "Emballages plastiques triés",
  },
  {
    id: "aerosols",
    category: "dangereux",
    title: "Aérosols",
    description: "Bombes et récipients sous pression",
    family: "dechets_dangereux",
    imageSrc: W.aerosols,
    imageAlt:
      "Pile de bombes aérosols usagées — déchets dangereux sous pression",
  },
  {
    id: "chiffons_souilles",
    category: "dangereux",
    title: "Chiffons et matériels souillés",
    description: "Textiles imprégnés de produits",
    family: "dechets_dangereux",
    imageSrc: W.chiffons,
    imageAlt:
      "Matériels et contenants souillés par des produits chimiques ou peinture",
  },
  {
    id: "emballages_vides_souilles",
    category: "dangereux",
    title: "Emballages vides souillés",
    description: "Fûts, bidons, cartouches vidées",
    family: "dechets_dangereux",
    imageSrc: W.emballagesSouilles,
    imageAlt:
      "Fûts, bidons et emballages métalliques vides souillés — déchets dangereux",
  },
  {
    id: "acides_bases",
    category: "dangereux",
    title: "Acides ou bases",
    description: "Produits corrosifs",
    family: "dechets_dangereux",
    imageSrc: W.acides,
    imageAlt:
      "Contenants de produits corrosifs (acides ou bases) avec pictogrammes",
  },
  {
    id: "solvants_diluants",
    category: "dangereux",
    title: "Solvants ou diluants",
    description: "White-spirit, diluants, solvants",
    family: "dechets_dangereux",
    imageSrc: W.solvants,
    imageAlt: "Bidons et jerrycans de solvants ou diluants usagés",
  },
  {
    id: "peintures_colles_vernis",
    category: "dangereux",
    title: "Peintures, colles ou vernis",
    description: "Pots, restes de peinture, colles",
    family: "dechets_dangereux",
    imageSrc: W.peintures,
    imageAlt:
      "Pots de peinture, fûts et tubes de colle ou vernis — déchets dangereux",
  },
]

export function proWasteTypesForCategory(
  category: ProWasteCategory
): ProWasteTypeOption[] {
  return PRO_WASTE_TYPES.filter((t) => t.category === category)
}

export function proWasteTypeById(
  id: ProWasteTypeId
): ProWasteTypeOption | undefined {
  return PRO_WASTE_TYPES.find((t) => t.id === id)
}

export function proWasteCategoryOfType(
  id: ProWasteTypeId
): ProWasteCategory {
  return proWasteTypeById(id)!.category
}