"use client"

import Link from "next/link"

import {
  buildCoreBusinessSummary,
  buildCoreFactsLines,
  type SchemaAudience,
} from "@/lib/seo/core-facts"

type VitrineCoreFactsProps = {
  audience: SchemaAudience
}

export function VitrineCoreFacts({ audience }: VitrineCoreFactsProps) {
  const lines = buildCoreFactsLines(audience)
  const titleId = "core-facts-title"

  return (
    <section
      id="core-facts"
      className="border-b border-brand-border/70 bg-brand-bg-alt/90 py-5 sm:py-6"
      aria-labelledby={titleId}
    >
      <div className="container-x">
        <h2
          id={titleId}
          className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-green"
        >
          Informations clés CORE Environnement
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-brand-navy">
          {buildCoreBusinessSummary(audience)}
        </p>
        <dl className="mt-3 grid gap-3 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-2.5">
          {lines.map(({ term, detail }) => (
            <div key={term} className="min-w-0">
              <dt className="text-[11px] font-semibold uppercase tracking-wide text-brand-muted">
                {term}
              </dt>
              <dd className="mt-0.5 text-sm leading-snug text-brand-navy">{detail}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-brand-muted">
          {audience === "particulier" ? (
            <>
              Vous gérez un chantier ou des volumes réguliers ?{" "}
              <Link
                href="/professionnels"
                className="font-medium text-brand-navy underline-offset-2 hover:text-brand-green hover:underline"
              >
                Voir l&apos;offre professionnels
              </Link>
              .
            </>
          ) : (
            <>
              Vous êtes un particulier ?{" "}
              <Link
                href="/"
                className="font-medium text-brand-navy underline-offset-2 hover:text-brand-green hover:underline"
              >
                Commander en ligne sur l&apos;accueil particulier
              </Link>
              .
            </>
          )}
        </p>
      </div>
    </section>
  )
}