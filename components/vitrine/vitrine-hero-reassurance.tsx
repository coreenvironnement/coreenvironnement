"use client"

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type TouchEvent,
} from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  ClipboardCheckIcon,
  CreditCardValidationIcon,
  CustomerService01Icon,
  PackageDimensions01Icon,
  Timer02Icon,
} from "@hugeicons/core-free-icons"

import type { OrderAudience } from "@/components/order/order-audience-toggle"
import {
  heroReassuranceParticulier,
  heroReassuranceProfessionnel,
  type HeroReassuranceParticulierIconId,
  type HeroReassuranceProfessionnelIconId,
} from "@/lib/cdc/contenu-vitrine"
import { cn } from "@/lib/utils"

import { VITRINE_ICON_STROKE } from "./icons"

type HeroReassuranceIconId =
  | HeroReassuranceParticulierIconId
  | HeroReassuranceProfessionnelIconId

type ReassuranceItem = {
  iconId: HeroReassuranceIconId
  label: string
  description: string
}

const HERO_REASSURANCE_ICONS = {
  "prix-tout-compris": CreditCardValidationIcon,
  "livraison-24h": Timer02Icon,
  "benne-adaptee": PackageDimensions01Icon,
  "intervention-24h": Timer02Icon,
  "suivi-commande": ClipboardCheckIcon,
  "interlocuteur-dedie": CustomerService01Icon,
} as const satisfies Record<
  HeroReassuranceIconId,
  typeof CreditCardValidationIcon
>

const REASSURANCE_PARTICULIER: ReassuranceItem[] =
  heroReassuranceParticulier.map((item) => ({
    iconId: item.icone,
    label: item.titre,
    description: item.corps,
  }))

const REASSURANCE_PROFESSIONNEL: ReassuranceItem[] =
  heroReassuranceProfessionnel.map((item) => ({
    iconId: item.icone,
    label: item.titre,
    description: item.corps,
  }))

const AUTO_PLAY_MS = 5000
const RESUME_AFTER_MS = 4000
const SWIPE_THRESHOLD_PX = 48
const SLIDE_TRANSITION_MS = 320

type SlideTransitionDirection = "next" | "prev"

type VitrineHeroReassuranceProps = {
  className?: string
  audience?: OrderAudience
}

export function VitrineHeroReassurance({
  className,
  audience = "particulier",
}: VitrineHeroReassuranceProps) {
  const reassurance =
    audience === "professionnel"
      ? REASSURANCE_PROFESSIONNEL
      : REASSURANCE_PARTICULIER

  const [activeIndex, setActiveIndex] = useState(0)
  const [previousIndex, setPreviousIndex] = useState(0)
  const [slideDirection, setSlideDirection] =
    useState<SlideTransitionDirection>("next")
  const activeIndexRef = useRef(0)
  const pauseUntilRef = useRef(0)
  const resumeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const touchStartXRef = useRef<number | null>(null)
  const carouselRef = useRef<HTMLDivElement>(null)
  const reducedMotionRef = useRef(false)

  const slideCount = reassurance.length

  const pauseAutoPlay = useCallback((durationMs = RESUME_AFTER_MS) => {
    pauseUntilRef.current = Date.now() + durationMs
    if (resumeTimeoutRef.current) {
      clearTimeout(resumeTimeoutRef.current)
    }
    resumeTimeoutRef.current = setTimeout(() => {
      pauseUntilRef.current = 0
    }, durationMs)
  }, [])

  const transitionToSlide = useCallback(
    (index: number, direction: SlideTransitionDirection) => {
      const normalized =
        ((index % slideCount) + slideCount) % slideCount
      const current = activeIndexRef.current
      if (normalized === current) return
      setPreviousIndex(current)
      setSlideDirection(direction)
      setActiveIndex(normalized)
    },
    [slideCount]
  )

  const goToSlide = useCallback(
    (index: number, direction: SlideTransitionDirection = "next") => {
      transitionToSlide(index, direction)
    },
    [transitionToSlide]
  )

  const goNext = useCallback(() => {
    transitionToSlide(activeIndex + 1, "next")
  }, [activeIndex, transitionToSlide])

  const goPrev = useCallback(() => {
    transitionToSlide(activeIndex - 1, "prev")
  }, [activeIndex, transitionToSlide])

  useEffect(() => {
    activeIndexRef.current = activeIndex
  }, [activeIndex])

  useEffect(() => {
    if (previousIndex === activeIndex) return
    const timeoutId = window.setTimeout(() => {
      setPreviousIndex(activeIndex)
    }, SLIDE_TRANSITION_MS)
    return () => window.clearTimeout(timeoutId)
  }, [previousIndex, activeIndex])

  useEffect(() => {
    setActiveIndex(0)
    setPreviousIndex(0)
    activeIndexRef.current = 0
  }, [audience])

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    const syncReducedMotion = () => {
      reducedMotionRef.current = mediaQuery.matches
    }
    syncReducedMotion()
    mediaQuery.addEventListener("change", syncReducedMotion)

    if (mediaQuery.matches) return () => {
      mediaQuery.removeEventListener("change", syncReducedMotion)
    }

    const tick = () => {
      if (Date.now() < pauseUntilRef.current) return
      const current = activeIndexRef.current
      const next = (current + 1) % slideCount
      setPreviousIndex(current)
      setSlideDirection("next")
      setActiveIndex(next)
    }

    const intervalId = window.setInterval(tick, AUTO_PLAY_MS)

    return () => {
      window.clearInterval(intervalId)
      mediaQuery.removeEventListener("change", syncReducedMotion)
      if (resumeTimeoutRef.current) {
        clearTimeout(resumeTimeoutRef.current)
      }
    }
  }, [slideCount])

  const onCarouselKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault()
      goNext()
      pauseAutoPlay()
    } else if (event.key === "ArrowLeft") {
      event.preventDefault()
      goPrev()
      pauseAutoPlay()
    } else if (event.key === "Home") {
      event.preventDefault()
      goToSlide(0, activeIndex > 0 ? "prev" : "next")
      pauseAutoPlay()
    } else if (event.key === "End") {
      event.preventDefault()
      goToSlide(
        slideCount - 1,
        activeIndex < slideCount - 1 ? "next" : "prev"
      )
      pauseAutoPlay()
    }
  }

  const onTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = event.changedTouches[0]?.clientX ?? null
    pauseAutoPlay()
  }

  const onTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const startX = touchStartXRef.current
    touchStartXRef.current = null
    if (startX == null) return

    const endX = event.changedTouches[0]?.clientX
    if (endX == null) return

    const delta = endX - startX
    if (Math.abs(delta) < SWIPE_THRESHOLD_PX) return

    if (delta < 0) {
      goNext()
    } else {
      goPrev()
    }
    pauseAutoPlay()
  }

  const renderReassuranceIcon = (item: ReassuranceItem, size: 20 | 22 | 24) => (
    <HugeiconsIcon
      icon={HERO_REASSURANCE_ICONS[item.iconId]}
      size={size}
      strokeWidth={VITRINE_ICON_STROKE}
      className="text-white"
      aria-hidden
    />
  )

  const mobileSlideId = (index: number) => `hero-reassurance-slide-${index}`

  const navButtonClass =
    "hero-reassurance-carousel__nav-btn inline-flex size-11 min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/[0.08] text-white transition-colors hover:bg-white/[0.14] active:bg-white/[0.14] focus-visible:outline-none"

  return (
    <aside
      aria-label="Nos engagements"
      className={cn("animate-fade-up relative isolate w-full", className)}
      style={{ animationDelay: "380ms" }}
    >
      <div className="hero-reassurance-carousel-wrap relative md:hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
        />

        <div
          ref={carouselRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Arguments de réassurance"
          tabIndex={0}
          onKeyDown={onCarouselKeyDown}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          onPointerDown={() => pauseAutoPlay()}
          onFocus={() => pauseAutoPlay()}
          className="hero-reassurance-carousel relative bg-[linear-gradient(180deg,#1a3d1c_0%,#122a14_48%,#0c1810_100%)] outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/25"
        >
          <div className="hero-reassurance-carousel__stage grid grid-cols-1 grid-rows-1">
            {reassurance.map((item, index) => {
              const isTransitioning = previousIndex !== activeIndex
              const isActive = index === activeIndex
              const isEntering = isTransitioning && isActive
              const isExiting = isTransitioning && index === previousIndex

              return (
              <div
                key={item.label}
                id={mobileSlideId(index)}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} sur ${slideCount}`}
                aria-hidden={!isActive}
                inert={!isActive ? true : undefined}
                className={cn(
                  "hero-reassurance-carousel__slide col-start-1 row-start-1 flex w-full flex-row items-center gap-3 px-4 py-2.5 text-left sm:gap-3.5 sm:px-5",
                  isEntering && "hero-reassurance-carousel__slide--entering",
                  isExiting && "hero-reassurance-carousel__slide--exiting",
                  isActive &&
                    !isEntering &&
                    "hero-reassurance-carousel__slide--active",
                  !isActive &&
                    !isExiting &&
                    "hero-reassurance-carousel__slide--inactive",
                  (isEntering || isExiting) &&
                    `hero-reassurance-carousel__slide--dir-${slideDirection}`
                )}
              >
                <span className="hero-reassurance-carousel__slide-icon flex size-11 shrink-0 items-center justify-center self-center rounded-[10px] border border-white/[0.1] bg-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-[2px]">
                  {renderReassuranceIcon(item, 22)}
                </span>
                <div className="hero-reassurance-carousel__slide-body min-w-0 flex-1">
                  <p className="text-[15px] font-semibold leading-snug tracking-[-0.01em] text-white">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-[12px] leading-snug text-[#b5d0b8] sm:text-[13px]">
                    {item.description}
                  </p>
                </div>
              </div>
            )})}
          </div>

          <div className="hero-reassurance-carousel__nav flex items-center justify-center gap-3 px-4 pb-2.5 pt-0">
            <button
              type="button"
              aria-label="Slide précédent"
              className={navButtonClass}
              onClick={() => {
                goPrev()
                pauseAutoPlay()
              }}
            >
              <HugeiconsIcon
                icon={ArrowLeft01Icon}
                size={20}
                strokeWidth={VITRINE_ICON_STROKE}
                aria-hidden
              />
            </button>
            <button
              type="button"
              aria-label="Slide suivant"
              className={navButtonClass}
              onClick={() => {
                goNext()
                pauseAutoPlay()
              }}
            >
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                size={20}
                strokeWidth={VITRINE_ICON_STROKE}
                aria-hidden
              />
            </button>
          </div>
        </div>
      </div>

      <div
        role="list"
        className="relative hidden bg-[linear-gradient(180deg,#1a3d1c_0%,#122a14_48%,#0c1810_100%)] md:block"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
        />

        <div className="container-x relative grid grid-cols-3 py-7 lg:py-8">
          {reassurance.map((item, index) => (
            <div
              key={item.label}
              role="listitem"
              className={cn(
                "flex items-start gap-4 px-6 lg:gap-5 lg:px-8 xl:px-10",
                index > 0 && "border-l border-white/[0.06]"
              )}
            >
              <span className="flex size-14 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-[2px] lg:size-[3.75rem] lg:rounded-[0.875rem]">
                {renderReassuranceIcon(item, 24)}
              </span>
              <div className="min-w-0 pt-0.5">
                <p className="text-[15px] font-semibold leading-snug tracking-[-0.01em] text-white lg:text-base">
                  {item.label}
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-slate-300 lg:mt-1.5">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  )
}
