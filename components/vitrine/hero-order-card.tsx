"use client"

import { useEffect, useRef, useState } from "react"
import { ChevronRight } from "lucide-react"

import {
  AddressAutocomplete,
  type AddressGeocodeHit,
} from "@/components/order/address-autocomplete"
import {
  OrderAudienceToggle,
  ORDER_FIELD_SECTION_LABEL,
  type OrderAudience,
} from "@/components/order/order-audience-toggle"
import { useOrderAudienceSession } from "@/lib/auth/use-order-audience-session"
import { particulierAccueil } from "@/lib/cdc/contenu-vitrine"
import { getEntryPriceTtcParticulier } from "@/lib/seo/pricing-snapshot"
import { cn } from "@/lib/utils"

import { GoogleRatingBadge } from "./google-rating-badge"
import { HeroFormulaireLivraisonLottie } from "./hero-formulaire-livraison-lottie"
import { TrackdechetsOfficialBadge } from "./trackdechets-official-badge"
import { useVitrineOrder } from "./order-context"

type HeroOrderCardProps = {
  className?: string
  /** Présélectionne le profil (ex. page /professionnels). */
  defaultAudience?: OrderAudience
  googleMapsUrl?: string
}

export function HeroOrderCard({
  className,
  defaultAudience = "particulier",
  googleMapsUrl,
}: HeroOrderCardProps) {
  const { draft, patchDraft, openOrder } = useVitrineOrder()
  const sessionAudience = useOrderAudienceSession()
  const initialDefaultAppliedRef = useRef(false)

  useEffect(() => {
    if (sessionAudience.loading) {
      initialDefaultAppliedRef.current = false
      return
    }

    if (sessionAudience.locked && sessionAudience.audience) {
      if (draft.audience !== sessionAudience.audience) {
        patchDraft({ audience: sessionAudience.audience })
      }
      return
    }

    if (!initialDefaultAppliedRef.current) {
      initialDefaultAppliedRef.current = true
      patchDraft({ audience: defaultAudience })
    }
  }, [
    sessionAudience.loading,
    sessionAudience.locked,
    sessionAudience.audience,
    defaultAudience,
    draft.audience,
    patchDraft,
  ])

  const showAudienceToggle = !sessionAudience.locked
  const [addressError, setAddressError] = useState<string | null>(null)

  const audience = draft.audience ?? defaultAudience
  const address = draft.address
  const selectedAddress = draft.selectedAddress
  const isPro = audience === "professionnel"

  const minTtc = getEntryPriceTtcParticulier()
  const minTtcLabel =
    Number.isFinite(minTtc) && minTtc > 0
      ? minTtc.toLocaleString("fr-FR", { maximumFractionDigits: 0 })
      : null

  const heroAudienceHrefs: Partial<Record<OrderAudience, string>> =
    defaultAudience === "professionnel"
      ? { particulier: particulierAccueil.switchParticulier.href }
      : { professionnel: particulierAccueil.switchPro.href }

  const handleAudience = (value: OrderAudience) => {
    patchDraft({ audience: value })
    setAddressError(null)
  }

  const handleAddressSelect = (hit: AddressGeocodeHit) => {
    patchDraft({ address: hit.label, selectedAddress: hit })
    setAddressError(null)
  }

  const continueToModal = () => {
    setAddressError(null)
    if (!address.trim().length) {
      setAddressError("Indiquez l’adresse de livraison de la benne.")
      return
    }
    if (!selectedAddress) {
      setAddressError(
        "Sélectionnez une adresse dans la liste (Île-de-France uniquement)."
      )
      return
    }
    openOrder({ intentStart: "waste" })
  }

  return (
    <div
      className={cn(
        "hero-order-card order-tunnel-form relative z-20 flex w-full flex-col gap-5 p-5 max-lg:items-center max-lg:gap-3 max-lg:text-center sm:gap-5 sm:p-6 lg:items-stretch lg:text-left",
        className
      )}
      aria-labelledby="hero-order-card-title"
    >
      <div
        className={cn(
          "flex w-full flex-col gap-2 max-lg:items-center",
          isPro ? "items-center" : "lg:items-stretch"
        )}
      >
        <HeroFormulaireLivraisonLottie />
        <h2
          id="hero-order-card-title"
          className={cn(
            "w-full text-[17px] font-bold leading-snug tracking-[-0.02em] text-brand-navy sm:text-[18px]",
            isPro ? "text-center" : "max-lg:text-center lg:text-left"
          )}
        >
          {isPro
            ? "Votre devis en 2 minutes"
            : "Trouvez votre benne et consultez son tarif"}
        </h2>
      </div>

      <div className="w-full">
        {showAudienceToggle ? (
          <OrderAudienceToggle
            variant="hero"
            audience={audience}
            onChange={handleAudience}
            hrefForAudience={heroAudienceHrefs}
          />
        ) : (
          <p className="rounded-xl bg-white/60 px-3 py-2 text-center text-[13px] font-medium text-brand-navy">
            {isPro ? "Demande professionnelle" : "Commande particulier"}
          </p>
        )}
      </div>

      <div className="w-full space-y-2">
        <p
          className={cn(
            ORDER_FIELD_SECTION_LABEL,
            "text-center text-[15px] sm:text-[15px]"
          )}
        >
          {isPro ? "Adresse de livraison" : "Où faut-il livrer la benne ?"}
        </p>
        <AddressAutocomplete
          id="hero-order-address"
          className="hero-order-card__address"
          value={address}
          selected={selectedAddress}
          placeholder="Saisissez l’adresse de livraison"
          onValueChange={(next) => {
            patchDraft({ address: next, selectedAddress: null })
            setAddressError(null)
          }}
          onSelect={handleAddressSelect}
          onClearSelection={() => patchDraft({ selectedAddress: null })}
          aria-invalid={addressError !== null}
          aria-describedby={
            addressError ? "hero-order-address-error" : "hero-order-address-hint"
          }
          inputClassName="hero-order-card__address-input h-12 rounded-xl text-left"
          warmSurface={false}
        />
        {addressError ? (
          <p
            id="hero-order-address-error"
            className="text-center text-xs font-medium text-amber-800"
            role="alert"
          >
            {addressError}
          </p>
        ) : (
          <p
            id="hero-order-address-hint"
            className="text-center text-[12px] leading-snug text-brand-muted sm:text-[13px]"
          >
            {isPro
              ? "Indiquez l’adresse d’intervention pour afficher les options possibles."
              : "Indiquez votre adresse pour afficher bennes et tarifs de votre secteur."}
          </p>
        )}
      </div>

      {isPro ? (
        <div
          className="hero-order-card__trust-badges flex w-full max-w-full flex-nowrap items-center justify-center gap-2 rounded-full border border-brand-navy/[0.08] bg-white/50 px-2.5 py-1 text-[11px] shadow-[0_1px_2px_rgb(14_32_16/0.035)] sm:gap-2.5 sm:px-3 lg:w-fit lg:justify-start"
          role="group"
          aria-label="Réassurance : avis Google et traçabilité Trackdéchets"
        >
          <GoogleRatingBadge
            variant="card"
            compact
            embedded
            className="min-h-0 min-w-0 shrink justify-center"
            mapsUrl={googleMapsUrl}
          />
          <span
            className="hero-order-card__trust-sep h-3 w-px shrink-0 bg-brand-navy/10"
            aria-hidden
          />
          <TrackdechetsOfficialBadge
            variant="card"
            compact
            embedded
            className="min-h-0 min-w-0 shrink justify-center"
          />
        </div>
      ) : null}

      <button
        type="button"
        className="hero-order-card__cta group flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#2b7f2e] px-4 py-3 text-[15px] font-semibold leading-snug text-white shadow-[0_8px_24px_-8px_rgb(14_32_16/0.45)] transition-colors hover:bg-brand-green-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 sm:text-base"
        onClick={continueToModal}
      >
        <span className="min-w-0 flex-1">
          {isPro ? "Obtenir un tarif" : "Voir les bennes et les tarifs"}
        </span>
        <ChevronRight
          className="size-5 shrink-0 transition-transform group-hover:translate-x-0.5"
          strokeWidth={2.25}
          aria-hidden
        />
      </button>

      <div
        className={cn(
          "hero-order-card__footer text-center leading-snug",
          isPro
            ? "text-[11px] text-brand-muted sm:text-xs"
            : "hero-order-card__footer--price max-lg:-mt-0.5 max-lg:pt-0 lg:pt-4 lg:text-[15px] lg:font-semibold lg:text-brand-navy lg:text-base"
        )}
      >
        {isPro ? (
          <p>
            Nous vérifions l’accès et le type de déchets avant livraison. Facturation
            et conditions de règlement précisées avec notre équipe.
          </p>
        ) : (
          <>
            <div className="flex justify-center lg:hidden">
              <GoogleRatingBadge variant="card" compact mapsUrl={googleMapsUrl} />
            </div>
            <p className="hidden lg:block">
              {minTtcLabel
                ? `Dès ${minTtcLabel} € TTC`
                : "Le tarif dépend de votre adresse, des déchets et de la benne choisie."}
            </p>
          </>
        )}
      </div>
    </div>
  )
}
