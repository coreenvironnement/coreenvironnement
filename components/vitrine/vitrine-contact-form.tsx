"use client"

import { useId, useState, useTransition } from "react"
import { Loader2 } from "lucide-react"

import { submitContactInquiry } from "@/app/contactez-nous/actions"
import { PhoneInputWithCountry } from "@/components/forms/phone-input-with-country"
import {
  CONTACT_EMAIL_INVALID_MESSAGE,
  isValidContactEmailInput,
  useContactEmailField,
} from "@/lib/forms/contact-email-field"
import { CONTACT_PHONE_INVALID_MESSAGE, useContactPhoneField } from "@/lib/phone/contact-phone-field"
import { isValidContactPhone } from "@/lib/phone/phone-value"

const fieldWrap = "space-y-2"
const inputClass =
  "h-12 w-full rounded-[10px] border border-brand-border bg-white px-3.5 text-[15px] text-brand-text shadow-[var(--shadow-vitrine-soft)] outline-none transition-colors placeholder:text-brand-muted/70 focus-visible:border-brand-green focus-visible:ring-3 focus-visible:ring-brand-green/20"
const textareaClass = `${inputClass} min-h-[140px] resize-y py-3`

const CONTACT_PHONE_ERROR_ID = "contact-form-phone-error"
const CONTACT_EMAIL_ERROR_ID = "contact-form-email-error"

export function VitrineContactForm() {
  const formId = useId()
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [isPending, startTransition] = useTransition()
  const [contactPhone, setContactPhone] = useState("")
  const [contactEmail, setContactEmail] = useState("")
  const contactPhoneField = useContactPhoneField(contactPhone)
  const contactEmailField = useContactEmailField(contactEmail)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)

    if (!isValidContactPhone(contactPhone)) {
      contactPhoneField.markSubmitted()
      setError(CONTACT_PHONE_INVALID_MESSAGE)
      return
    }
    if (!isValidContactEmailInput(contactEmail)) {
      contactEmailField.markSubmitted()
      setError(CONTACT_EMAIL_INVALID_MESSAGE)
      return
    }

    const formData = new FormData(e.currentTarget)
    formData.set("telephone", contactPhone)
    formData.set("email", contactEmail)

    startTransition(async () => {
      const result = await submitContactInquiry(formData)
      if (result.error) {
        setError(result.error)
        return
      }
      setSuccess(true)
    })
  }

  if (success) {
    return (
      <div
        className="rounded-[var(--radius-card)] border border-brand-green/25 bg-brand-bg-alt p-8 text-center"
        role="status"
      >
        <p className="text-lg font-semibold text-brand-navy">Message bien envoyé</p>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-brand-muted">
          Merci pour votre message. Notre équipe vous recontacte dans les meilleurs délais.
        </p>
      </div>
    )
  }

  return (
    <form
      id={formId}
      onSubmit={handleSubmit}
      className="rounded-[var(--radius-card)] border border-brand-border bg-white p-6 shadow-[var(--shadow-vitrine-soft)] sm:p-8"
      noValidate
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className={fieldWrap}>
          <label htmlFor="contact-prenom" className="text-sm font-medium text-brand-navy">
            Prénom <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-prenom"
            name="prenom"
            required
            autoComplete="given-name"
            placeholder="Votre prénom"
            className={inputClass}
          />
        </div>
        <div className={fieldWrap}>
          <label htmlFor="contact-nom" className="text-sm font-medium text-brand-navy">
            Nom <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-nom"
            name="nom"
            required
            autoComplete="family-name"
            placeholder="Votre nom"
            className={inputClass}
          />
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className={fieldWrap}>
          <label htmlFor="contact-email" className="text-sm font-medium text-brand-navy">
            E-mail <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="vous@exemple.fr"
            value={contactEmail}
            onChange={(e) => setContactEmail(e.target.value)}
            onBlur={contactEmailField.onBlur}
            aria-invalid={contactEmailField.invalid || undefined}
            aria-describedby={contactEmailField.showError ? CONTACT_EMAIL_ERROR_ID : undefined}
            className={inputClass}
          />
          {contactEmailField.showError ? (
            <p id={CONTACT_EMAIL_ERROR_ID} className="text-xs text-red-600" role="alert">
              {CONTACT_EMAIL_INVALID_MESSAGE}
            </p>
          ) : null}
        </div>
        <div className={fieldWrap}>
          <label htmlFor="contact-telephone" className="text-sm font-medium text-brand-navy">
            Téléphone <span className="text-red-600">*</span>
          </label>
          <PhoneInputWithCountry
            id="contact-telephone"
            value={contactPhone}
            onChange={setContactPhone}
            variant="vitrine"
            warmSurface={false}
            inputClassName={inputClass}
            invalid={contactPhoneField.invalid}
            onBlur={contactPhoneField.onBlur}
            onInternationalInput={contactPhoneField.onInternationalInput}
            aria-describedby={contactPhoneField.showError ? CONTACT_PHONE_ERROR_ID : undefined}
          />
          {contactPhoneField.showError ? (
            <p id={CONTACT_PHONE_ERROR_ID} className="text-xs text-red-600" role="alert">
              {CONTACT_PHONE_INVALID_MESSAGE}
            </p>
          ) : null}
        </div>
      </div>

      <div className={`mt-4 ${fieldWrap}`}>
        <label htmlFor="contact-societe" className="text-sm font-medium text-brand-navy">
          Société
        </label>
        <input
          id="contact-societe"
          name="societe"
          autoComplete="organization"
          placeholder="Nom de la société (facultatif)"
          className={inputClass}
        />
      </div>

      <div className={`mt-4 ${fieldWrap}`}>
        <label htmlFor="contact-message" className="text-sm font-medium text-brand-navy">
          Message <span className="text-red-600">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          placeholder="Votre question, ou les détails de votre chantier"
          className={textareaClass}
        />
      </div>

      {error ? (
        <p className="mt-4 text-sm text-red-600" role="alert">
          {error}
        </p>
      ) : null}

      <button type="submit" disabled={isPending} className="btn btn-accent mt-6 w-full sm:w-auto">
        {isPending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : null}
        Envoyer mon message
      </button>
    </form>
  )
}