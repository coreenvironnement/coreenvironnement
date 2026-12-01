/**
 * Vérifie parsing / normalisation téléphone (collage +33, E.164, autres pays).
 * Usage : npx tsx scripts/test-phone-value.ts
 */
import {
  buildInternationalPhone,
  inputLooksLikeInternational,
  isValidContactPhone,
  normalizeContactPhoneForStorage,
  parseContactPhone,
  resolvePhoneNationalFieldInput,
} from "../lib/phone/phone-value"

function assert(cond: boolean, msg: string) {
  if (!cond) {
    console.error(`FAIL: ${msg}`)
    process.exit(1)
  }
}

const cases: { input: string; dial: string; e164: string; valid?: boolean }[] = [
  { input: "+33 6 12 34 56 78", dial: "33", e164: "+33612345678", valid: true },
  { input: "0033612345678", dial: "33", e164: "+33612345678", valid: true },
  { input: "33612345678", dial: "33", e164: "+33612345678", valid: true },
  { input: "06 12 34 56 78", dial: "33", e164: "+33612345678", valid: true },
  { input: "+32 470 12 34 56", dial: "32", e164: "+32470123456", valid: true },
  { input: "+1 415 555 0199", dial: "1", e164: "+14155550199", valid: true },
]

for (const c of cases) {
  const parsed = parseContactPhone(c.input)
  assert(parsed.dial === c.dial, `parseContactPhone dial ${c.input}`)
  const built = buildInternationalPhone(parsed.dial, parsed.national)
  assert(built === c.e164, `build E.164 ${c.input} → ${built}`)
  if (c.valid !== undefined) {
    assert(isValidContactPhone(built) === c.valid, `valid ${c.input}`)
  }
}

const frPaste = resolvePhoneNationalFieldInput("+33612345678", "33")
assert(
  frPaste.dial === "33" && frPaste.national === "06 12 34 56 78",
  "resolve +33 autofill FR"
)

const frPasteDup = resolvePhoneNationalFieldInput("33612345678", "33")
assert(
  buildInternationalPhone(frPasteDup.dial, frPasteDup.national) === "+33612345678",
  "resolve 33… sans +"
)

const beSwitch = resolvePhoneNationalFieldInput("+32470123456", "33")
assert(beSwitch.dial === "32", "resolve bascule BE")

const partial = resolvePhoneNationalFieldInput("612", "33")
assert(
  partial.dial === "33" && partial.national === "06 12",
  "saisie partielle avec 0 affiché"
)

assert(
  normalizeContactPhoneForStorage("+33 6 12 34 56 78") === "+33612345678",
  "normalize storage"
)

const frPrefixes = ["07", "06", "05", "01", "02"] as const
for (const prefix of frPrefixes) {
  const resolved = resolvePhoneNationalFieldInput(prefix, "33")
  assert(resolved.dial === "33", `indicatif FR inchangé pour ${prefix}`)
  assert(
    !inputLooksLikeInternational(prefix, "33"),
    `pas de détection internationale pour ${prefix}`
  )
}

const fr07mid = resolvePhoneNationalFieldInput("07", "33")
assert(fr07mid.dial === "33" && fr07mid.national === "07", "saisie 07 nationale")

const frPasteE164Display = parseContactPhone("+336504752114")
assert(
  frPasteE164Display.national.startsWith("06") &&
    frPasteE164Display.national.includes(" "),
  "E.164 → affichage 06 … espacé"
)

const frDisplayPartial = parseContactPhone("+337")
assert(frDisplayPartial.dial === "33" && frDisplayPartial.national === "07", "affichage 07 partiel")

const noRussia = resolvePhoneNationalFieldInput("712345678", "33")
assert(noRussia.dial === "33", "mobile FR sans 0 ne bascule pas +7")
assert(
  buildInternationalPhone(noRussia.dial, noRussia.national) === "+33712345678",
  "E.164 mobile 07 sans 0 initial"
)

const noAustralia = resolvePhoneNationalFieldInput("612345678", "33")
assert(noAustralia.dial === "33", "mobile FR sans 0 ne bascule pas +61")
assert(
  buildInternationalPhone(noAustralia.dial, noAustralia.national) === "+33612345678",
  "E.164 mobile 06 sans 0 initial"
)

console.log("OK: phone-value")