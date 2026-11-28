import type { Metadata } from "next"

import { LegalPageShell } from "@/components/legal-page"
import { VitrinePublicShell } from "@/components/vitrine/vitrine-public-shell"
import { politiqueConfidentialiteSections } from "@/lib/legal"
import { publicPageMetadata } from "@/lib/seo/public-page"
import { SITE_ORG_NAME } from "@/lib/site"

export const metadata: Metadata = publicPageMetadata(
  "Politique de confidentialité",
  `Politique de confidentialité et protection des données - ${SITE_ORG_NAME}.`,
  "/politique-confidentialite",
)

export default function PolitiqueConfidentialitePage() {
  return (
    <VitrinePublicShell>
      <LegalPageShell
        title="Politique de confidentialité"
        intro="Cette page décrit comment CORE ENVIRONNEMENT traite vos données personnelles, notamment celles du formulaire compte professionnel et des commandes en ligne."
        sections={politiqueConfidentialiteSections}
      />
    </VitrinePublicShell>
  )
}
