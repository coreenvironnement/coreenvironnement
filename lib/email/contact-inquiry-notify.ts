import { getOrderNotificationEmail } from "@/lib/email/config"
import { sendEmail } from "@/lib/email/send"
import {
  buildContactInquiryEmail,
  type ContactInquiryData,
} from "@/lib/email/templates/contact-inquiry"

export async function notifyContactInquiry(data: ContactInquiryData) {
  const template = buildContactInquiryEmail(data)
  return sendEmail({
    to: getOrderNotificationEmail(),
    ...template,
  })
}