"use client"

import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"

import {
  professionnelsSolutionsOperationnelles,
  type ProfessionnelsSolutionsPillVariant,
} from "@/lib/cdc/contenu-vitrine"
import { cn } from "@/lib/utils"

import { VITRINE_ICON_STROKE } from "./icons"
import { useVitrineOrder } from "./order-context"
import { VitrineSectionHeader } from "./vitrine-section-header"

const PILL_CLASS: Record<ProfessionnelsSolutionsPillVariant, string> = {
  green: "pro-solutions-operationnelles__pill--green",
  amber: "pro-solutions-operationnelles__pill--amber",
  slate: "pro-solutions-operationnelles__pill--slate",
}

export function VitrineSolutionsOperationnelles() {
  const content = professionnelsSolutionsOperationnelles
  const { openOrder, patchDraft } = useVitrineOrder()

  const handleCta = () => {
    patchDraft({ audience: "professionnel" })
    openOrder({ intentStart: "waste" })
  }

  return (
    <section
      id="fonctionnement"
      className="pro-solutions-operationnelles border-t border-brand-border/50 bg-white pb-16 pt-16 max-sm:pt-[5.75rem] sm:py-20 lg:py-[5.5rem]"
      aria-labelledby="fonctionnement-title"
    >
      <div className="container-x">
        <div className="pro-solutions-operationnelles__top mx-auto max-w-3xl text-center">
          <VitrineSectionHeader
            className="pro-solutions-operationnelles__header !mb-4 sm:!mb-5"
            eyebrow={content.eyebrow}
            title={content.titre}
            titleId="fonctionnement-title"
          />
          <div className="pro-solutions-operationnelles__cta-wrap flex justify-center">
            <button
              type="button"
              onClick={handleCta}
              className="pro-solutions-operationnelles__cta group mx-auto flex min-h-[3rem] w-full items-center justify-center gap-2 rounded-full border border-brand-green/35 bg-brand-green/[0.08] px-5 py-2.5 font-[family-name:var(--font-display)] text-[14px] font-semibold tracking-[-0.01em] text-brand-navy transition-colors hover:border-brand-green hover:bg-brand-green/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 sm:w-auto sm:text-[15px]"
            >
              <span>{content.cta}</span>
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                size={18}
                strokeWidth={VITRINE_ICON_STROKE}
                className="shrink-0 text-brand-green transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden
              />
            </button>
          </div>
        </div>

        <ul
          className="pro-solutions-operationnelles__grid m-0 mt-8 list-none space-y-4 p-0 sm:mt-10 lg:mt-12 lg:grid lg:grid-cols-3 lg:gap-5 lg:space-y-0 xl:gap-6"
          role="list"
        >
          {content.cartes.map((carte) => (
            <li key={carte.id} className="h-full">
              <article
                className={cn(
                  "pro-solutions-operationnelles__card card-vitrine flex h-full flex-col border-[#dce5df] bg-white p-5 sm:p-6"
                )}
              >
                <span
                  className={cn(
                    "pro-solutions-operationnelles__pill mb-4 inline-flex w-fit max-w-full rounded-full px-3 py-1 font-[family-name:var(--font-display)] text-[11px] font-semibold tracking-[-0.01em] sm:text-[12px]",
                    PILL_CLASS[carte.pillVariant]
                  )}
                >
                  {carte.pill}
                </span>
                <h3 className="pro-solutions-operationnelles__card-title m-0 font-[family-name:var(--font-display)] text-[17px] font-semibold tracking-[-0.02em] text-brand-navy sm:text-[18px]">
                  {carte.titre}
                </h3>
                <p className="pro-solutions-operationnelles__card-text m-0 mt-3 text-[14px] leading-relaxed text-brand-muted sm:text-[15px] sm:leading-[1.65]">
                  {carte.texte}
                </p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}