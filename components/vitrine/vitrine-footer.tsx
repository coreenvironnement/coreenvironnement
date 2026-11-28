import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowRight01Icon,
  Call02Icon,
  Facebook01Icon,
  InstagramIcon,
  Linkedin01Icon,
  Recycle03Icon,
  SecurityCheckIcon,
  SparklesIcon,
} from "@hugeicons/core-free-icons"

import {
  SITE_PHONE_DISPLAY,
  SITE_PHONE_HREF,
  SITE_SOCIAL_FACEBOOK_URL,
  SITE_SOCIAL_INSTAGRAM_URL,
  SITE_SOCIAL_LINKEDIN_URL,
} from "@/lib/site"

import { VITRINE_ICON_STROKE } from "./icons"
import { VitrineLogo } from "./logo"

const NAV_LINKS = [
  { href: "/location-benne", label: "Villes desservies" },
  { href: "/#parcours", label: "Comment ça marche" },
  { href: "/blog#conseils", label: "Conseils" },
  { href: "/#faq", label: "FAQ" },
  { href: "/qui-sommes-nous", label: "Qui sommes-nous" },
  { href: "/contactez-nous", label: "Contactez-nous" },
  { href: "/professionnels", label: "Professionnels" },
  { href: "/pro", label: "Compte pro" },
] as const

const TRUST_INDICATORS = [
  { icon: SparklesIcon, label: "Plus simple" },
  { icon: SecurityCheckIcon, label: "Plus transparent" },
  { icon: Recycle03Icon, label: "Plus responsable" },
] as const

const SOCIAL_LINKS = [
  {
    href: SITE_SOCIAL_LINKEDIN_URL,
    label: "CORE Environnement sur LinkedIn",
    icon: Linkedin01Icon,
  },
  {
    href: SITE_SOCIAL_INSTAGRAM_URL,
    label: "CORE Environnement sur Instagram",
    icon: InstagramIcon,
  },
  {
    href: SITE_SOCIAL_FACEBOOK_URL,
    label: "CORE Environnement sur Facebook",
    icon: Facebook01Icon,
  },
] as const

export function VitrineFooter() {
  return (
    <footer className="vitrine-footer">
      <div aria-hidden className="vitrine-footer__pattern vitrine-footer__pattern--curve-left" />
      <div aria-hidden className="vitrine-footer__pattern vitrine-footer__pattern--curve-right" />
      <div aria-hidden className="vitrine-footer__pattern vitrine-footer__pattern--leaf" />

      <div className="container-x relative">
        <div className="vitrine-footer__main">
          <div className="vitrine-footer__brand">
            <VitrineLogo variant="footer" />
            <p className="vitrine-footer__tagline">
              Location de bennes en Île-de-France. Tarif en ligne, commande en 2 minutes.
            </p>
            <a href={SITE_PHONE_HREF} className="vitrine-footer__phone">
              <HugeiconsIcon icon={Call02Icon} size={16} strokeWidth={VITRINE_ICON_STROKE} aria-hidden />
              {SITE_PHONE_DISPLAY}
            </a>
            <ul className="vitrine-footer__values" aria-label="Nos engagements">
              {TRUST_INDICATORS.map(({ icon, label }) => (
                <li key={label} className="vitrine-footer__value">
                  <HugeiconsIcon
                    icon={icon}
                    size={16}
                    strokeWidth={VITRINE_ICON_STROKE}
                    className="shrink-0 text-brand-green"
                    aria-hidden
                  />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <div className="vitrine-footer__columns">
            <div>
              <h3 className="vitrine-footer__column-title">Navigation</h3>
              <ul className="vitrine-footer__links">
                {NAV_LINKS.map(({ href, label }) => (
                  <li key={href}>
                    <a href={href}>{label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="vitrine-footer__column-title">Espace client</h3>
              <ul className="vitrine-footer__links">
                <li>
                  <Link href="/dashboard" className="vitrine-footer__link-accent">
                    Se connecter
                    <HugeiconsIcon
                      icon={ArrowRight01Icon}
                      size={14}
                      strokeWidth={VITRINE_ICON_STROKE}
                      aria-hidden
                    />
                  </Link>
                </li>
                <li>
                  <Link href="/pro">Compte professionnel</Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="vitrine-footer__column-title">Légal</h3>
              <ul className="vitrine-footer__links">
                <li>
                  <Link href="/mentions-legales">Mentions légales</Link>
                </li>
                <li>
                  <Link href="/politique-confidentialite">Politique de confidentialité</Link>
                </li>
                <li>
                  <Link href="/cgv">Conditions Générales de Vente</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="vitrine-footer__bottom">
          <div className="vitrine-footer__legal">
            <p className="vitrine-footer__copyright">
              © {new Date().getFullYear()} CORE ENVIRONNEMENT - Tous droits réservés
            </p>
            <p className="vitrine-footer__credit">
              Site réalisé par{" "}
              <a
                href="https://raamdigital.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="vitrine-footer__credit-link"
              >
                Raam Digital
              </a>
            </p>
          </div>
          <div className="vitrine-footer__social">
            <span className="vitrine-footer__social-label">Suivez-nous</span>
            <ul className="vitrine-footer__social-list" aria-label="Réseaux sociaux">
              {SOCIAL_LINKS.map(({ href, label, icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                    aria-label={label}
                    className="vitrine-footer__social-link"
                  >
                    <HugeiconsIcon icon={icon} size={16} strokeWidth={VITRINE_ICON_STROKE} aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
