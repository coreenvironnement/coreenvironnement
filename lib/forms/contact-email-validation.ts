import { isValidSignupEmail, normalizeSignupEmail } from "@/lib/auth/signup-validation"

export const CONTACT_EMAIL_INVALID_MESSAGE = "Indiquez une adresse e-mail valide."

export function isValidContactEmailInput(raw: string): boolean {
  const normalized = normalizeSignupEmail(raw)
  return normalized.length > 0 && isValidSignupEmail(normalized)
}