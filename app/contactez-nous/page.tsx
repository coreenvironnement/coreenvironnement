import type { Metadata } from "next"

import { VitrineJsonLd } from "@/components/seo/vitrine-json-ld"
import { VitrineContactezNous } from "@/components/vitrine/vitrine-contactez-nous"
import {
  CONTACTEZ_NOUS_META_DESCRIPTION,
  CONTACTEZ_NOUS_META_TITLE,
  CONTACTEZ_NOUS_PATH,
} from "@/lib/seo/contact-content"
import { publicPageMetadata } from "@/lib/seo/public-page"

export const metadata: Metadata = {
  ...publicPageMetadata(
    CONTACTEZ_NOUS_META_TITLE,
    CONTACTEZ_NOUS_META_DESCRIPTION,
    CONTACTEZ_NOUS_PATH,
  ),
  robots: { index: true, follow: true },
}

export default function ContactezNousPage() {
  return (
    <>
      <VitrineJsonLd
        faqSource="none"
        description={CONTACTEZ_NOUS_META_DESCRIPTION}
        includeAggregateRating={false}
      />
      <VitrineContactezNous />
    </>
  )
}