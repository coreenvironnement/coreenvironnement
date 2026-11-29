import Link from "next/link"

import { particulierAccueil } from "@/lib/cdc/contenu-vitrine"

import { localLinkPillClass } from "./vitrine-early-local-links"

export function VitrineParticulierIdfCommunes() {
  const { titre, intro, departements } = particulierAccueil.idfCommunes

  return (
    <section
      id="zones"
      className="vitrine-particulier-idf-communes border-t border-brand-border/60 bg-brand-bg-alt py-10 sm:py-12"
      aria-labelledby="particulier-idf-communes-title"
    >
      <nav
        className="container-x text-center"
        aria-label="Départements desservis"
      >
        <h2
          id="particulier-idf-communes-title"
          className="section-title text-balance text-brand-navy"
        >
          {titre}
        </h2>
        <p className="vitrine-section-intro mx-auto max-w-2xl">{intro}</p>
        <ul className="mt-6 flex flex-wrap justify-center gap-2">
          {departements.map(({ slug, label }) => (
            <li key={slug}>
              <Link href={`/location-benne/${slug}`} className={localLinkPillClass}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  )
}
