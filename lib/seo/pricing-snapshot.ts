import { priceBreakdownFromHt } from "@/lib/order/prestation-mapping"
import { prestationById } from "@/lib/prestations"

/** Forfait d’entrée catalogue (gravats propres 8 m³). */
export const ENTRY_PRESTATION_ID = "gp-ch-8"

export function getEntryPrestation() {
  return prestationById(ENTRY_PRESTATION_ID)
}

export function getEntryPriceHt(): number {
  return getEntryPrestation()?.priceHt ?? 330
}

/** Libellé prix pour titres / meta SEO (symbole €, option « dès » et HT). */
export function formatPriceLabel(
  amount: number,
  options?: { prefix?: "dès"; ht?: boolean },
): string {
  const euros = `${amount} €`
  const withHt = options?.ht ? `${euros} HT` : euros
  return options?.prefix === "dès" ? `dès ${withHt}` : withHt
}

export function getEntryPriceTtcParticulier(): number {
  return priceBreakdownFromHt(getEntryPriceHt()).ttc
}

/** « dès 396 € TTC » : prix d’appel des pages particulier (B2C, toujours TTC). */
export function particulierEntryPriceLabel(): string {
  return `dès ${Math.round(getEntryPriceTtcParticulier())} € TTC`
}

/** « dès 330 € HT » : prix d’appel des pages professionnels. */
export function proEntryPriceLabel(): string {
  return formatPriceLabel(getEntryPriceHt(), { prefix: "dès", ht: true })
}

/** Lignes courtes pour blocs SEO (prix HT catalogue, zone standard). */
export function getCatalogPricingRows(): Array<{
  label: string
  priceHt: number
  priceTtc: number
}> {
  const pick = ["gp-ch-8", "gp-ch-10", "dnd-ch-8", "dnd-ch-10"] as const
  return pick
    .map((id) => prestationById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .map((p) => ({
      label: `${p.volumeM3} m³ · ${p.label.replace(/^Benne à chaîne \d+ m³, /, "")}`,
      priceHt: p.priceHt,
      priceTtc: priceBreakdownFromHt(p.priceHt).ttc,
    }))
}

export const PRICING_DISCLAIMER =
  "Montant exact selon votre adresse, le type de déchet et le forfait choisi avant validation."
