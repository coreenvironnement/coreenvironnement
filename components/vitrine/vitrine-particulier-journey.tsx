"use client"

import Link from "next/link"
import { ChevronRight } from "lucide-react"

import { particulierAccueil } from "@/lib/cdc/contenu-vitrine"
import { PARCOURS_LOTTIE_BY_NUM } from "@/lib/vitrine/parcours-lottie-steps"

import { ParcoursLottieStepCard } from "./parcours-lottie-step-card"
import { useVitrineOrder } from "./order-context"
import { VitrineSectionHeader } from "./vitrine-section-header"

const PARCOURS_LOTTIE_CAPTION_NUMS = new Set(["01", "02", "03", "04"])

const STEP_LINK_CLASS =
  "inline-block font-[family-name:var(--font-body)] text-[15px] font-medium text-brand-navy underline underline-offset-2 transition-colors hover:text-brand-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/40 focus-visible:ring-offset-2"

export function VitrineParticulierJourney() {
  const { parcours } = particulierAccueil
  const { openOrder, openVolumeEstimator } = useVitrineOrder()

  const step01 = parcours.etapes[0]
  const lien =
    step01 && "lien" in step01 && step01.lien
      ? (step01.lien as
          | { label: string; href: string }
          | { label: string; action: "volume-estimator" })
      : null

  return (
    <section
      id="parcours"
      className="border-t border-brand-border/80 bg-brand-bg py-12 sm:py-16"
      aria-labelledby="parcours-title"
    >
      <div className="container-x">
        <VitrineSectionHeader
          className="mx-auto max-w-3xl"
          eyebrow={parcours.eyebrow}
          title={parcours.titre}
          titleId="parcours-title"
          intro={parcours.intro}
        />

        <ol className="parcours-lottie-grid mx-auto mt-10 grid max-w-4xl list-none grid-cols-1 gap-4 p-0 sm:gap-5 md:mt-12 md:grid-cols-2 md:gap-5 lg:gap-6">
          {parcours.etapes.map((step) => {
            const src = PARCOURS_LOTTIE_BY_NUM[step.num]
            if (!src) return null
            return (
              <ParcoursLottieStepCard
                key={step.num}
                num={step.num}
                titre={step.titre}
                animationSrc={src}
                description={
                  PARCOURS_LOTTIE_CAPTION_NUMS.has(step.num)
                    ? step.texte
                    : undefined
                }
              />
            )
          })}
        </ol>

        <div className="parcours-cta mt-6 md:mt-8">
          <button
            type="button"
            onClick={() => openOrder({ intentStart: "waste" })}
            className="group flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#2b7f2e] px-4 py-3 font-[family-name:var(--font-body)] text-[15px] font-semibold leading-snug text-white shadow-[0_8px_24px_-8px_rgb(14_32_16/0.45)] transition-colors hover:bg-brand-green-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 sm:text-base md:mx-auto md:max-w-sm lg:max-w-md"
          >
            <span className="min-w-0 flex-1 text-center">{parcours.cta}</span>
            <ChevronRight
              className="size-5 shrink-0 transition-transform group-hover:translate-x-0.5"
              strokeWidth={2.25}
              aria-hidden
            />
          </button>
        </div>

        {lien ? (
          <p className="parcours-volume-link mt-5 text-center md:mt-6">
            {"action" in lien && lien.action === "volume-estimator" ? (
              <button
                type="button"
                className={`${STEP_LINK_CLASS} cursor-pointer border-0 bg-transparent p-0`}
                onClick={() => openVolumeEstimator()}
              >
                {lien.label}
              </button>
            ) : (
              <Link
                href={"href" in lien ? lien.href : "#"}
                className={STEP_LINK_CLASS}
              >
                {lien.label}
              </Link>
            )}
          </p>
        ) : null}
      </div>
    </section>
  )
}
