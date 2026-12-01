import type { BenneFamily } from "@/lib/prestations"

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
  /** Renseigné plus tard ; absent = placeholder visuel */
  imageSrc?: string
  imageAlt?: string
}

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
  },
  {
    id: "gravats_propres",
    category: "non_dangereux",
    title: "Gravats propres",
    description: "Béton, tuiles, briques non pollués",
    family: "gravats_propres",
  },
  {
    id: "bois_a",
    category: "non_dangereux",
    title: "Bois A",
    description: "Bois non traités",
    family: "melange_dnd",
  },
  {
    id: "bois_b",
    category: "non_dangereux",
    title: "Bois B",
    description: "Bois traités ou peints",
    family: "melange_dnd",
  },
  {
    id: "dechets_verts",
    category: "non_dangereux",
    title: "Déchets verts",
    description: "Végétaux",
    family: "melange_dnd",
  },
  {
    id: "ferrailles",
    category: "non_dangereux",
    title: "Ferrailles",
    description: "Métaux ferreux et non ferreux",
    family: "melange_dnd",
  },
  {
    id: "papiers_carton",
    category: "non_dangereux",
    title: "Papiers & carton",
    description: "Emballages secs triés",
    family: "melange_dnd",
  },
  {
    id: "plastiques",
    category: "non_dangereux",
    title: "Plastiques",
    description: "Films, flacons, emballages plastique",
    family: "melange_dnd",
  },
  {
    id: "aerosols",
    category: "dangereux",
    title: "Aérosols",
    description: "Bombes et récipients sous pression",
    family: "dechets_dangereux",
  },
  {
    id: "chiffons_souilles",
    category: "dangereux",
    title: "Chiffons et matériels souillés",
    description: "Textiles imprégnés de produits",
    family: "dechets_dangereux",
  },
  {
    id: "emballages_vides_souilles",
    category: "dangereux",
    title: "Emballages vides souillés",
    description: "Fûts, bidons, cartouches vidées",
    family: "dechets_dangereux",
  },
  {
    id: "acides_bases",
    category: "dangereux",
    title: "Acides ou bases",
    description: "Produits corrosifs",
    family: "dechets_dangereux",
  },
  {
    id: "solvants_diluants",
    category: "dangereux",
    title: "Solvants ou diluants",
    description: "White-spirit, diluants, solvants",
    family: "dechets_dangereux",
  },
  {
    id: "peintures_colles_vernis",
    category: "dangereux",
    title: "Peintures, colles ou vernis",
    description: "Pots, restes de peinture, colles",
    family: "dechets_dangereux",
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