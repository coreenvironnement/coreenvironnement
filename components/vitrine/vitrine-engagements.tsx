"use client"

import { HugeiconsIcon } from "@hugeicons/react"
import { Tick02Icon } from "@hugeicons/core-free-icons"

import { professionnelsEngagementsSection } from "@/lib/cdc/contenu-vitrine"

import { VITRINE_ICON_STROKE } from "./icons"
import { VitrineSectionHeader } from "./vitrine-section-header"

export function VitrineEngagements() {
  const content = professionnelsEngagementsSection
  const { comparatif } = content

  return (
    <section
      id="engagements"
      className="vitrine-section-warm border-t border-brand-border/60 py-12 sm:py-16 lg:py-20"
      aria-labelledby="engagements-title"
    >
      <div className="container-x">
        <VitrineSectionHeader
          className="pro-engagements__header mx-auto max-w-3xl"
          eyebrow={content.eyebrow}
          title={content.titre}
          titleId="engagements-title"
          intro={content.intro}
        />

        <div className="pro-engagements__comparatif mx-auto mt-8 sm:mt-10 lg:mt-12">
          <table
            className="pro-engagements__table hidden w-full border-collapse md:table"
            aria-label="Comparatif gestion traditionnelle et Core Environnement"
          >
            <thead>
              <tr>
                <th scope="col" className="pro-engagements__th pro-engagements__th--enjeux">
                  {comparatif.colonnes.enjeux}
                </th>
                <th
                  scope="col"
                  className="pro-engagements__th pro-engagements__th--traditionnelle"
                >
                  {comparatif.colonnes.traditionnelle}
                </th>
                <th scope="col" className="pro-engagements__th pro-engagements__th--core">
                  <span className="pro-engagements__th-core-label">
                    <span className="pro-engagements__th-core-dot" aria-hidden />
                    {comparatif.colonnes.core}
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {comparatif.lignes.map((ligne) => (
                <tr key={ligne.id}>
                  <th scope="row" className="pro-engagements__row-label">
                    {ligne.enjeu}
                  </th>
                  <td className="pro-engagements__cell pro-engagements__cell--traditionnel">
                    {ligne.traditionnel}
                  </td>
                  <td className="pro-engagements__cell pro-engagements__cell--core">
                    <span className="pro-engagements__core-value">
                      <HugeiconsIcon
                        icon={Tick02Icon}
                        size={16}
                        strokeWidth={VITRINE_ICON_STROKE}
                        className="pro-engagements__check shrink-0"
                        aria-hidden
                      />
                      <span>{ligne.core}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <ul
            className="pro-engagements__stack m-0 list-none space-y-4 p-0 md:hidden"
            role="list"
          >
            {comparatif.lignes.map((ligne) => (
              <li key={ligne.id}>
                <article className="pro-engagements__mobile-row">
                  <h3 className="pro-engagements__mobile-enjeu">{ligne.enjeu}</h3>
                  <div className="pro-engagements__mobile-blocks">
                    <div className="pro-engagements__mobile-block pro-engagements__mobile-block--traditionnel">
                      <p className="pro-engagements__mobile-block-label">
                        {comparatif.colonnes.traditionnelle}
                      </p>
                      <p className="pro-engagements__mobile-block-text">
                        {ligne.traditionnel}
                      </p>
                    </div>
                    <div className="pro-engagements__mobile-block pro-engagements__mobile-block--core">
                      <p className="pro-engagements__mobile-block-label">
                        {comparatif.colonnes.core}
                      </p>
                      <p className="pro-engagements__mobile-block-text">
                        <span className="pro-engagements__core-value">
                          <HugeiconsIcon
                            icon={Tick02Icon}
                            size={20}
                            strokeWidth={VITRINE_ICON_STROKE}
                            className="pro-engagements__check shrink-0"
                            aria-hidden
                          />
                          <span>{ligne.core}</span>
                        </span>
                      </p>
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}