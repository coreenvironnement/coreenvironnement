"use client"

import Link from "next/link"
import { useEffect, useState, type ReactNode } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowUpRight01Icon, UserIcon } from "@hugeicons/core-free-icons"

import { getVitrineNavContext } from "@/app/vitrine/nav-context-actions"
import { cn } from "@/lib/utils"

import { VITRINE_ICON_STROKE } from "./vitrine/icons"

type AccountLink = { label: string; href: string }

import type { VitrineNavContext } from "@/app/vitrine/nav-context-actions"

export const VITRINE_LOGIN_HREF = "/login?next=/espace/commandes"
const LOGIN_HREF = VITRINE_LOGIN_HREF
const MOBILE_GUEST_LABEL = "Connexion / créer un compte"

function buildAccountLinks(ctx: VitrineNavContext): AccountLink[] {
  if (!ctx.isLoggedIn) {
    return [
      { label: "Connexion", href: LOGIN_HREF },
      { label: "Créer un compte", href: "/inscription?next=/espace/commandes" },
    ]
  }
  if (ctx.isAdmin) {
    return [{ label: "Administration", href: "/admin" }]
  }
  return [{ label: "Mon espace", href: "/espace/commandes" }]
}

/** Cible unique « Mon compte » (header desktop) : connexion ou espace selon la session. */
function resolveMonCompteHref(ctx: VitrineNavContext): string {
  if (!ctx.isLoggedIn) return LOGIN_HREF
  if (ctx.isAdmin) return "/admin"
  return "/espace/commandes"
}

const DESKTOP_MON_COMPTE_BTN_CLASS = "btn btn-sm min-h-11"

type VitrineAccountLinksProps = {
  solid: boolean
  variant: "desktop" | "mobile"
  onLinkClick?: () => void
  linkClassName?: string
}

/** Bouton compact header mobile (« Mon espace ») → connexion ou espace client. */
export function VitrineHeaderMonEspaceLink({
  onClick,
  className,
  children,
  ariaLabel = "Mon espace",
}: {
  onClick?: () => void
  className?: string
  children: ReactNode
  ariaLabel?: string
}) {
  const [href, setHref] = useState(LOGIN_HREF)

  useEffect(() => {
    let cancelled = false
    getVitrineNavContext().then((ctx) => {
      if (!cancelled) setHref(resolveMonCompteHref(ctx))
    })
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <Link
      href={href}
      prefetch={false}
      onClick={onClick}
      aria-label={ariaLabel}
      title={ariaLabel}
      className={className}
    >
      {children}
    </Link>
  )
}

export function VitrineAccountLinks({
  solid,
  variant,
  onLinkClick,
  linkClassName,
}: VitrineAccountLinksProps) {
  const [links, setLinks] = useState<AccountLink[] | null>(null)
  const [navCtx, setNavCtx] = useState<VitrineNavContext | null>(null)

  useEffect(() => {
    let cancelled = false
    getVitrineNavContext().then((ctx) => {
      if (!cancelled) {
        setNavCtx(ctx)
        setLinks(buildAccountLinks(ctx))
      }
    })
    return () => {
      cancelled = true
    }
  }, [])

  if (variant === "mobile") {
    const mobileLinkClass =
      linkClassName ??
      "group flex min-h-11 items-center justify-between border-b border-white/10 py-3 text-[17px] text-white/90 hover:text-white"

    const mobileHref = navCtx ? resolveMonCompteHref(navCtx) : LOGIN_HREF
    const mobileLabel =
      navCtx && navCtx.isLoggedIn
        ? (links?.[0]?.label ?? "Mon espace")
        : MOBILE_GUEST_LABEL

    return (
      <Link
        href={mobileHref}
        prefetch={false}
        onClick={onLinkClick}
        className={mobileLinkClass}
      >
        {mobileLabel}
        <HugeiconsIcon
          icon={ArrowUpRight01Icon}
          size={18}
          strokeWidth={VITRINE_ICON_STROKE}
          className="opacity-50"
        />
      </Link>
    )
  }

  const monCompteHref = navCtx ? resolveMonCompteHref(navCtx) : LOGIN_HREF

  return (
    <Link
      href={monCompteHref}
      prefetch={false}
      className={cn(
        DESKTOP_MON_COMPTE_BTN_CLASS,
        solid ? "btn-ghost-dark" : "btn-ghost-light"
      )}
    >
      <HugeiconsIcon icon={UserIcon} size={16} strokeWidth={VITRINE_ICON_STROKE} />
      Mon compte
    </Link>
  )
}

type SiteAccountLinksProps = {
  className?: string
  onItemClick?: () => void
}

export function SiteAccountLinks({ className, onItemClick }: SiteAccountLinksProps) {
  const [links, setLinks] = useState<AccountLink[] | null>(null)

  useEffect(() => {
    let cancelled = false
    getVitrineNavContext().then((ctx) => {
      if (!cancelled) setLinks(buildAccountLinks(ctx))
    })
    return () => {
      cancelled = true
    }
  }, [])

  const items = links ?? [{ label: "Connexion", href: "/login?next=/espace" }]

  return (
    <>
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          prefetch={false}
          onClick={onItemClick}
          className={cn(
            "rounded-xl px-3 py-2.5 text-sm font-medium text-brand-navy transition hover:bg-primary/10 hover:text-primary md:py-2",
            className
          )}
        >
          {item.label}
        </Link>
      ))}
    </>
  )
}
