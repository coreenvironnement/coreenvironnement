import type { ReactNode } from "react"

import Link from "next/link"

import {
  LOCATION_BENNE_IDF_CONTACT_HREF,
  LOCATION_BENNE_IDF_CORE_PRICING_NOTE,
  LOCATION_BENNE_IDF_DEPARTMENT_LABELS,
  LOCATION_BENNE_IDF_DEPARTMENT_SLUGS,
  LOCATION_BENNE_IDF_FAQ,
  LOCATION_BENNE_IDF_H1,
  LOCATION_BENNE_IDF_INTRO,
  LOCATION_BENNE_IDF_MARKET_PRICE_DISCLAIMER,
  LOCATION_BENNE_IDF_MARKET_PRICE_ROWS,
  LOCATION_BENNE_IDF_ORDER_HREF,
  LOCATION_BENNE_IDF_TOC,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_HREF,
} from "@/lib/seo/location-benne-idf-guide-content"

import { VitrineFooter } from "./vitrine-footer"
import { VITRINE_HEADER_CONTENT_OFFSET_CLASS, VITRINE_SCROLL_MARGIN_CLASS } from "./header-layout"
import { VitrineHeader } from "./vitrine-header"
import { VitrineMobileActionBar } from "./vitrine-mobile-action-bar"
import { VitrineOrderModal } from "./order-modal"
import { VitrineOrderProvider } from "./order-context"

const BREADCRUMBS = [
  { href: "/", label: "Accueil" },
  { href: "/location-benne", label: "Location benne" },
  { href: "/location-benne-ile-de-france", label: "Guide Île-de-France" },
] as const

const BODY = "mt-3 text-base leading-relaxed text-brand-muted"
const H2 = "vitrine-h2 text-balance"
const H3 = "vitrine-h3 mt-8"
const LINK =
  "font-semibold text-brand-navy underline-offset-2 hover:text-brand-green hover:underline"
const UL = "mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-brand-muted"
const CALLOUT =
  "mt-4 rounded-xl border border-brand-green/12 bg-brand-warm px-4 py-3 text-sm leading-relaxed text-brand-muted"

function P({ children }: { children: ReactNode }) {
  return <p className={BODY}>{children}</p>
}

function slugifyQuestion(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 48)
}

export function VitrineLocationBenneIdfGuide() {
  return (
    <VitrineOrderProvider>
      <div className="vitrine-root vitrine--with-action-bar min-h-screen">
        <VitrineHeader />
        <main id="contenu" className={VITRINE_HEADER_CONTENT_OFFSET_CLASS}>
          <nav aria-label="Fil d'Ariane" className="container-x pb-2">
            <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[12px] text-brand-muted sm:text-[13px]">
              {BREADCRUMBS.map((item, index) => {
                const last = index === BREADCRUMBS.length - 1
                return (
                  <li key={item.href} className="inline-flex items-center gap-1.5">
                    {index > 0 ? (
                      <span className="text-brand-border" aria-hidden>
                        /
                      </span>
                    ) : null}
                    {last ? (
                      <span className="font-medium text-brand-navy" aria-current="page">
                        {item.label}
                      </span>
                    ) : (
                      <Link
                        href={item.href}
                        className="underline-offset-2 hover:text-brand-green hover:underline"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                )
              })}
            </ol>
          </nav>

          <article className="border-b border-brand-border bg-brand-bg pb-16 pt-8 sm:pb-20 sm:pt-10">
            <div className="container-x mx-auto max-w-3xl">
              <p className="section-eyebrow">Guide pratique</p>
              <h1 className="vitrine-h1 text-balance">{LOCATION_BENNE_IDF_H1}</h1>
              {LOCATION_BENNE_IDF_INTRO.map((paragraph) => (
                <P key={paragraph.slice(0, 40)}>{paragraph}</P>
              ))}

              <nav
                aria-label="Sommaire du guide"
                className="mt-8 rounded-[var(--radius-card)] border border-brand-border bg-brand-bg-alt p-4 sm:p-5"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-green">
                  Sur cette page
                </p>
                <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-brand-navy">
                  {LOCATION_BENNE_IDF_TOC.map((item) => (
                    <li key={item.href}>
                      <a href={item.href} className={LINK}>
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              <section id="pourquoi-louer" className={`mt-12 ${VITRINE_SCROLL_MARGIN_CLASS}`}>
                <h2 className={H2}>Pourquoi louer une benne pour vos travaux ?</h2>
                <P>
                  Louer une benne permet de centraliser tous vos déchets sur le lieu des travaux. Plus
                  besoin de stocker gravats, encombrants ou matériaux démontés dans le jardin ou sur le
                  chantier : vous disposez d&apos;un contenant dédié, livré chez vous.
                </P>
                <p className="mt-4 text-base font-medium text-brand-navy">Les principaux avantages :</p>
                <ul className={UL}>
                  <li>Un gain de temps : fini les trajets répétés vers la déchetterie.</li>
                  <li>
                    Un chantier mieux organisé : les déchets sont regroupés au même endroit, ce qui
                    améliore aussi la sécurité.
                  </li>
                  <li>Un choix de volumes et de types de bennes adapté à vos déchets.</li>
                  <li>Une évacuation simplifiée : une fois la benne pleine, son enlèvement est planifié.</li>
                </ul>
                <P>
                  Que vous meniez des travaux chez vous ou sur un chantier professionnel, la location de
                  benne s&apos;adapte à votre projet.
                </P>
              </section>

              <section id="etapes" className={`mt-12 ${VITRINE_SCROLL_MARGIN_CLASS}`}>
                <h2 className={H2}>Comment fonctionne la location d&apos;une benne ? Les 4 étapes</h2>

                <h3 className={H3}>Étape 1 : identifier la nature de vos déchets</h3>
                <P>
                  Avant de réserver, listez ce que vous allez jeter. Selon votre chantier, il peut
                  s&apos;agir de gravats (béton, briques, tuiles, carrelage), de DIB, de bois, de plâtre, de
                  déchets verts ou d&apos;encombrants. Précisez la composition dès la demande : tous les
                  matériaux ne peuvent pas être mélangés dans une même benne. Consultez notre{" "}
                  <Link href="/location-benne/dechets-acceptes" className={LINK}>
                    guide déchets acceptés
                  </Link>
                  .
                </P>

                <h3 className={H3}>Étape 2 : choisir le volume de la benne</h3>
                <P>
                  Le bon volume dépend de la quantité de déchets, mais aussi de leur poids. Les tailles
                  les plus courantes vont de 8 m³ (petits travaux, gravats) à 30 m³ (grands chantiers,
                  déchets légers). Une benne remplie de gravats peut atteindre sa limite de poids avant
                  d&apos;être pleine.
                </P>
                <P>
                  Un doute sur la taille ? Notre{" "}
                  <Link href="/location-benne/volume" className={LINK}>
                    guide volumes en m³
                  </Link>{" "}
                  et l&apos;équipe CORE Environnement vous aident à choisir.
                </P>

                <h3 className={H3}>Étape 3 : organiser la livraison</h3>
                <P>
                  Une fois le devis validé, la benne est livrée à l&apos;adresse et à la date convenues.
                  Prévoyez un emplacement accessible pour le camion. Les dimensions et conditions
                  d&apos;accès sont détaillées dans la rubrique{" "}
                  <Link href="/location-benne/volume" className={LINK}>
                    Conseils — volumes et accès
                  </Link>
                  . Sur la voie publique, une autorisation municipale est nécessaire ; sur terrain
                  privé, non.
                </P>

                <h3 className={H3}>Étape 4 : enlèvement et traitement des déchets</h3>
                <P>
                  Quand la benne est pleine, l&apos;enlèvement est organisé. Des rotations sont possibles sur
                  les chantiers productifs. Les déchets sont orientés vers des filières de tri,
                  valorisation ou traitement adaptées.
                </P>
              </section>

              <section id="prix" className={`mt-12 ${VITRINE_SCROLL_MARGIN_CLASS}`}>
                <h2 className={H2}>Quel est le prix d&apos;une location de benne ?</h2>
                <P>
                  Il n&apos;existe pas de tarif unique : le prix varie selon le volume, la nature et le poids
                  des déchets, la durée de location et la localisation du chantier. Pour comparer les
                  offres, vérifiez ce qui est compris : livraison, durée, enlèvement, tonnage inclus et
                  traitement.
                </P>
                <p className="mt-6 text-base font-medium text-brand-navy">
                  Exemples de prix relevés en Île-de-France (marché, 2026)
                </p>
                <div className="mt-4 overflow-x-auto rounded-[var(--radius-card)] border border-brand-border bg-brand-bg-alt">
                  <table className="w-full min-w-[280px] text-left text-sm">
                    <caption className="sr-only">Exemples de tarifs HT marché</caption>
                    <thead>
                      <tr className="border-b border-brand-border bg-brand-warm-field/80">
                        <th scope="col" className="px-4 py-3 font-semibold text-brand-navy">
                          Type de déchets
                        </th>
                        <th scope="col" className="px-4 py-3 font-semibold text-brand-navy">
                          Volume
                        </th>
                        <th scope="col" className="px-4 py-3 font-semibold text-brand-navy">
                          Exemple tarif HT
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {LOCATION_BENNE_IDF_MARKET_PRICE_ROWS.map((row) => (
                        <tr
                          key={`${row.waste}-${row.volume}`}
                          className="border-b border-brand-border/80 last:border-0"
                        >
                          <td className="px-4 py-3 text-brand-muted">{row.waste}</td>
                          <td className="px-4 py-3 text-brand-muted">{row.volume}</td>
                          <td className="px-4 py-3 font-medium text-brand-navy">{row.priceHt}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className={`${CALLOUT}`}>{LOCATION_BENNE_IDF_MARKET_PRICE_DISCLAIMER}</p>
                <p className={CALLOUT}>{LOCATION_BENNE_IDF_CORE_PRICING_NOTE}</p>
                <P>
                  Pour aller plus loin sur le forfait et le poids : lire{" "}
                  <Link href="/blog/prix-location-benne" className={LINK}>
                    comprendre le prix d&apos;une location de benne
                  </Link>
                  .
                </P>
              </section>

              <section id="type-dechets" className={`mt-12 ${VITRINE_SCROLL_MARGIN_CLASS}`}>
                <h2 className={H2}>Quelle benne choisir selon vos déchets ?</h2>
                <ul className={UL}>
                  <li>Benne à gravats : béton, briques, tuiles, carrelage et matériaux minéraux acceptés.</li>
                  <li>Benne DIB : déchets non dangereux en mélange autorisé dans la catégorie.</li>
                  <li>Benne à bois, déchets verts, encombrants : selon l&apos;offre et la filière.</li>
                </ul>
                <P>
                  Les déchets dangereux (amiante, solvants, produits chimiques) ne vont pas dans une benne
                  classique sans solution adaptée. En cas de doute,{" "}
                  <Link href={LOCATION_BENNE_IDF_CONTACT_HREF} className={LINK}>
                    contactez-nous
                  </Link>{" "}
                  avant de charger.
                </P>
              </section>

              <section id="particuliers-pros" className={`mt-12 ${VITRINE_SCROLL_MARGIN_CLASS}`}>
                <h2 className={H2}>Location de benne : particuliers et professionnels</h2>
                <h3 className={H3}>Particuliers</h3>
                <P>
                  Rénovation, démolition légère, débarras ou aménagement extérieur : commande et tarif TTC
                  en ligne sur l&apos;accueil particulier.
                </P>
                <h3 className={H3}>Professionnels</h3>
                <P>
                  Construction, rénovation, démolition, terrassement ou gestion récurrente des déchets de
                  chantier : demande HT, rotations et conformité sur la{" "}
                  <Link href="/professionnels" className={LINK}>
                    page professionnels
                  </Link>
                  .
                </P>
              </section>

              <section id="core-environnement" className={`mt-12 ${VITRINE_SCROLL_MARGIN_CLASS}`}>
                <h2 className={H2}>Pourquoi louer votre benne avec CORE Environnement ?</h2>
                <P>
                  CORE Environnement accompagne particuliers et professionnels : choix de la benne, nature
                  des déchets, livraison, enlèvement ou rotations, en tenant compte du volume et de la
                  localisation de votre chantier.
                </P>
              </section>

              <section id="zones" className={`mt-12 ${VITRINE_SCROLL_MARGIN_CLASS}`}>
                <h2 className={H2}>Zone d&apos;intervention : Île-de-France, Oise et Eure-et-Loir</h2>
                <P>
                  Nous livrons dans les huit départements d&apos;Île-de-France et intervenons aussi dans
                  l&apos;Oise (60) et l&apos;Eure-et-Loir (28).
                </P>
                <ul className={UL}>
                  {LOCATION_BENNE_IDF_DEPARTMENT_SLUGS.map((slug) => (
                    <li key={slug}>
                      <Link href={`/location-benne/${slug}`} className={LINK}>
                        Location benne — {LOCATION_BENNE_IDF_DEPARTMENT_LABELS[slug]}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href="/location-benne" className={`${LINK} mt-4 inline-block`}>
                  Voir toutes les communes desservies
                </Link>
              </section>

              <section id="faq" className={`mt-12 ${VITRINE_SCROLL_MARGIN_CLASS}`}>
                <h2 className={H2}>Questions fréquentes sur la location de benne</h2>
                <div className="mt-6 divide-y divide-brand-border/80 rounded-[var(--radius-card)] border border-brand-border bg-white">
                  {LOCATION_BENNE_IDF_FAQ.map((item) => {
                    const id = slugifyQuestion(item.q)
                    return (
                      <details key={id} className="group px-4 py-1 sm:px-5">
                        <summary className="flex min-h-12 cursor-pointer list-none items-center py-3 text-[15px] font-medium text-brand-navy marker:content-none [&::-webkit-details-marker]:hidden">
                          {item.q}
                        </summary>
                        <p className="pb-4 text-sm leading-relaxed text-brand-muted">{item.r}</p>
                      </details>
                    )
                  })}
                </div>
              </section>

              <section id="devis" className={`mt-12 ${VITRINE_SCROLL_MARGIN_CLASS}`}>
                <h2 className={H2}>Demandez votre devis de location de benne</h2>
                <P>
                  Un projet en Île-de-France, dans l&apos;Oise ou l&apos;Eure-et-Loir ? Obtenez un tarif adapté et
                  organisez la livraison de votre benne.
                </P>
                <div className="mt-6 flex flex-col items-start gap-4">
                  <Link href={LOCATION_BENNE_IDF_ORDER_HREF} className="btn btn-accent">
                    Voir les bennes et les tarifs en ligne
                  </Link>
                  <Link href={LOCATION_BENNE_IDF_CONTACT_HREF} className={LINK}>
                    Contact / devis personnalisé
                  </Link>
                  <a href={SITE_PHONE_HREF} className={LINK}>
                    Appeler {SITE_PHONE_DISPLAY}
                  </a>
                </div>
                <p className="mt-8 text-sm text-brand-muted">
                  CORE Environnement — collecte, recyclage et valorisation des déchets.
                </p>
              </section>
            </div>
          </article>
        </main>
        <VitrineFooter />
        <VitrineOrderModal />
        <VitrineMobileActionBar />
      </div>
    </VitrineOrderProvider>
  )
}