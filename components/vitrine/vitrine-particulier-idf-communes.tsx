import Link from "next/link"

import { particulierAccueil } from "@/lib/cdc/contenu-vitrine"
import { HOME_EARLY_ALL_COMMUNES_LINK } from "@/lib/seo/early-local-links"

import { localLinkPillClass } from "./vitrine-early-local-links"

export function VitrineParticulierIdfCommunes() {
  const { titre, intro, departements, villesPhares } = particulierAccueil.idfCommunes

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
        {villesPhares.length > 0 ? (
          <>
            <p className="mt-8 text-sm font-semibold text-brand-navy">
              Eure-et-Loir et Oise — communes
            </p>
            <ul className="mt-3 flex flex-wrap justify-center gap-2">
              {villesPhares.map(({ slug, label }) => (
                <li key={slug}>
                  <Link href={`/location-benne/${slug}`} className={localLinkPillClass}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        ) : null}
        <p className="mt-5">
          <Link
            href={HOME_EARLY_ALL_COMMUNES_LINK.href}
            className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-green underline-offset-4 transition-colors hover:text-brand-navy hover:underline"
          >
            {HOME_EARLY_ALL_COMMUNES_LINK.label}
          </Link>
        </p>
      </nav>
    </section>
  )
}
