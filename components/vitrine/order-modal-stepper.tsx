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
}

export function OrderModalStepper({
  stepIndex,
  audience = "particulier",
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

  return (
    <div
      className="order-tunnel-stepper min-w-0"
      aria-label={`Étape ${stepIndex + 1} sur ${steps.length} : ${current?.label}`}
    >
      <p className="order-tunnel-stepper__eyebrow text-center text-[12px] font-medium leading-snug text-brand-navy md:sr-only">
        Étape {stepIndex + 1} sur {steps.length} · {current?.label}
      </p>

      <div className="order-tunnel-stepper__scroll mt-2 min-w-0 md:mt-2.5">
        <div className="order-tunnel-stepper__track flex w-full min-w-0 items-start">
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
                    "order-tunnel-stepper__cell flex min-w-0 flex-1 flex-col items-center",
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
                  <p
                    className={cn(
                      "order-tunnel-stepper__label mt-1 max-w-[4.5rem] text-center text-[9px] leading-tight sm:max-w-[5.25rem] sm:text-[10px] md:mt-1.5 md:max-w-[5.75rem] md:text-[11px]",
                      "whitespace-nowrap",
                      "max-md:sr-only",
                      active
                        ? "font-semibold text-brand-navy"
                        : done
                          ? "font-medium text-brand-navy/62"
                          : "font-medium text-brand-navy/42"
                    )}
                  >
                    {step.label}
                  </p>
                </div>
              </Fragment>
            )
          })}
        </div>
      </div>
    </div>
  )
}