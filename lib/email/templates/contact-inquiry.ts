import { emailLayout, escapeHtml } from "@/lib/email/templates/layout"

export type ContactInquiryData = {
  prenom: string
  nom: string
  email: string
  telephone: string
  societe: string | null
  message: string
}

export function buildContactInquiryEmail(data: ContactInquiryData) {
  const societe = data.societe?.trim() ? data.societe.trim() : "Non renseignée"
  const lines = [
    "<p>Nouveau message depuis le <strong>formulaire Contactez-nous</strong>.</p>",
    "<ul>",
    `<li><strong>Prénom :</strong> ${escapeHtml(data.prenom)}</li>`,
    `<li><strong>Nom :</strong> ${escapeHtml(data.nom)}</li>`,
    `<li><strong>E-mail :</strong> ${escapeHtml(data.email)}</li>`,
    `<li><strong>Téléphone :</strong> ${escapeHtml(data.telephone)}</li>`,
    `<li><strong>Société :</strong> ${escapeHtml(societe)}</li>`,
    "</ul>",
    "<p><strong>Message :</strong></p>",
    `<p>${escapeHtml(data.message).replace(/\n/g, "<br />")}</p>`,
  ]

  const text = [
    "Nouveau message depuis le formulaire Contactez-nous.",
    `Prénom : ${data.prenom}`,
    `Nom : ${data.nom}`,
    `E-mail : ${data.email}`,
    `Téléphone : ${data.telephone}`,
    `Société : ${societe}`,
    "",
    "Message :",
    data.message,
  ].join("\n")

  return {
    subject: `Contact site - ${data.prenom} ${data.nom}`,
    html: emailLayout(lines.join("\n")),
    text,
  }
}