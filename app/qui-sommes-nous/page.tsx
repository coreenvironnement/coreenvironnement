import type { Metadata } from "next"

import { VitrineJsonLd } from "@/components/seo/vitrine-json-ld"
import { VitrineQuiSommesNous } from "@/components/vitrine/vitrine-qui-sommes-nous"
import {
  QUI_SOMMES_NOUS_META_DESCRIPTION,
  QUI_SOMMES_NOUS_META_TITLE,
  QUI_SOMMES_NOUS_PATH,
} from "@/lib/seo/qui-sommes-nous-content"
import { publicPageMetadata } from "@/lib/seo/public-page"

export const metadata: Metadata = {
  ...publicPageMetadata(
    QUI_SOMMES_NOUS_META_TITLE,
    QUI_SOMMES_NOUS_META_DESCRIPTION,
    QUI_SOMMES_NOUS_PATH,
  ),
  robots: { index: false, follow: false },
}

export default function QuiSommesNousPage() {
  return (
    <>
      <VitrineJsonLd
        faqSource="none"
        description={QUI_SOMMES_NOUS_META_DESCRIPTION}
        includeAggregateRating={false}
      />
      <VitrineQuiSommesNous />
    </>
  )
}