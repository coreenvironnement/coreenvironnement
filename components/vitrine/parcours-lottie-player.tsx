"use client"

import { useRef } from "react"
import {
  Lottie,
  LottieHandle,
  LottieInteractions,
  LottieSubscription,
  lottieInView,
} from "lottie-react"

const PARCOURS_LOTTIE_LOOP_COUNT = 3

export function ParcoursLottiePlayer({
  animationSrc,
  reduceMotion,
}: {
  animationSrc: string
  reduceMotion: boolean
}) {
  const lottieRef = useRef<LottieHandle>(null)

  const holdLastFrame = () => {
    lottieRef.current?.seek({ percent: 100 })
  }

  const interactions = reduceMotion
    ? []
    : [
        lottieInView({
          amount: 0.15,
          margin: "0px 0px -6% 0px",
        }),
      ]

  return (
    <LottieInteractions interactions={interactions}>
      <Lottie
        src={animationSrc}
        autoplay={false}
        loop={reduceMotion ? false : PARCOURS_LOTTIE_LOOP_COUNT}
        lottieRef={lottieRef}
        className="h-full w-full max-h-[min(240px,52vw)] max-w-[min(100%,420px)]"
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
  )
}
