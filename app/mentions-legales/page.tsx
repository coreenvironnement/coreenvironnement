import type { Metadata } from "next"

import { LegalPageShell } from "@/components/legal-page"
import { VitrinePublicShell } from "@/components/vitrine/vitrine-public-shell"
import { mentionsLegalesSections } from "@/lib/legal"
import { publicPageMetadata } from "@/lib/seo/public-page"
import { SITE_ORG_NAME } from "@/lib/site"

export const metadata: Metadata = {
  ...publicPageMetadata(
    "Mentions légales",
    `Mentions légales du site ${SITE_ORG_NAME}.`,
    "/mentions-legales",
  ),
  robots: { index: false, follow: false },
}

export default function MentionsLegalesPage() {
  return (
    <VitrinePublicShell>
      <LegalPageShell
        title="Mentions légales"
        intro="Informations légales relatives à l'édition et à l'hébergement du site CORE ENVIRONNEMENT."
        sections={mentionsLegalesSections}
      />
    </VitrinePublicShell>
  )
}
