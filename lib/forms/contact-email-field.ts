"use client"

import {
  CONTACT_EMAIL_INVALID_MESSAGE,
  isValidContactEmailInput,
} from "@/lib/forms/contact-email-validation"
import {
  useDebouncedInvalidField,
  type DebouncedInvalidFieldState,
} from "@/lib/forms/use-debounced-invalid-field"

export { CONTACT_EMAIL_INVALID_MESSAGE, isValidContactEmailInput }

export type ContactEmailFieldState = DebouncedInvalidFieldState

export function useContactEmailField(value: string): ContactEmailFieldState {
  return useDebouncedInvalidField(value, isValidContactEmailInput)
}