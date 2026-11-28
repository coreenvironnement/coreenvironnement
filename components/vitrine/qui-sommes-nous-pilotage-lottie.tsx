"use client"

import { useEffect, useRef, useState } from "react"
import {
  Lottie,
  LottieHandle,
  LottieInteractions,
  LottieSubscription,
  lottieInView,
} from "lottie-react"
import { useReducedMotion } from "framer-motion"

const PILOTAGE_LOTTIE_LOOPS = 2

type QuiSommesNousPilotageLottieProps = {
  src: string
  caption: string
}

export function QuiSommesNousPilotageLottie({
  src,
  caption,
}: QuiSommesNousPilotageLottieProps) {
  const reduceMotion = useReducedMotion()
  const rootRef = useRef<HTMLElement>(null)
  const lottieRef = useRef<LottieHandle>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const node = rootRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true)
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.2 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const holdLastFrame = () => {
    lottieRef.current?.seek({ percent: 100 })
  }

  const interactions = reduceMotion
    ? []
    : [
        lottieInView({
          amount: 0.2,
          margin: "0px 0px -8% 0px",
        }),
      ]

  return (
    <figure ref={rootRef} className="qui-sommes-nous-pilotage-lottie">
      <div
        className="qui-sommes-nous-pilotage-lottie__stage"
        aria-hidden
      >
        {inView ? (
          <LottieInteractions interactions={interactions}>
            <Lottie
              src={src}
              autoplay={false}
              loop={reduceMotion ? false : PILOTAGE_LOTTIE_LOOPS}
              lottieRef={lottieRef}
              className="qui-sommes-nous-pilotage-lottie__canvas"
              subscriptions={{
                [LottieSubscription.ready]: () => {
                  if (reduceMotion) holdLastFrame()
                },
                [LottieSubscription.complete]: () => {
                  if (!reduceMotion) holdLastFrame()
                },
              }}
            />
          </LottieInteractions>
        ) : (
          <div
            className="qui-sommes-nous-pilotage-lottie__placeholder"
            aria-hidden
          />
        )}
      </div>
      <figcaption className="qui-sommes-nous-pilotage-lottie__caption">
        {caption}
      </figcaption>
    </figure>
  )
}