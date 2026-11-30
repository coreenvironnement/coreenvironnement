"use client"

import { useEffect, useState } from "react"
import dynamic from "next/dynamic"
import { useReducedMotion } from "framer-motion"

const HeroFormulaireLivraisonPlayer = dynamic(
  () =>
    import("./hero-formulaire-livraison-player").then(
      (m) => m.HeroFormulaireLivraisonPlayer
    ),
  { ssr: false }
)

export function HeroFormulaireLivraisonLottie() {
  const reduceMotion = useReducedMotion()
  const [deferLottie, setDeferLottie] = useState(false)

  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (
        cb: IdleRequestCallback,
        opts?: IdleRequestOptions
      ) => number
      cancelIdleCallback?: (id: number) => void
    }
    if (typeof win.requestIdleCallback === "function") {
      const id = win.requestIdleCallback(() => setDeferLottie(true), {
        timeout: 1800,
      })
      return () => win.cancelIdleCallback?.(id)
    }
    const t = window.setTimeout(() => setDeferLottie(true), 400)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <div className="hero-order-card__lottie-banner" aria-hidden>
      {deferLottie ? (
        <HeroFormulaireLivraisonPlayer reduceMotion={Boolean(reduceMotion)} />
      ) : null}
    </div>
  )
}
