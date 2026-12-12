import type { ReactNode } from "react"

import Link from "next/link"

import {
  DECHETS_DIB_CONTACT_HREF,
  DECHETS_DIB_DEPARTMENT_LABELS,
  DECHETS_DIB_DEPARTMENT_SLUGS,
  DECHETS_DIB_FAQ,
  DECHETS_DIB_H1,
  DECHETS_DIB_INTRO,
  DECHETS_DIB_ORDER_HREF,
  DECHETS_DIB_PRO_HREF,
  DECHETS_DIB_TOC,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_HREF,
} from "@/lib/seo/dechets-dib-guide-content"
import { SITE_ORG_NAME } from "@/lib/site"

import { VitrineFooter } from "./vitrine-footer"
import { VITRINE_HEADER_CONTENT_OFFSET_CLASS, VITRINE_SCROLL_MARGIN_CLASS } from "./header-layout"
import { VitrineHeader } from "./vitrine-header"
import { VitrineMobileActionBar } from "./vitrine-mobile-action-bar"
import { VitrineOrderModal } from "./order-modal"
import { VitrineOrderProvider } from "./order-context"

const BREADCRUMBS = [
  { href: "/", label: "Accueil" },
  { href: "/blog", label: "Guides et conseils" },
  { href: "/dechets-dib", label: "Déchets DIB" },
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

export function VitrineDechetsDibGuide() {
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
              <p className="section-eyebrow">Guide déchets</p>
              <h1 className="vitrine-h1 text-balance">{DECHETS_DIB_H1}</h1>
              {DECHETS_DIB_INTRO.map((paragraph) => (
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
                  {DECHETS_DIB_TOC.map((item) => (
                    <li key={item.href}>
                      <a href={item.href} className={LINK}>
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              <section id="definition" className={`mt-12 ${VITRINE_SCROLL_MARGIN_CLASS}`}>
                <h2 className={H2}>1. DIB : quelle est la définition des déchets industriels banals ?</h2>
                <P>
                  Le sigle DIB signifie Déchets Industriels Banals. Cette appellation est couramment
                  utilisée par les professionnels de la collecte et du traitement des déchets pour
                  désigner les déchets non dangereux et non inertes issus des activités
                  professionnelles, lorsqu&apos;ils sont collectés en mélange.
                </P>
                <P>
                  Les DIB sont notamment produits par les entreprises du bâtiment, les industries, les
                  commerces, les artisans et les entreprises de services. Ils sont acheminés vers un
                  centre de tri ou une installation adaptée après regroupement dans un contenant.
                </P>
                <P>
                  Contrairement aux matières collectées séparément, les déchets DIB n&apos;ont pas fait
                  l&apos;objet d&apos;un tri préalable par catégorie ou constituent un flux résiduel en mélange
                  après tri à la source.
                </P>
                <P>
                  Le terme DIB est une appellation professionnelle courante. Dans la réglementation,
                  les notions de déchets d&apos;activités économiques (DAE) et de déchets non dangereux
                  sont notamment utilisées.
                </P>
              </section>

              <section id="exemples" className={`mt-12 ${VITRINE_SCROLL_MARGIN_CLASS}`}>
                <h2 className={H2}>2. Quels sont les exemples de déchets DIB ?</h2>
                <P>
                  La composition dépend de l&apos;activité, des opérations réalisées et des matières
                  générées. Voici des exemples susceptibles d&apos;être retrouvés dans une benne DIB,
                  sous réserve des conditions d&apos;acceptation de la filière.
                </P>
                <h3 className={H3}>Les déchets d&apos;emballage</h3>
                <ul className={UL}>
                  <li>Cartons d&apos;emballage, films plastiques, housses de protection.</li>
                  <li>Emballages souillés non dangereux, emballages composites non séparables.</li>
                  <li>Matériaux de conditionnement.</li>
                </ul>
                <h3 className={H3}>Les déchets de bois</h3>
                <P>
                  Petits morceaux de bois, éléments de mobilier non dangereux, déchets de menuiserie,
                  chutes de matériaux composites à base de bois — lorsqu&apos;ils ne sont pas collectés
                  séparément. Les bois A et B triés disposent de filières dédiées.
                </P>
                <h3 className={H3}>Les déchets plastiques</h3>
                <ul className={UL}>
                  <li>Emballages plastiques mélangés, films de protection, petits éléments plastiques.</li>
                </ul>
                <h3 className={H3}>Textiles et autres matériaux</h3>
                <ul className={UL}>
                  <li>Chutes de textiles, matières synthétiques, éléments de décoration.</li>
                  <li>Petits déchets résiduels issus des travaux, objets non dangereux hors filière séparée.</li>
                </ul>
                <p className={CALLOUT}>
                  À retenir : une benne DIB accueille des déchets non dangereux en mélange. Elle ne
                  doit pas servir à évacuer indistinctement tous les déchets d&apos;un chantier. Communiquez
                  la composition au prestataire avant réservation. Voir aussi le{" "}
                  <Link href="/location-benne/dechets-acceptes" className={LINK}>
                    guide déchets acceptés
                  </Link>
                  .
                </p>
              </section>

              <section id="interdits" className={`mt-12 ${VITRINE_SCROLL_MARGIN_CLASS}`}>
                <h2 className={H2}>3. Quels déchets ne peuvent pas être déposés dans une benne DIB ?</h2>
                <P>
                  Il faut distinguer déchets non dangereux en mélange, déchets inertes et déchets
                  dangereux.
                </P>
                <h3 className={H3}>Les déchets inertes</h3>
                <P>
                  Béton, briques, tuiles, carrelage, pierres, certains déblais et terres : filières
                  dédiées, pas de mélange avec les DIB classiques.{" "}
                  <Link href="/location-benne/dechets-acceptes" className={LINK}>
                    Vérifier les offres gravats et terre
                  </Link>
                  .
                </P>
                <h3 className={H3}>Les déchets dangereux</h3>
                <P>
                  Amiante, solvants, produits chimiques, huiles usagées, résidus de peinture
                  dangereux, batteries, matériaux contaminés : collecte et traitement spécifiques.{" "}
                  <Link href={DECHETS_DIB_PRO_HREF} className={LINK}>
                    Solutions pro sur étude
                  </Link>
                  .
                </P>
                <h3 className={H3}>Déchets recyclables collectés séparément</h3>
                <P>
                  Papier-carton, métaux, plastiques, verre, bois et textiles à trier à la source ;
                  pour le BTP, fractions minérales et plâtre sous obligations spécifiques. Des
                  dérogations encadrées existent pour une collecte conjointe sous conditions.
                </P>
              </section>

              <section id="tri-traitement" className={`mt-12 ${VITRINE_SCROLL_MARGIN_CLASS}`}>
                <h2 className={H2}>4. Comment sont triés et traités les déchets DIB ?</h2>
                <P>
                  Après collecte, les DIB sont orientés vers un centre de tri pour séparer les matières
                  valorisables.
                </P>
                <h3 className={H3}>Étape 1 : réception et contrôle</h3>
                <P>
                  Vérification de la composition annoncée et absence de déchets interdits ou
                  dangereux.
                </P>
                <h3 className={H3}>Étape 2 : tri des matières</h3>
                <P>
                  Tri mécanique ou manuel : métaux, cartons, papiers, plastiques, fractions non
                  valorisables.
                </P>
                <h3 className={H3}>Étape 3 : recyclage et valorisation</h3>
                <P>
                  Métaux recyclés, cartons en nouvelles matières papier-carton, plastiques en
                  matières recyclées, fractions combustibles en valorisation énergétique selon les
                  filières.
                </P>
                <h3 className={H3}>Étape 4 : refus de tri</h3>
                <P>
                  Les refus sont orientés vers valorisation énergétique ou élimination adaptée pour
                  limiter les déchets ultimes.
                </P>
              </section>

              <section id="organisation" className={`mt-12 ${VITRINE_SCROLL_MARGIN_CLASS}`}>
                <h2 className={H2}>5. Pourquoi bien organiser la collecte des DIB en entreprise ?</h2>
                <ul className={UL}>
                  <li>Identifier les déchets produits et ce qui peut être collecté en mélange.</li>
                  <li>Respecter les consignes de tri pour les matières à filière séparée.</li>
                  <li>Prévoir un contenant adapté au volume et à la durée.</li>
                  <li>Organiser enlèvements ou rotations pour éviter l&apos;accumulation.</li>
                  <li>Orienter le mélange vers une installation capable de le traiter.</li>
                </ul>
              </section>

              <section id="location-benne" className={`mt-12 ${VITRINE_SCROLL_MARGIN_CLASS}`}>
                <h2 className={H2}>6. Location de benne DIB : quelle solution choisir ?</h2>
                <P>
                  La location d&apos;une benne DIB regroupe les déchets non dangereux en mélange sur le
                  chantier ou le site. Volumes courants : 8 m³ (petits volumes), 10 m³ (intermédiaire),
                  15 à 20 m³ (volumes importants), 30 m³ (gros volumes légers).
                </P>
                <P>
                  Avant réservation : nature des déchets, volume et poids estimés, adresse, accès
                  camion, durée souhaitée. Rotations possibles pour les flux réguliers.
                </P>
                <P>
                  Particuliers : mélange non dangereux via le{" "}
                  <Link href={DECHETS_DIB_ORDER_HREF} className={LINK}>
                    parcours en ligne
                  </Link>
                  . Professionnels : flux DIB dans le{" "}
                  <Link href={DECHETS_DIB_PRO_HREF} className={LINK}>
                    tunnel pro
                  </Link>
                  . Guides :{" "}
                  <Link href="/location-benne/volume" className={LINK}>
                    volumes m³
                  </Link>
                  ,{" "}
                  <Link href="/blog/prix-location-benne" className={LINK}>
                    prix location benne
                  </Link>
                  .
                </P>
              </section>

              <section id="core-environnement" className={`mt-12 ${VITRINE_SCROLL_MARGIN_CLASS}`}>
                <h2 className={H2}>7. {SITE_ORG_NAME} vous accompagne dans la collecte de vos déchets DIB</h2>
                <P>
                  {SITE_ORG_NAME} accompagne professionnels et particuliers : benne adaptée, collecte
                  et évacuation des DIB, déchets de chantier, rotations de bennes, orientation vers les
                  filières adaptées.
                </P>
                <P>
                  Intervention dans les huit départements d&apos;Île-de-France, ainsi que l&apos;Oise (60) et
                  l&apos;Eure-et-Loir (28).
                </P>
                <ul className={UL}>
                  {DECHETS_DIB_DEPARTMENT_SLUGS.map((slug) => (
                    <li key={slug}>
                      <Link href={`/location-benne/${slug}`} className={LINK}>
                        {DECHETS_DIB_DEPARTMENT_LABELS[slug]}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href="/location-benne" className={`${LINK} mt-4 inline-block`}>
                  Voir toutes les communes desservies
                </Link>
              </section>

              <section id="faq" className={`mt-12 ${VITRINE_SCROLL_MARGIN_CLASS}`}>
                <h2 className={H2}>8. Questions fréquentes sur les déchets DIB</h2>
                <div className="mt-6 divide-y divide-brand-border/80 rounded-[var(--radius-card)] border border-brand-border bg-white">
                  {DECHETS_DIB_FAQ.map((item) => {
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
                <h2 className={H2}>Vous recherchez une solution pour évacuer vos déchets DIB ?</h2>
                <P>
                  Contactez {SITE_ORG_NAME} pour un devis personnalisé et la location de votre benne.
                </P>
                <div className="mt-6 flex flex-col items-start gap-4">
                  <Link href={DECHETS_DIB_ORDER_HREF} className="btn btn-accent">
                    Commander une benne en ligne (particulier)
                  </Link>
                  <Link href={DECHETS_DIB_PRO_HREF} className="btn btn-ghost-dark">
                    Espace professionnels — devis HT
                  </Link>
                  <Link href={DECHETS_DIB_CONTACT_HREF} className={LINK}>
                    Contact / conseil avant chargement
                  </Link>
                  <a href={SITE_PHONE_HREF} className={LINK}>
                    Appeler {SITE_PHONE_DISPLAY}
                  </a>
                </div>
                <p className="mt-8 text-sm text-brand-muted">
                  {SITE_ORG_NAME} — collecte, recyclage et valorisation des déchets.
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