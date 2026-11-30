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
        <p className="mt-6 text-sm text-brand-muted">
          Basés à{" "}
          <Link
            href="/location-benne/villepinte"
            className="font-medium text-brand-navy underline-offset-2 hover:text-brand-green hover:underline"
          >
            Villepinte
          </Link>{" "}
          en{" "}
          <Link
            href="/location-benne/93-seine-saint-denis"
            className="font-medium text-brand-navy underline-offset-2 hover:text-brand-green hover:underline"
          >
            Seine-Saint-Denis
          </Link>
          , nous intervenons dans toute l&apos;Île-de-France, l&apos;Oise et l&apos;Eure-et-Loir.
        </p>
      </nav>
    </section>
  )
}
