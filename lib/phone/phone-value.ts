import {
  DEFAULT_CALLING_DIAL,
  parseDialFromDigits,
} from "@/lib/phone/calling-codes"

export function phoneDigitsOnly(value: string): string {
  return value.replace(/\D/g, "")
}

/** Numéro national affiché (ex. 06… pour la France). */
export function nationalDigitsForStorage(dial: string, nationalInput: string): string {
  let n = phoneDigitsOnly(nationalInput)
  if (dial === "33" && n.startsWith("0")) {
    n = n.slice(1)
  }
  if (n.startsWith(dial) && n.length > dial.length + 5) {
    const stripped = n.slice(dial.length)
    if (dial === "33") {
      if (stripped.length === 9 || (stripped.length === 10 && stripped.startsWith("0"))) {
        n = stripped.startsWith("0") ? stripped.slice(1) : stripped
      }
    } else if (stripped.length >= 6) {
      n = stripped
    }
  }
  return n
}

/** Numéro français national en cours (0X… ou 9 chiffres sans 0 initial). */
function looksLikeFrenchNationalDigits(digits: string): boolean {
  if (/^0[1-9]\d*$/.test(digits)) return true
  if (/^[1-9]\d{0,8}$/.test(digits)) return true
  return false
}

/** Saisie internationale explicite ou collage E.164 dans le champ national. */
export function inputLooksLikeInternational(
  rawInput: string,
  currentDial: string = DEFAULT_CALLING_DIAL
): boolean {
  const trimmed = rawInput.trim()
  if (!trimmed) return false
  if (trimmed.startsWith("+")) return true

  const digits = phoneDigitsOnly(trimmed)
  if (digits.startsWith("00") && digits.length > 4) return true

  if (currentDial === "33") {
    if (looksLikeFrenchNationalDigits(digits)) return false
    if (digits.startsWith("33") && digits.length >= 11) return true
    return false
  }

  const match = parseDialFromDigits(digits)
  if (!match) return false

  const minNationalLen = match.dial === "33" ? 9 : 6
  return digits.length >= match.dial.length + minNationalLen
}

/**
 * Interprète onChange / paste / autofill du champ national :
 * garde la saisie nationale ou découpe indicatif + numéro national.
 */
export function resolvePhoneNationalFieldInput(
  rawInput: string,
  currentDial: string
): ParsedContactPhone {
  const trimmed = rawInput.trim()
  if (!trimmed) {
    return { dial: currentDial, national: "" }
  }

  if (inputLooksLikeInternational(trimmed, currentDial)) {
    const normalized =
      trimmed.startsWith("+") || /^00/.test(trimmed.replace(/\s/g, ""))
        ? trimmed
        : `+${phoneDigitsOnly(trimmed)}`
    return parseContactPhone(normalized)
  }

  return {
    dial: currentDial,
    national:
      currentDial === "33"
        ? formatNationalForDisplay(currentDial, trimmed)
        : trimmed,
  }
}

export function buildInternationalPhone(dial: string, nationalInput: string): string {
  const n = nationalDigitsForStorage(dial, nationalInput)
  if (!n.length) return ""
  return `+${dial}${n}`
}

export type ParsedContactPhone = {
  dial: string
  national: string
}

export function parseContactPhone(value: string): ParsedContactPhone {
  const trimmed = value.trim()
  if (!trimmed) {
    return { dial: DEFAULT_CALLING_DIAL, national: "" }
  }

  const digits = phoneDigitsOnly(trimmed)
  if (trimmed.startsWith("+") && digits.length > 0) {
    const match = parseDialFromDigits(digits)
    if (match) {
      const national = nationalDigitsForStorage(match.dial, match.national)
      return {
        dial: match.dial,
        national: formatNationalForDisplay(match.dial, national),
      }
    }
  }

  if (digits.startsWith("00") && digits.length > 4) {
    const intl = parseDialFromDigits(digits.slice(2))
    if (intl) {
      const national = nationalDigitsForStorage(intl.dial, intl.national)
      return {
        dial: intl.dial,
        national: formatNationalForDisplay(intl.dial, national),
      }
    }
  }

  const intlGuess = parseDialFromDigits(digits)
  if (intlGuess && digits.length > intlGuess.dial.length + 5) {
    const national = nationalDigitsForStorage(intlGuess.dial, intlGuess.national)
    return {
      dial: intlGuess.dial,
      national: formatNationalForDisplay(intlGuess.dial, national),
    }
  }

  return {
    dial: DEFAULT_CALLING_DIAL,
    national: formatNationalForDisplay(DEFAULT_CALLING_DIAL, digits),
  }
}

/** Affichage national FR : toujours un 0 initial + paires (ex. 06 12 34 56 78). */
function formatFrenchNationalSpaced(digitsWithLeadingZero: string): string {
  const d = phoneDigitsOnly(digitsWithLeadingZero).slice(0, 10)
  if (!d.length) return ""
  if (d.length <= 2) return d
  const parts = [d.slice(0, 2)]
  for (let i = 2; i < d.length; i += 2) {
    parts.push(d.slice(i, i + 2))
  }
  return parts.join(" ")
}

export function formatNationalForDisplay(dial: string, nationalInput: string): string {
  if (dial !== "33") return nationalInput

  const d = phoneDigitsOnly(nationalInput)
  if (!d.length) return ""

  const withLeadingZero = d.startsWith("0") ? d.slice(0, 10) : `0${d}`.slice(0, 10)
  return formatFrenchNationalSpaced(withLeadingZero)
}

export function isValidContactPhone(value: string): boolean {
  const parsed = parseContactPhone(value)
  const national = nationalDigitsForStorage(parsed.dial, parsed.national)
  if (!national.length) return false

  if (parsed.dial === "33") {
    return national.length === 9
  }

  const fullLen = parsed.dial.length + national.length
  return fullLen >= 10 && fullLen <= 15 && national.length >= 6
}

export function formatContactPhoneDisplay(value: string): string {
  const trimmed = value.trim()
  if (!trimmed) return ""
  const parsed = parseContactPhone(trimmed)
  if (!parsed.national) return trimmed
  return `+${parsed.dial} ${parsed.national}`
}

/** Format E.164 canonique pour formulaires (`+33612345678`). */
export function normalizeContactPhoneForStorage(value: string): string {
  const trimmed = value.trim()
  if (!trimmed) return ""
  const parsed = parseContactPhone(trimmed)
  return buildInternationalPhone(parsed.dial, parsed.national)
}