import Link from "next/link"
import { ArrowRight, Building2, Home } from "lucide-react"

import { particulierAccueil } from "@/lib/cdc/contenu-vitrine"
import { cn } from "@/lib/utils"

const AUDIENCE_META = {
  particulier: {
    eyebrow: "Espace professionnel",
    Icon: Building2,
    ctaClass: "btn btn-accent",
  },
  pro: {
    eyebrow: "Particuliers",
    Icon: Home,
    ctaClass: "btn btn-ghost-sky",
  },
} as const

export function VitrineAudienceSwitch({
  mode,
  particulierHref,
  proHref,
}: {
  mode: "particulier" | "pro"
  particulierHref?: string
  proHref?: string
}) {
  const copy =
    mode === "particulier"
      ? { ...particulierAccueil.switchPro, href: proHref ?? particulierAccueil.switchPro.href }
      : {
          ...particulierAccueil.switchParticulier,
          href: particulierHref ?? particulierAccueil.switchParticulier.href,
        }
  const { eyebrow, Icon, ctaClass } = AUDIENCE_META[mode]

  return (
    <section
      className="audience-switch"
      aria-labelledby="vitrine-audience-switch-title"
    >
      <div className="container-x">
        <article className="audience-switch__card card-vitrine">
          <p className="vitrine-eyebrow-pill audience-switch__eyebrow">{eyebrow}</p>

          <div className="audience-switch__body">
            <span className="audience-switch__icon" aria-hidden>
              <Icon className="audience-switch__icon-svg" strokeWidth={1.65} />
            </span>

            <div className="audience-switch__content">
              <h2 id="vitrine-audience-switch-title" className="audience-switch__title">
                {copy.label}
              </h2>

              <Link
                href={copy.href}
                className={cn(
                  ctaClass,
                  "audience-switch__cta group min-h-11 w-full sm:min-h-[2.75rem] sm:w-auto"
                )}
              >
                {copy.link}
                <ArrowRight
                  className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
                  strokeWidth={2.25}
                  aria-hidden
                />
              </Link>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}