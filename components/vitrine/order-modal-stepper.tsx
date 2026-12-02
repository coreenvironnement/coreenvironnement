"use client"

import { Fragment, useEffect, useRef } from "react"

import { cn } from "@/lib/utils"

import { getOrderTunnelSteps } from "@/lib/order/tunnel-steps"

import {
  OrderTunnelStepDoneIcon,
  OrderTunnelStepIcon,
} from "./order-tunnel-step-icons"

type OrderModalStepperProps = {
  stepIndex: number
  audience?: "particulier" | "professionnel"
  compact?: boolean
}

export function OrderModalStepper({
  stepIndex,
  audience = "particulier",
  compact = false,
}: OrderModalStepperProps) {
  const steps = getOrderTunnelSteps(audience)
  const current = steps[stepIndex]
  const activeCellRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    activeCellRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    })
  }, [stepIndex])

  const manySteps = steps.length >= 6

  return (
    <div
      className={cn(
        "order-tunnel-stepper min-w-0",
        compact && "order-tunnel-stepper--compact",
        compact && manySteps && "order-tunnel-stepper--steps-6"
      )}
      aria-label={`Étape ${stepIndex + 1} sur ${steps.length} : ${current?.label}`}
    >
      <div className="order-tunnel-stepper__scroll min-w-0">
        <div className="order-tunnel-stepper__track flex w-full min-w-0 items-start justify-center">
          {steps.map((step, index) => {
            const active = index === stepIndex
            const done = index < stepIndex
            const connectorDone = index > 0 && stepIndex >= index

            return (
              <Fragment key={step.id}>
                {index > 0 ? (
                  <div
                    className={cn(
                      "order-tunnel-stepper__connector",
                      connectorDone && "order-tunnel-stepper__connector--done"
                    )}
                    aria-hidden
                  />
                ) : null}
                <div
                  ref={active ? activeCellRef : undefined}
                  className={cn(
                    "order-tunnel-stepper__cell flex min-w-0 shrink-0 flex-col items-center",
                    active && "order-tunnel-stepper__cell--active"
                  )}
                >
                  <span
                    className={cn(
                      "order-tunnel-stepper__tile",
                      done && "order-tunnel-stepper__tile--done",
                      active && "order-tunnel-stepper__tile--active",
                      !done && !active && "order-tunnel-stepper__tile--upcoming"
                    )}
                  >
                    {done ? (
                      <OrderTunnelStepDoneIcon className="order-tunnel-stepper__icon" />
                    ) : (
                      <OrderTunnelStepIcon
                        stepId={step.id}
                        className="order-tunnel-stepper__icon"
                      />
                    )}
                  </span>
                  <p className="sr-only">{step.label}</p>
                </div>
              </Fragment>
            )
          })}
        </div>
      </div>

      <p
        className={cn(
          "order-tunnel-stepper__eyebrow text-center font-medium leading-snug text-brand-navy",
          !compact && "mt-2 text-[12px] sm:text-[13px]"
        )}
      >
        Étape {stepIndex + 1} sur {steps.length} · {current?.label}
      </p>
    </div>
  )
}