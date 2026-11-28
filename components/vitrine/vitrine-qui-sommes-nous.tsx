import Image from "next/image"
import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  Building02Icon,
  Calendar03Icon,
  ChartColumnIcon,
  FileValidationIcon,
  Leaf01Icon,
  Location01Icon,
  UserIcon,
} from "@hugeicons/core-free-icons"

import {
  QUI_SOMMES_NOUS_CTA_INTRO,
  QUI_SOMMES_NOUS_CTA_TITLE,
  QUI_SOMMES_NOUS_EXPERTISE_PARTICULIER,
  QUI_SOMMES_NOUS_EXPERTISE_PRO,
  QUI_SOMMES_NOUS_EXPERTISE_TITLE,
  QUI_SOMMES_NOUS_HERO_EYEBROW,
  QUI_SOMMES_NOUS_HERO_IMAGE,
  QUI_SOMMES_NOUS_HERO_INTRO,
  QUI_SOMMES_NOUS_HERO_TITLE,
  QUI_SOMMES_NOUS_ORDER_CTA_HREF,
  QUI_SOMMES_NOUS_PILOTAGE_INTRO,
  QUI_SOMMES_NOUS_PILOTAGE_ITEMS,
  QUI_SOMMES_NOUS_PILOTAGE_LOTTIE,
  QUI_SOMMES_NOUS_PILOTAGE_TITLE,
  QUI_SOMMES_NOUS_VISION_INTRO,
  QUI_SOMMES_NOUS_VISION_PILLARS,
  QUI_SOMMES_NOUS_VISION_TITLE,
  type QuiSommesNousIconId,
} from "@/lib/seo/qui-sommes-nous-content"

import { VITRINE_HEADER_CONTENT_OFFSET_CLASS } from "./header-layout"
import { VITRINE_ICON_STROKE } from "./icons"
import { QuiSommesNousPilotageLottie } from "./qui-sommes-nous-pilotage-lottie"
import { VitrineFooter } from "./vitrine-footer"
import { VitrineHeader } from "./vitrine-header"
import { VitrineMobileActionBar } from "./vitrine-mobile-action-bar"
import { VitrineOrderModal } from "./order-modal"
import { VitrineOrderProvider } from "./order-context"
import { VitrineSectionHeader } from "./vitrine-section-header"

const QUI_SOMMES_NOUS_ICONS = {
  proximite: Location01Icon,
  carbone: Leaf01Icon,
  "economie-locale": Building02Icon,
  "suivi-direct": Calendar03Icon,
  "documents-bsd": FileValidationIcon,
  indicateurs: ChartColumnIcon,
  pro: Building02Icon,
  particulier: UserIcon,
} as const satisfies Record<QuiSommesNousIconId, typeof Location01Icon>

function QuiSommesNousIconBadge({ iconId }: { iconId: QuiSommesNousIconId }) {
  return (
    <span className="qui-sommes-nous-icon-badge" aria-hidden>
      <HugeiconsIcon
        icon={QUI_SOMMES_NOUS_ICONS[iconId]}
        size={26}
        strokeWidth={VITRINE_ICON_STROKE}
        className="text-brand-green-dark"
      />
    </span>
  )
}

type QuiSommesNousValueCardProps = {
  iconId: QuiSommesNousIconId
  title: string
  text: string
  label?: string
}

function QuiSommesNousValueCard({
  iconId,
  title,
  text,
  label,
}: QuiSommesNousValueCardProps) {
  return (
    <article className="qui-sommes-nous-card card-vitrine">
      <QuiSommesNousIconBadge iconId={iconId} />
      <div className="qui-sommes-nous-card__body">
        {label ? (
          <p className="qui-sommes-nous-card__eyebrow">{label}</p>
        ) : null}
        <h3 className="vitrine-h3 qui-sommes-nous-card__title text-brand-navy">{title}</h3>
        <p className="qui-sommes-nous-card__text text-brand-muted">{text}</p>
      </div>
    </article>
  )
}

function QuiSommesNousHeroIllustration() {
  const hero = QUI_SOMMES_NOUS_HERO_IMAGE

  return (
    <figure className="qui-sommes-nous-hero__figure">
      <picture className="qui-sommes-nous-hero__picture">
        <source type="image/avif" srcSet={hero.avifSrcSet} sizes={hero.sizes} />
        <source type="image/webp" srcSet={hero.webpSrcSet} sizes={hero.sizes} />
        <Image
          src={hero.fallback}
          alt={hero.alt}
          width={hero.width}
          height={hero.height}
          priority
          sizes={hero.sizes}
          className="qui-sommes-nous-hero__img"
        />
      </picture>
    </figure>
  )
}

export function VitrineQuiSommesNous() {
  return (
    <VitrineOrderProvider>
      <div className="vitrine-root vitrine--with-action-bar min-h-screen">
        <VitrineHeader forceSolid />
        <main id="contenu" className={VITRINE_HEADER_CONTENT_OFFSET_CLASS}>
          <article className="qui-sommes-nous-hero border-b border-brand-border bg-brand-bg py-12 sm:py-16 lg:py-20">
            <div className="container-x mx-auto max-w-6xl">
              <div className="qui-sommes-nous-hero__grid">
                <div className="qui-sommes-nous-hero__copy">
                  <VitrineSectionHeader
                    eyebrow={QUI_SOMMES_NOUS_HERO_EYEBROW}
                    title={QUI_SOMMES_NOUS_HERO_TITLE}
                    titleAs="h1"
                    intro={QUI_SOMMES_NOUS_HERO_INTRO}
                    className="qui-sommes-nous-hero__header"
                  />
                </div>
                <QuiSommesNousHeroIllustration />
              </div>
            </div>
          </article>

          <section
            className="vitrine-section-warm border-b border-brand-border/60 py-12 sm:py-16 lg:py-20"
            aria-labelledby="vision-dechets-title"
          >
            <div className="container-x mx-auto max-w-6xl">
              <VitrineSectionHeader
                title={QUI_SOMMES_NOUS_VISION_TITLE}
                titleId="vision-dechets-title"
                titleAs="h2"
                className="mx-auto max-w-3xl"
              />
              <p className="qui-sommes-nous-prose mx-auto mt-6 max-w-3xl text-pretty">
                {QUI_SOMMES_NOUS_VISION_INTRO}
              </p>
              <ul
                className="qui-sommes-nous-value-grid mx-auto mt-10 list-none p-0 sm:mt-12"
                role="list"
              >
                {QUI_SOMMES_NOUS_VISION_PILLARS.map((pillar) => (
                  <li key={pillar.title} className="h-full">
                    <QuiSommesNousValueCard
                      iconId={pillar.iconId}
                      title={pillar.title}
                      text={pillar.text}
                    />
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section
            className="border-b border-brand-border bg-brand-bg py-12 sm:py-16 lg:py-20"
            aria-labelledby="pilotage-temps-reel-title"
          >
            <div className="container-x mx-auto max-w-6xl">
              <VitrineSectionHeader
                title={QUI_SOMMES_NOUS_PILOTAGE_TITLE}
                titleId="pilotage-temps-reel-title"
                titleAs="h2"
                intro={QUI_SOMMES_NOUS_PILOTAGE_INTRO}
                className="mx-auto max-w-3xl"
              />
              <div className="qui-sommes-nous-pilotage mx-auto mt-10 max-w-5xl sm:mt-12">
                <ul
                  className="qui-sommes-nous-pilotage__items list-none space-y-4 p-0"
                  role="list"
                >
                  {QUI_SOMMES_NOUS_PILOTAGE_ITEMS.map((item) => (
                    <li key={item.title} className="h-full">
                      <QuiSommesNousValueCard
                        iconId={item.iconId}
                        title={item.title}
                        text={item.text}
                      />
                    </li>
                  ))}
                </ul>
                <QuiSommesNousPilotageLottie
                  src={QUI_SOMMES_NOUS_PILOTAGE_LOTTIE.src}
                  caption={QUI_SOMMES_NOUS_PILOTAGE_LOTTIE.caption}
                />
              </div>
            </div>
          </section>

          <section
            className="vitrine-section-warm border-b border-brand-border/60 py-12 sm:py-16 lg:py-20"
            aria-labelledby="expertise-flux-title"
          >
            <div className="container-x mx-auto max-w-6xl">
              <VitrineSectionHeader
                title={QUI_SOMMES_NOUS_EXPERTISE_TITLE}
                titleId="expertise-flux-title"
                titleAs="h2"
                className="mx-auto max-w-3xl"
              />
              <ul
                className="qui-sommes-nous-expertise mx-auto mt-10 list-none gap-4 p-0 sm:mt-12 sm:gap-5"
                role="list"
              >
                <li className="h-full">
                  <QuiSommesNousValueCard
                    iconId={QUI_SOMMES_NOUS_EXPERTISE_PRO.iconId}
                    title={QUI_SOMMES_NOUS_EXPERTISE_PRO.label}
                    text={QUI_SOMMES_NOUS_EXPERTISE_PRO.text}
                  />
                </li>
                <li className="h-full">
                  <QuiSommesNousValueCard
                    iconId={QUI_SOMMES_NOUS_EXPERTISE_PARTICULIER.iconId}
                    title={QUI_SOMMES_NOUS_EXPERTISE_PARTICULIER.label}
                    text={QUI_SOMMES_NOUS_EXPERTISE_PARTICULIER.text}
                  />
                </li>
              </ul>
            </div>
          </section>

          <section className="bg-brand-bg py-12 sm:py-16" aria-labelledby="qui-sommes-nous-cta-title">
            <div className="container-x mx-auto max-w-3xl text-center">
              <h2 id="qui-sommes-nous-cta-title" className="vitrine-h2 text-balance text-brand-navy">
                {QUI_SOMMES_NOUS_CTA_TITLE}
              </h2>
              <p className="qui-sommes-nous-prose mx-auto mt-4 max-w-3xl text-center">
                {QUI_SOMMES_NOUS_CTA_INTRO}
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
                <Link href={QUI_SOMMES_NOUS_ORDER_CTA_HREF} className="btn btn-accent">
                  Commander une benne
                </Link>
                <Link href="/professionnels" className="btn btn-ghost-dark">
                  Offres professionnels
                </Link>
                <Link href="/dashboard" className="link-digital text-sm font-semibold">
                  Accéder à l&apos;espace client
                </Link>
              </div>
            </div>
          </section>
        </main>
        <VitrineFooter />
        <VitrineOrderModal />
        <VitrineMobileActionBar />
      </div>
    </VitrineOrderProvider>
  )
}