"use server"

import { normalizeSignupEmail } from "@/lib/auth/signup-validation"
import { notifyContactInquiry } from "@/lib/email/contact-inquiry-notify"
import { isValidContactEmailInput } from "@/lib/forms/contact-email-validation"
import { CONTACT_PHONE_INVALID_MESSAGE } from "@/lib/phone/contact-phone-messages"
import { isValidContactPhone } from "@/lib/phone/phone-value"

function clean(value: FormDataEntryValue | null) {
  return String(value ?? "").trim()
}

export async function submitContactInquiry(formData: FormData) {
  const prenom = clean(formData.get("prenom"))
  const nom = clean(formData.get("nom"))
  const email = normalizeSignupEmail(clean(formData.get("email")))
  const telephone = clean(formData.get("telephone"))
  const societeRaw = clean(formData.get("societe"))
  const message = clean(formData.get("message"))
  const societe = societeRaw || null

  if (!prenom || !nom || !email || !telephone || !message) {
    return {
      error: "Prénom, nom, e-mail, téléphone et message sont obligatoires.",
    }
  }

  if (!isValidContactEmailInput(email)) {
    return { error: "Indiquez une adresse e-mail valide." }
  }

  if (!isValidContactPhone(telephone)) {
    return { error: CONTACT_PHONE_INVALID_MESSAGE }
  }

  if (message.length < 10) {
    return { error: "Votre message est trop court : détaillez votre demande." }
  }

  const result = await notifyContactInquiry({
    prenom,
    nom,
    email,
    telephone,
    societe,
    message,
  })

  if (!result.sent) {
    console.info("[contact] Demande reçue (e-mail non envoyé):", {
      prenom,
      nom,
      email,
      telephone,
      societe,
      messagePreview: message.slice(0, 120),
    })
    return {
      error:
        result.error === "Email non configuré."
          ? "L'envoi d'e-mail n'est pas configuré sur cet environnement. Appelez-nous ou écrivez-nous sur WhatsApp."
          : "Impossible d'envoyer votre message pour le moment. Réessayez ou appelez-nous.",
    }
  }

  return { success: true }
}