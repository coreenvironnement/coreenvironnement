import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import { Tick02Icon } from "@hugeicons/core-free-icons"

import { professionnelsDechetteriesPassSection } from "@/lib/cdc/contenu-vitrine"

import { VITRINE_ICON_STROKE } from "./icons"
import { VitrineSectionHeader } from "./vitrine-section-header"

export function VitrineDechetteriesProPass() {
  const content = professionnelsDechetteriesPassSection

  return (
    <section
      id="dechetteries-pro"
      className="pro-dechetteries-pass border-t border-brand-border/50 bg-white pb-16 pt-10 sm:pb-20 sm:pt-12 lg:pb-[5.5rem] lg:pt-14"
      aria-labelledby="dechetteries-pro-title"
    >
      <div className="container-x">
        <div className="pro-dechetteries-pass__panel relative overflow-hidden rounded-[1.75rem] p-6 text-white sm:rounded-[2rem] sm:p-8 lg:p-10 xl:p-12">
          <div aria-hidden className="pro-dechetteries-pass__panel-glow pointer-events-none absolute inset-0" />

          <div className="relative flex flex-col items-center gap-6 text-center sm:gap-7">
            <VitrineSectionHeader
              className="pro-dechetteries-pass__header mx-auto w-full max-w-3xl !mb-0"
              align="center"
              onDark
              eyebrow={content.eyebrow}
              title={content.titre}
              titleId="dechetteries-pro-title"
              intro={
                <>
                  {content.introAvant}
                  <strong className="font-semibold text-white">{content.introAccent}</strong>
                  {content.introApres}
                </>
              }
            />

            <ul
              className="pro-dechetteries-pass__pills m-0 flex w-full list-none flex-col items-center gap-2.5 p-0 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-3"
              role="list"
            >
              {content.pills.map((pill) => (
                <li key={pill}>
                  <span className="pro-dechetteries-pass__pill inline-flex w-full min-h-11 items-center justify-center gap-2 rounded-full px-4 py-2.5 font-[family-name:var(--font-display)] text-[13px] font-medium tracking-[-0.01em] text-white/92 sm:w-auto sm:justify-start sm:text-[14px]">
                    <HugeiconsIcon
                      icon={Tick02Icon}
                      size={16}
                      strokeWidth={VITRINE_ICON_STROKE}
                      className="shrink-0 text-brand-green"
                      aria-hidden
                    />
                    {pill}
                  </span>
                </li>
              ))}
            </ul>

            <div className="pro-dechetteries-pass__actions flex w-full flex-col items-stretch justify-center gap-3 pt-1 sm:flex-row sm:items-center sm:justify-center sm:gap-4">
              <Link
                href={content.ctaPrimary.href}
                className="btn btn-accent flex min-h-12 w-full items-center justify-center px-5 text-[15px] sm:min-h-[3.25rem] sm:w-auto"
              >
                {content.ctaPrimary.label}
              </Link>
              <Link
                href={content.ctaSecondary.href}
                className="btn btn-ghost-light flex min-h-12 w-full items-center justify-center px-5 text-[15px] sm:min-h-[3.25rem] sm:w-auto"
              >
                {content.ctaSecondary.label}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}