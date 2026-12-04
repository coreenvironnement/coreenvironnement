"use client"

import { TestimonialsSection } from "@/components/testimonials-section"
import type { LocalPage } from "@/lib/seo/local-copy"
import { PROFESSIONNELS_HERO_VARIANT, type SeoVariant } from "@/lib/seo/landing-variants"

import { VitrineAudienceSwitch } from "./vitrine-audience-switch"
import { VitrineOrderProvider } from "./order-context"
import { VitrineOrderModal } from "./order-modal"
import { VitrineEngagements } from "./vitrine-engagements"
import { VitrineFaq } from "./vitrine-faq"
import { VitrineZonesIntervention } from "./vitrine-zones-intervention"
import { VitrineFinalCta } from "./vitrine-final-cta"
import { VitrineFooter } from "./vitrine-footer"
import { VitrineHeader } from "./vitrine-header"
import { VitrineMobileActionBar } from "./vitrine-mobile-action-bar"
import { VitrineCoreFacts } from "./vitrine-core-facts"
import { VitrineHero } from "./vitrine-hero"
import { VitrineDechetteriesProPass } from "./vitrine-dechetteries-pro-pass"
import { VitrineSolutionsOperationnelles } from "./vitrine-solutions-operationnelles"
import { VitrineServices } from "./vitrine-sections"

export function VitrineProfessionnelsHomeClient({
  heroBackdrop,
  seoVariant = PROFESSIONNELS_HERO_VARIANT,
  particulierHref,
  localSeoData,
}: {
  heroBackdrop: React.ReactNode
  seoVariant?: SeoVariant
  particulierHref?: string
  localSeoData?: LocalPage
}) {
  return (
    <VitrineOrderProvider>
      <div className="vitrine-root vitrine--with-action-bar vitrine--mobile-centered vitrine--pro-home-mobile-centered min-h-screen">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[10px] focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-brand-navy focus:shadow-md"
        >
          Aller au contenu principal
        </a>

        <VitrineHeader />
        <main id="contenu">
          <VitrineHero
            seoVariant={seoVariant}
            heroOrderAudience="professionnel"
            heroBackdrop={heroBackdrop}
            localPage={localSeoData}
          />
          <VitrineCoreFacts audience="professionnel" />
          <VitrineServices />
          <VitrineEngagements />
          <VitrineSolutionsOperationnelles />
          <VitrineDechetteriesProPass />
          <TestimonialsSection vitrine proOnly />
          <VitrineFaq professionnelsPage />
          <VitrineZonesIntervention />
          <VitrineFinalCta />
          <VitrineAudienceSwitch mode="pro" particulierHref={particulierHref} />
        </main>
        <VitrineFooter />
        <VitrineOrderModal />
        <VitrineMobileActionBar />
      </div>
    </VitrineOrderProvider>
  )
}