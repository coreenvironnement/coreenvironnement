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
    let idleId: number | undefined
    let timeoutId: number | undefined

    const scheduleIdle = () => {
      if (typeof win.requestIdleCallback === "function") {
        idleId = win.requestIdleCallback(() => setDeferLottie(true), {
          timeout: 4000,
        })
      } else {
        timeoutId = window.setTimeout(() => setDeferLottie(true), 1500)
      }
    }

    if (document.readyState === "complete") {
      scheduleIdle()
    } else {
      window.addEventListener("load", scheduleIdle, { once: true })
    }

    return () => {
      window.removeEventListener("load", scheduleIdle)
      if (idleId !== undefined) win.cancelIdleCallback?.(idleId)
      if (timeoutId !== undefined) window.clearTimeout(timeoutId)
    }
  }, [])

  return (
    <div className="hero-order-card__lottie-banner" aria-hidden>
      {deferLottie ? (
        <HeroFormulaireLivraisonPlayer reduceMotion={Boolean(reduceMotion)} />
      ) : null}
    </div>
  )
}
