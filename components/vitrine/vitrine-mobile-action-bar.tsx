"use client"

import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { createPortal } from "react-dom"

import { SITE_PHONE_DISPLAY, SITE_PHONE_HREF } from "@/lib/site"
import { cn } from "@/lib/utils"

import { MobileBarCommanderIcon, MobileBarPhoneIcon } from "./mobile-action-bar-icons"
import { useVitrineOrder } from "./order-context"

/**
 * 2 zones tactiles 50 % / 50 % (`grid-cols-2`) : Appeler · Obtenir un devis (CTA, `openOrder`).
 * Min ≈ 52 px ; barre ≈ 65 px réservée via `--vitrine-action-bar-height` ; libellé CTA sur 2 lignes si besoin.
 */
const ITEM_MOTION =
  "touch-manipulation transition-[transform,background-color,box-shadow] duration-150 ease-out motion-safe:active:scale-[0.97] motion-reduce:active:scale-100"

const ITEM_LABEL_CLASS =
  "max-w-full text-balance text-center text-[12px] font-semibold leading-[1.15] tracking-[-0.01em]"

const ITEM_CLASS = cn(
  ITEM_MOTION,
  "flex min-h-[3.25rem] w-full min-w-0 select-none flex-col items-center justify-center gap-1 px-1.5 py-2 font-[family-name:var(--font-display)] text-brand-navy hover:bg-brand-green/[0.06] active:bg-brand-green/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-green"
)

const DEVIS_CTA_LABEL = "Obtenir un devis"

/** Devis / tunnel = action principale : même vert que `.btn-primary` / `.btn-accent`. */
const ITEM_PRIMARY_CLASS = cn(
  "bg-brand-green text-white shadow-[0_6px_18px_-6px_rgba(53,162,56,0.55)]",
  "hover:bg-brand-green-dark active:bg-brand-green-dark",
  "motion-safe:active:scale-[0.94] motion-safe:active:shadow-[inset_0_2px_10px_rgba(14,32,16,0.28)]",
  "focus-visible:ring-white"
)

function isFormField(el: EventTarget | null): boolean {
  if (!(el instanceof HTMLElement)) return false
  return el.matches("input, textarea, select, [contenteditable='true']")
}

/**
 * Barre d’actions basse (< lg) : Appeler · Obtenir un devis.
 * À monter dans un shell vitrine déjà sous `VitrineOrderProvider` ; la classe
 * `vitrine--with-action-bar` sur `.vitrine-root` réserve l’espace en bas de page.
 * Masquée quand le menu du header ou la modale de commande est ouvert(e),
 * ou pendant la saisie dans un champ (clavier mobile).
 */
/** Affiche la barre une fois le hero (#accueil) entièrement défilé hors écran. */
function usePastHeroBanner(): boolean {
  const pathname = usePathname()
  const [pastHero, setPastHero] = useState(false)

  useEffect(() => {
    const sync = () => {
      const hero = document.getElementById("accueil")
      if (!hero) {
        setPastHero(true)
        return
      }
      const bottom = hero.getBoundingClientRect().bottom
      setPastHero(bottom <= 8)
    }

    sync()
    window.addEventListener("scroll", sync, { passive: true })
    window.addEventListener("resize", sync, { passive: true })
    return () => {
      window.removeEventListener("scroll", sync)
      window.removeEventListener("resize", sync)
    }
  }, [pathname])

  return pastHero
}

export function VitrineMobileActionBar() {
  const { open: orderOpen, headerMenuOpen, openOrder } = useVitrineOrder()
  const [fieldFocused, setFieldFocused] = useState(false)
  const [portalReady, setPortalReady] = useState(false)
  const pastHero = usePastHeroBanner()

  useEffect(() => {
    setPortalReady(true)
  }, [])

  useEffect(() => {
    const onFocusIn = (e: FocusEvent) => setFieldFocused(isFormField(e.target))
    const onFocusOut = () => setFieldFocused(false)
    document.addEventListener("focusin", onFocusIn)
    document.addEventListener("focusout", onFocusOut)
    return () => {
      document.removeEventListener("focusin", onFocusIn)
      document.removeEventListener("focusout", onFocusOut)
    }
  }, [])

  if (!portalReady || !pastHero || headerMenuOpen || orderOpen || fieldFocused) return null

  const iconClass = "h-[1.3125rem] w-[1.3125rem]"

  const bar = (
    <nav
      aria-label="Actions rapides"
      className={cn(
        "vitrine-mobile-action-bar",
        "fixed inset-x-0 bottom-0 z-[55] box-border w-full min-w-0 max-w-none lg:hidden",
        "border-t border-[#35A238]/12 bg-[#ECF4E9]/96 shadow-[0_-6px_20px_-14px_rgb(14_32_16/0.12)] backdrop-blur-md",
        "pb-[env(safe-area-inset-bottom,0px)]"
      )}
    >
      <div className="box-border grid w-full min-w-0 grid-cols-2 gap-0 ps-[env(safe-area-inset-left,0px)] pe-[env(safe-area-inset-right,0px)]">
        <a
          href={SITE_PHONE_HREF}
          aria-label={`Appeler le ${SITE_PHONE_DISPLAY}`}
          className={ITEM_CLASS}
        >
          <span aria-hidden className="flex h-[1.3125rem] items-center justify-center">
            <MobileBarPhoneIcon className={iconClass} />
          </span>
          <span className={ITEM_LABEL_CLASS}>Appeler</span>
        </a>

        <button
          type="button"
          onClick={() => openOrder()}
          aria-label={DEVIS_CTA_LABEL}
          className={cn(ITEM_CLASS, ITEM_PRIMARY_CLASS)}
        >
          <span aria-hidden className="flex h-7 items-center justify-center">
            <MobileBarCommanderIcon className="h-7 w-7" />
          </span>
          <span className={cn(ITEM_LABEL_CLASS, "text-white")}>{DEVIS_CTA_LABEL}</span>
        </button>
      </div>
    </nav>
  )

  return createPortal(bar, document.body)
}