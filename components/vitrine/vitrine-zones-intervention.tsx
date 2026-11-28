import Link from "next/link"

import { professionnelsZonesInterventionSection } from "@/lib/cdc/contenu-vitrine"

import { localLinkPillClass } from "./vitrine-early-local-links"
import { VitrineSectionHeader } from "./vitrine-section-header"

export function VitrineZonesIntervention() {
  const content = professionnelsZonesInterventionSection

  return (
    <section
      id="zones-intervention"
      className="pro-zones-intervention border-t border-brand-border/60 bg-brand-bg-alt py-10 sm:py-12 lg:py-14"
      aria-labelledby="zones-intervention-title"
    >
      <div className="container-x">
        <VitrineSectionHeader
          className="pro-zones-intervention__header mx-auto max-w-3xl"
          title={content.titre}
          titleId="zones-intervention-title"
          intro={content.intro}
        />

        <nav className="mt-8 sm:mt-10" aria-label="Départements desservis pour les professionnels">
          <ul className="pro-zones-intervention__grid mx-auto grid max-w-4xl list-none grid-cols-2 gap-2 p-0 sm:gap-3 lg:grid-cols-3 lg:gap-4">
            {content.departements.map(({ label, href, deptCode }) => (
              <li key={deptCode} className="min-w-0">
                <Link
                  href={href}
                  className={`${localLinkPillClass} w-full justify-center text-center`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}