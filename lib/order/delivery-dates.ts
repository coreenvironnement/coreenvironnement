const PARIS_TZ = "Europe/Paris"

export const DELIVERY_DATE_INVALID_MESSAGE =
  "Choisissez une date à partir de demain (Europe/Paris), du lundi au vendredi. Les week-ends, le jour même et les dates passées ne sont pas acceptés."

export const ORDER_DATE_WEEKEND_MESSAGE =
  "Les livraisons et enlèvements ont lieu du lundi au vendredi."

/** Date calendaire YYYY-MM-DD du jour civil en Europe/Paris. */
export function calendarDateParis(nowMs: number = Date.now()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: PARIS_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(nowMs))
}

function addCalendarDaysISO(iso: string, days: number): string {
  const [y, m, d] = iso.split("-").map((part) => Number.parseInt(part, 10))
  const shifted = Date.UTC(y, m - 1, d + days, 12, 0, 0)
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: PARIS_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(shifted))
}

/** Date calendaire (YYYY-MM-DD) la plus tôt autorisée : lendemain en Europe/Paris. */
export function minDeliveryDateISO(nowMs: number = Date.now()): string {
  return addCalendarDaysISO(calendarDateParis(nowMs), 1)
}

/** Jour de semaine en Europe/Paris : 0 = lundi … 6 = dimanche. */
export function weekdayIndexParis(iso: string): number {
  const [y, m, d] = iso.split("-").map((part) => Number.parseInt(part, 10))
  const instant = Date.UTC(y, m - 1, d, 12, 0, 0)
  const short = new Intl.DateTimeFormat("en-US", {
    timeZone: PARIS_TZ,
    weekday: "short",
  }).format(new Date(instant))
  const map: Record<string, number> = {
    Mon: 0,
    Tue: 1,
    Wed: 2,
    Thu: 3,
    Fri: 4,
    Sat: 5,
    Sun: 6,
  }
  return map[short] ?? 0
}

export function isWeekendParis(iso: string): boolean {
  const idx = weekdayIndexParis(iso)
  return idx === 5 || idx === 6
}

/** Première date sélectionnable (lendemain ou prochain jour ouvré). */
export function minSelectableDeliveryDateISO(nowMs: number = Date.now()): string {
  let iso = minDeliveryDateISO(nowMs)
  for (let i = 0; i < 7 && isWeekendParis(iso); i++) {
    iso = addCalendarDaysISO(iso, 1)
  }
  return iso
}

export function isValidDeliveryDate(iso: string, nowMs: number = Date.now()): boolean {
  if (!iso.length) return false
  if (iso < minDeliveryDateISO(nowMs)) return false
  if (isWeekendParis(iso)) return false
  return true
}

export function isValidPickupDate(
  deliveryIso: string,
  pickupIso: string,
  nowMs: number = Date.now()
): boolean {
  if (!pickupIso.length) return true
  if (!isValidDeliveryDate(deliveryIso, nowMs)) return false
  if (isWeekendParis(pickupIso)) return false
  return pickupIso >= deliveryIso
}

export function compareIsoDate(a: string, b: string): number {
  if (a === b) return 0
  return a < b ? -1 : 1
}

export function addMonthsYearMonth(year: number, month: number, delta: number): {
  year: number
  month: number
} {
  const shifted = new Date(Date.UTC(year, month - 1 + delta, 1, 12, 0, 0))
  return { year: shifted.getUTCFullYear(), month: shifted.getUTCMonth() + 1 }
}

export function isoFromYearMonthDay(year: number, month: number, day: number): string {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`
}

/** Nombre de jours du mois civil (month 1–12). */
export function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0, 12, 0, 0)).getUTCDate()
}

export function formatMonthYearParis(year: number, month: number): string {
  const instant = Date.UTC(year, month - 1, 1, 12, 0, 0)
  const label = new Intl.DateTimeFormat("fr-FR", {
    timeZone: PARIS_TZ,
    month: "long",
    year: "numeric",
  }).format(new Date(instant))
  return label.charAt(0).toUpperCase() + label.slice(1)
}

const WEEKDAY_LABELS_SHORT = ["lu", "ma", "me", "je", "ve", "sa", "di"] as const

export function orderCalendarWeekdayLabels(): readonly string[] {
  return WEEKDAY_LABELS_SHORT
}

export type OrderCalendarCell =
  | { kind: "pad"; key: string }
  | {
      kind: "day"
      key: string
      iso: string
      day: number
      disabled: boolean
      weekend: boolean
      selected: boolean
    }

export function buildOrderCalendarMonthGrid(options: {
  year: number
  month: number
  minIso: string
  valueIso: string
}): OrderCalendarCell[] {
  const { year, month, minIso, valueIso } = options
  const firstIso = isoFromYearMonthDay(year, month, 1)
  const leadingPads = weekdayIndexParis(firstIso)
  const totalDays = daysInMonth(year, month)
  const cells: OrderCalendarCell[] = []

  for (let i = 0; i < leadingPads; i++) {
    cells.push({ kind: "pad", key: `pad-start-${i}` })
  }

  for (let day = 1; day <= totalDays; day++) {
    const iso = isoFromYearMonthDay(year, month, day)
    const weekend = isWeekendParis(iso)
    const disabled = compareIsoDate(iso, minIso) < 0 || weekend
    cells.push({
      kind: "day",
      key: iso,
      iso,
      day,
      disabled,
      weekend,
      selected: valueIso === iso,
    })
  }

  while (cells.length % 7 !== 0) {
    cells.push({ kind: "pad", key: `pad-end-${cells.length}` })
  }

  return cells
}
