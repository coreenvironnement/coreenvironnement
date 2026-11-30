import Image from "next/image"
import { Star } from "lucide-react"

import {
  SITE_GOOGLE_MAPS_PIN_SRC,
  SITE_GOOGLE_MAPS_URL,
  SITE_GOOGLE_RATING,
} from "@/lib/site"
import { cn } from "@/lib/utils"

type GoogleRatingBadgeProps = {
  className?: string
  /** Hero sombre, carte formulaire, ou bandeau sur fond vert pâle (témoignages). */
  variant?: "hero" | "card" | "temoignages"
  /** Texte court pour la zone de présentation du hero particulier. */
  compact?: boolean
  /** Segment intégré dans une bande de confiance (sans pill propre). */
  embedded?: boolean
  /** Masque les étoiles (ex. bandeau témoignages). */
  hideStars?: boolean
  /** Fiche Google (défaut : URL globale site). */
  mapsUrl?: string
}

function RatingStars({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center justify-center gap-0.5", className)} aria-hidden>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          strokeWidth={1}
          className="size-3.5 shrink-0 fill-amber-400 stroke-brand-navy sm:size-4"
        />
      ))}
    </span>
  )
}

export function GoogleRatingBadge({
  className,
  variant = "hero",
  compact = false,
  embedded = false,
  hideStars = false,
  mapsUrl = SITE_GOOGLE_MAPS_URL,
}: GoogleRatingBadgeProps) {
  const ratingLabel = SITE_GOOGLE_RATING.toLocaleString("fr-FR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  })

  const isCard = variant === "card"
  const isTemoignages = variant === "temoignages"
  const isLightSurface = isCard || isTemoignages
  const textPrimary = isLightSurface ? "text-brand-navy" : "text-white"
  const textSecondary = isLightSurface ? "text-brand-muted" : "text-white/85"
  const compactMobile = (compact || embedded) && !isTemoignages

  return (
    <a
      href={mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group inline-flex max-w-full items-center justify-center gap-2.5 rounded-full border px-3.5 py-1.5 backdrop-blur-md transition duration-300",
        isTemoignages
          ? "border-brand-green/16 bg-[color-mix(in_srgb,var(--color-brand-warm-field)_42%,white_58%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.88),0_6px_22px_-14px_rgba(14,32,16,0.14)] hover:border-brand-green/28 hover:bg-[color-mix(in_srgb,var(--color-brand-warm-field)_32%,white_68%)]"
          : isCard
            ? "border-brand-navy/10 bg-white/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_6px_20px_-10px_rgba(14,32,16,0.25)] hover:border-brand-green/25 hover:bg-white/90"
            : "border-white/22 bg-white/[0.1] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_10px_28px_-14px_rgba(0,0,0,0.45)] hover:border-white/38 hover:bg-white/[0.14]",
        compact && !isCard && "gap-2 px-3 py-1.5 sm:gap-2.5 sm:px-3.5",
        embedded &&
          "gap-1.5 border-0 bg-transparent px-0 py-0 shadow-none backdrop-blur-none hover:border-0 hover:bg-transparent",
        embedded && isCard && "min-h-0 items-center",
        compactMobile &&
          !embedded &&
          "max-lg:gap-1.5 max-lg:border-0 max-lg:bg-transparent max-lg:px-0 max-lg:py-0 max-lg:shadow-none max-lg:backdrop-blur-none hover:max-lg:border-0 hover:max-lg:bg-transparent",
        compactMobile &&
          !embedded &&
          isCard &&
          "max-lg:min-h-[1.75rem] max-lg:items-center max-lg:py-0",
        className
      )}
      aria-label={`Note Google ${ratingLabel} sur 5 - voir les avis sur Google Maps`}
    >
      <span
        className={cn(
          "flex size-8 shrink-0 items-center justify-center rounded-full bg-white p-1.5 shadow-sm sm:size-9",
          compactMobile && "max-lg:hidden",
          embedded && "hidden"
        )}
      >
        <Image
          src={SITE_GOOGLE_MAPS_PIN_SRC}
          alt=""
          width={28}
          height={28}
          className="size-6 object-contain sm:size-7"
          aria-hidden
        />
      </span>
      <span
        className={cn(
          "flex min-w-0 flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center",
          compactMobile && "max-lg:flex-nowrap max-lg:gap-1.5 max-lg:gap-y-0",
          embedded && "flex-nowrap gap-1.5 gap-y-0"
        )}
      >
        {!hideStars ? (
          <RatingStars
            className={cn(
              compactMobile && "max-lg:[&_svg]:size-[1.125rem]",
              embedded && "[&_svg]:size-3"
            )}
          />
        ) : null}
        <span
          className={cn(
            "hidden max-lg:inline text-[12px] font-semibold leading-none tracking-[-0.01em]",
            textPrimary,
            !compactMobile && "max-lg:hidden",
            compactMobile && isCard && "max-lg:text-[11px]",
            embedded &&
              "inline text-[11px] font-medium leading-none sm:text-[11px]"
          )}
        >
          {compactMobile && isCard && !embedded ? (
            <>
              Google
              <span className={cn("font-medium", textSecondary)}> {ratingLabel}</span>
            </>
          ) : embedded ? (
            <>
              {ratingLabel} sur 5
              <span className={cn("font-normal", textSecondary)}> · Avis Google</span>
            </>
          ) : compactMobile && isCard ? (
            <>
              Google
              <span className={cn("font-medium", textSecondary)}> {ratingLabel}</span>
            </>
          ) : (
            <>
              Note Google
              <span className={cn("font-medium", textSecondary)}> · {ratingLabel}</span>
            </>
          )}
        </span>
        <span
          className={cn(
            "text-[13px] font-semibold leading-snug tracking-[-0.01em] sm:text-[14px]",
            textPrimary,
            compactMobile && "max-lg:hidden",
            embedded && "hidden"
          )}
        >
          {ratingLabel} sur 5
          <span className={cn("font-medium", textSecondary)}>
            {" "}
            · Avis Google
          </span>
        </span>
      </span>
    </a>
  )
}
