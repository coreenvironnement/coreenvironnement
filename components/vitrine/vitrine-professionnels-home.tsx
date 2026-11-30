import { buildHeroImageAlt } from "@/lib/media/site-images"
import type { LocalPage } from "@/lib/seo/local-copy"
import {
  buildProLocalSeoVariant,
  getParticulierMirrorPath,
} from "@/lib/seo/pro-local-copy"
import { PROFESSIONNELS_HERO_VARIANT, type SeoVariant } from "@/lib/seo/landing-variants"

import { HeroBackdropImage } from "./hero-backdrop-image"
import { VitrineProfessionnelsHomeClient } from "./vitrine-professionnels-home-client"

export function VitrineProfessionnelsHome({
  localSeoData,
  seoVariant,
}: {
  localSeoData?: LocalPage
  seoVariant?: SeoVariant
}) {
  const variant = localSeoData
    ? buildProLocalSeoVariant(localSeoData)
    : (seoVariant ?? PROFESSIONNELS_HERO_VARIANT)

  const heroBackdrop = (
    <HeroBackdropImage
      alt={buildHeroImageAlt(localSeoData)}
      isParticulier={false}
    />
  )

  const particulierHref = localSeoData
    ? getParticulierMirrorPath(localSeoData)
    : undefined

  return (
    <VitrineProfessionnelsHomeClient
      heroBackdrop={heroBackdrop}
      seoVariant={variant}
      particulierHref={particulierHref}
      localSeoData={localSeoData}
    />
  )
}