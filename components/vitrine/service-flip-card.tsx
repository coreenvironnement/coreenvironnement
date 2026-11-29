"use client"

import { useId } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ConstructionIcon,
  ContainerIcon,
  CustomerService01Icon,
  Leaf01Icon,
  Location01Icon,
  Recycle03Icon,
  SecurityCheckIcon,
  Tick02Icon,
  Timer02Icon,
  TruckIcon,
} from "@hugeicons/core-free-icons"

import type {
  pourquoiNousChoisir,
  VersoGrilleIconId,
  VersoLignesIconId,
} from "@/lib/cdc/contenu-vitrine"

import { VITRINE_ICON_STROKE } from "./icons"
import { MaillageTerritorialVersoIllustration } from "./maillage-territorial-verso-illustration"

type PourquoiCarte = (typeof pourquoiNousChoisir)[number]

function CheckItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-2 text-sm text-brand-text">
      <HugeiconsIcon
        icon={Tick02Icon}
        size={15}
        strokeWidth={VITRINE_ICON_STROKE}
        className="mt-0.5 shrink-0 text-brand-green"
        aria-hidden
      />
      <span>{children}</span>
    </li>
  )
}

function hasSousTitreVerso(
  carte: PourquoiCarte,
): carte is PourquoiCarte & { sousTitreVerso: string } {
  return "sousTitreVerso" in carte && typeof carte.sousTitreVerso === "string"
}

function hasEyebrowVerso(
  carte: PourquoiCarte,
): carte is PourquoiCarte & { eyebrowVerso: string } {
  return "eyebrowVerso" in carte && typeof carte.eyebrowVerso === "string"
}

function hasVersoGrille(
  carte: PourquoiCarte,
): carte is PourquoiCarte & {
  versoGrille: ReadonlyArray<{
    icon: VersoGrilleIconId
    titre: string
    sousTitre: string
  }>
} {
  return (
    "versoGrille" in carte &&
    Array.isArray(carte.versoGrille) &&
    carte.versoGrille.length > 0
  )
}

function hasVersoLignes(
  carte: PourquoiCarte,
): carte is PourquoiCarte & {
  versoLignes: ReadonlyArray<{
    icon: VersoLignesIconId
    titre: string
    description: string
  }>
} {
  return (
    "versoLignes" in carte &&
    Array.isArray(carte.versoLignes) &&
    carte.versoLignes.length > 0
  )
}

function hasPhraseVerso(
  carte: PourquoiCarte,
): carte is PourquoiCarte & { phraseVerso: string } {
  return "phraseVerso" in carte && typeof carte.phraseVerso === "string"
}

function hasVersoIllustration(
  carte: PourquoiCarte,
): carte is PourquoiCarte & {
  versoIllustration: string
  versoIllustrationAlt: string
} {
  return (
    "versoIllustration" in carte &&
    typeof carte.versoIllustration === "string" &&
    "versoIllustrationAlt" in carte &&
    typeof carte.versoIllustrationAlt === "string"
  )
}

function hasVersoOverlay(
  carte: PourquoiCarte,
): carte is PourquoiCarte & { versoOverlay: string } {
  return "versoOverlay" in carte && typeof carte.versoOverlay === "string"
}

const VERSO_GRILLE_ICONS = {
  benne: ContainerIcon,
  recycle: Recycle03Icon,
  shield: SecurityCheckIcon,
  construction: ConstructionIcon,
} as const satisfies Record<VersoGrilleIconId, typeof ContainerIcon>

function VersoGrilleIcon({ icon }: { icon: VersoGrilleIconId }) {
  return (
    <HugeiconsIcon
      icon={VERSO_GRILLE_ICONS[icon]}
      size={20}
      strokeWidth={VITRINE_ICON_STROKE}
      className="service-flip-verso-tile-icon shrink-0 text-brand-green"
      aria-hidden
    />
  )
}

const VERSO_LIGNES_ICONS = {
  contact: CustomerService01Icon,
  terrain: Location01Icon,
  logistique: TruckIcon,
  chrono: Timer02Icon,
  transport: TruckIcon,
  carbone: Leaf01Icon,
  benne: ContainerIcon,
  dechetterie: Recycle03Icon,
  adr: SecurityCheckIcon,
  check: Tick02Icon,
} as const satisfies Record<VersoLignesIconId, typeof CustomerService01Icon>

function VersoLigneIcon({ icon }: { icon: VersoLignesIconId }) {
  return (
    <span className="service-flip-verso-ligne__icon-wrap" aria-hidden>
      <HugeiconsIcon
        icon={VERSO_LIGNES_ICONS[icon]}
        size={20}
        strokeWidth={VITRINE_ICON_STROKE}
        className="service-flip-verso-ligne__icon shrink-0 text-brand-green"
      />
    </span>
  )
}

function titreVerso(carte: PourquoiCarte): string {
  const verso =
    "titreVerso" in carte && typeof carte.titreVerso === "string"
      ? carte.titreVerso
      : undefined
  return verso ?? (carte as { titre: string }).titre
}

function versoBandeauText(carte: PourquoiCarte): string | null {
  if (hasSousTitreVerso(carte)) return carte.sousTitreVerso
  if (hasVersoOverlay(carte)) return carte.versoOverlay
  return null
}

export function ServiceFlipCard({
  service,
  index,
  featured = false,
}: {
  service: PourquoiCarte
  index: number
  featured?: boolean
}) {
  const detailsId = useId()
  const mobileStripeClass = index % 2 === 1 ? "service-flip-face--stripe" : ""
  const versoTitre = titreVerso(service)
  const carteDechets = featured && index === 0
  const versoGrille = hasVersoGrille(service)
  const versoLignes = hasVersoLignes(service)
  const versoMaillageIllustration = hasVersoIllustration(service)
  const bandeauText = versoBandeauText(service)
  const versoBandeauAfterLignes =
    versoLignes && !versoMaillageIllustration && bandeauText != null
  const versoOverlayBandeau =
    !versoMaillageIllustration && !versoBandeauAfterLignes && bandeauText != null
  const showVersoTitle =
    versoTitre !== service.titre || versoOverlayBandeau
  const versoEyebrow = hasEyebrowVerso(service)
    ? service.eyebrowVerso
    : "En détail"

  return (
    <article
      className={`service-flip-card service-flip-card--static group ${featured ? "service-flip-card--featured" : ""} service-flip-card--featured-illustration ${index === 1 ? "service-flip-card--carte-contact" : ""} ${index === 2 ? "service-flip-card--carte-digital" : ""} ${carteDechets ? "service-flip-card--carte-dechets" : ""}`}
    >
      <div
        id={detailsId}
        className={`service-flip-face service-flip-back card-vitrine border-brand-green/12 bg-brand-bg-alt ${versoGrille ? "service-flip-back--solutions" : ""} ${versoLignes ? "service-flip-back--concretement" : ""} ${mobileStripeClass}`}
      >
        <div className="flex min-h-0 flex-1 flex-col">
          {versoLignes ? (
            <div
              className="service-flip-verso-concretement service-flip-verso-maillage flex min-h-0 w-full flex-1 flex-col items-center text-center"
            >
              <div className="service-flip-verso-concretement__head w-full shrink-0">
                <p className="vitrine-label service-flip-verso-concretement__eyebrow text-brand-green">
                  {versoEyebrow}
                </p>
                {showVersoTitle ? (
                  <h3 className="vitrine-h3 service-flip-verso-concretement__title">
                    {versoTitre}
                  </h3>
                ) : null}
                {versoOverlayBandeau ? (
                  <p className="service-flip-verso-concretement__subtitle">
                    {bandeauText}
                  </p>
                ) : null}
              </div>
              <div className="service-flip-verso-concretement__fill flex min-h-0 w-full flex-1 flex-col items-center">
                {versoMaillageIllustration ? (
                  <MaillageTerritorialVersoIllustration
                    src={service.versoIllustration}
                    alt={service.versoIllustrationAlt}
                    overlay={
                      hasVersoOverlay(service)
                        ? service.versoOverlay
                        : undefined
                    }
                    className="service-flip-verso-maillage-illustration--card"
                  />
                ) : null}
                <div
                  className="service-flip-verso-lignes"
                  role="list"
                  aria-label="Points clés"
                >
                  {service.versoLignes.map((ligne) => (
                    <div
                      key={ligne.titre}
                      role="listitem"
                      className="service-flip-verso-ligne"
                    >
                      <VersoLigneIcon icon={ligne.icon} />
                      <div className="service-flip-verso-ligne__body min-w-0">
                        <p className="service-flip-verso-ligne__title">
                          {ligne.titre}
                        </p>
                        <p className="service-flip-verso-ligne__desc">
                          {ligne.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                {versoBandeauAfterLignes ? (
                  <p className="service-flip-verso-concretement__subtitle service-flip-verso-concretement__subtitle--after-lignes">
                    {bandeauText}
                  </p>
                ) : null}
                {hasPhraseVerso(service) ? (
                  <p className="service-flip-verso-phrase service-flip-verso-phrase--concretement shrink-0">
                    {service.phraseVerso}
                  </p>
                ) : null}
              </div>
            </div>
          ) : versoGrille ? (
            <div className="service-flip-verso-solutions flex min-h-0 w-full flex-1 flex-col items-center text-center">
              <div className="service-flip-verso-solutions__head w-full shrink-0">
                <p className="vitrine-label text-brand-green">{versoEyebrow}</p>
                <div className="service-flip-front-headline service-flip-verso-solutions__headline min-h-0 w-full">
                  {showVersoTitle ? (
                    <h3 className="vitrine-h3 service-flip-front-title service-flip-verso-solutions__title">
                      {versoTitre}
                    </h3>
                  ) : null}
                  {hasSousTitreVerso(service) ? (
                    <p className="service-flip-front-subtitle service-flip-verso-solutions__subtitle">
                      {service.sousTitreVerso}
                    </p>
                  ) : null}
                </div>
              </div>
              <div className="service-flip-verso-solutions__fill flex min-h-0 w-full flex-1 flex-col">
                <div
                  className="service-flip-verso-grid"
                  role="list"
                  aria-label="Nos solutions"
                >
                  {service.versoGrille.map((tile) => (
                    <div
                      key={tile.titre}
                      role="listitem"
                      className="service-flip-verso-tile"
                    >
                      <VersoGrilleIcon icon={tile.icon} />
                      <span className="service-flip-verso-tile__title">
                        {tile.titre}
                      </span>
                      <span className="service-flip-verso-tile__desc">
                        {tile.sousTitre}
                      </span>
                    </div>
                  ))}
                </div>
                {hasPhraseVerso(service) ? (
                  <p className="service-flip-verso-phrase shrink-0">
                    {service.phraseVerso}
                  </p>
                ) : null}
              </div>
            </div>
          ) : (
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
              <p className="vitrine-label text-brand-green">{versoEyebrow}</p>
              {showVersoTitle ? (
                <h3 className="vitrine-h3 mt-2">{versoTitre}</h3>
              ) : null}
              {hasSousTitreVerso(service) ? (
                <p className="service-flip-front-subtitle mt-1.5">
                  {service.sousTitreVerso}
                </p>
              ) : null}
              <ul
                className={`flex flex-col gap-2.5 ${showVersoTitle || hasSousTitreVerso(service) ? "mt-4" : "mt-3"}`}
                {...(!showVersoTitle
                  ? { "aria-label": `Détails - ${service.titre}` }
                  : {})}
              >
                {"points" in service &&
                  service.points.map((point) => (
                    <CheckItem key={point}>{point}</CheckItem>
                  ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </article>
  )
}