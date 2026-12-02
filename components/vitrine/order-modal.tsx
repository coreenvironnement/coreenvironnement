"use client"

import { useEffect, useRef, useState } from "react"
import dynamic from "next/dynamic"
import { HugeiconsIcon } from "@hugeicons/react"
import { Cancel01Icon } from "@hugeicons/core-free-icons"

import { LoaderCore } from "@/components/ui/loader-core"
import { cn } from "@/lib/utils"

import { loadOrderWidget, preloadOrderWidget } from "./order-widget-loader"

const OrderWidget = dynamic(loadOrderWidget, {
  ssr: false,
  loading: () => (
    <div className="flex min-h-[240px] items-center justify-center">
      <LoaderCore caption="Chargement…" />
    </div>
  ),
})

import { VITRINE_ICON_STROKE } from "./icons"
import { OrderModalStepper } from "./order-modal-stepper"
import { useVitrineOrder } from "./order-context"
import type { OrderDemoMode } from "@/lib/order/dev-order-demo"

function orderModalTitle(audience: "particulier" | "professionnel"): string {
  return audience === "particulier" ? "Choisir ma benne" : "Commander une benne"
}

function demoModalTitle(demo: OrderDemoMode | null): string | null {
  if (demo === "order-success") return "Commande confirmée"
  if (demo === "order-confirming") return "Paiement"
  return null
}

function isPostPaymentDemo(demo: OrderDemoMode | null): boolean {
  return demo === "order-success" || demo === "order-confirming"
}

function OrderModalCloseButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Fermer"
      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] text-brand-muted transition-colors hover:bg-primary/10 hover:text-brand-navy"
    >
      <HugeiconsIcon icon={Cancel01Icon} size={18} strokeWidth={VITRINE_ICON_STROKE} />
    </button>
  )
}

export function VitrineOrderModal() {
  const { open, closeOrder, orderDemo } = useVitrineOrder()
  const [stepIndex, setStepIndex] = useState(0)
  const [postPaymentUi, setPostPaymentUi] = useState(false)
  const [audience, setAudience] = useState<"particulier" | "professionnel">(
    "particulier"
  )
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [hasOpened, setHasOpened] = useState(open)

  useEffect(() => {
    if (open) setHasOpened(true)
    else setPostPaymentUi(false)
  }, [open])

  useEffect(() => {
    if (hasOpened) return
    const onIntent = () => preloadOrderWidget()
    const opts = { once: true, passive: true, capture: true } as const
    window.addEventListener("pointerdown", onIntent, opts)
    window.addEventListener("focusin", onIntent, opts)
    return () => {
      window.removeEventListener("pointerdown", onIntent, opts)
      window.removeEventListener("focusin", onIntent, opts)
    }
  }, [hasOpened])

  const hideTunnelHeader = isPostPaymentDemo(orderDemo) || postPaymentUi
  const tunnelHeaderCompact = !orderDemo
  const dialogAriaLabel =
    demoModalTitle(orderDemo) ??
    (postPaymentUi ? "Confirmation de commande" : orderModalTitle(audience))

  useEffect(() => {
    if (!open) return
    const html = document.documentElement
    const { overflow: prevHtmlOverflow } = html.style
    const { overflow: prevBodyOverflow, position: prevBodyPosition, top: prevBodyTop, left: prevBodyLeft, right: prevBodyRight, width: prevBodyWidth } =
      document.body.style
    const scrollY = window.scrollY
    html.style.overflow = "hidden"
    document.body.style.overflow = "hidden"
    document.body.style.position = "fixed"
    document.body.style.top = `-${scrollY}px`
    document.body.style.left = "0"
    document.body.style.right = "0"
    document.body.style.width = "100%"
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeOrder()
    window.addEventListener("keydown", onKey)
    return () => {
      html.style.overflow = prevHtmlOverflow
      document.body.style.overflow = prevBodyOverflow
      document.body.style.position = prevBodyPosition
      document.body.style.top = prevBodyTop
      document.body.style.left = prevBodyLeft
      document.body.style.right = prevBodyRight
      document.body.style.width = prevBodyWidth
      window.scrollTo(0, scrollY)
      window.removeEventListener("keydown", onKey)
    }
  }, [open, closeOrder])

  return (
    <div
      className={cn(
        "fixed inset-0 z-[70] h-[100dvh] w-full max-w-[100vw] overflow-x-hidden overscroll-none",
        open ? "" : "pointer-events-none"
      )}
      aria-hidden={!open}
      inert={!open}
    >
      <div
        onClick={closeOrder}
        className={cn(
          "absolute inset-0 bg-brand-forest/55 backdrop-blur-sm transition-opacity duration-300",
          open ? "opacity-100" : "opacity-0"
        )}
      />

      <div
        className={cn(
          "absolute inset-0 flex h-[100dvh] w-full max-w-[100vw] items-stretch justify-center overflow-x-hidden lg:h-full lg:items-center lg:p-6"
        )}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-label={dialogAriaLabel}
          className={cn(
            "order-tunnel-shell relative flex h-[100dvh] w-full min-w-0 max-w-[100vw] max-h-none flex-col overflow-hidden rounded-none border border-primary/15 pb-[env(safe-area-inset-bottom)] shadow-[var(--shadow-vitrine-pop)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:h-auto lg:max-h-[min(92svh,100dvh)] lg:w-full lg:max-w-[min(72rem,94vw)] lg:rounded-2xl lg:pb-0",
            open
              ? "translate-y-0 opacity-100 lg:scale-100"
              : "translate-y-8 opacity-0 lg:translate-y-4 lg:scale-[0.97]"
          )}
          onClick={(e) => e.stopPropagation()}
        >
          {hideTunnelHeader ? (
            <div className="pointer-events-none absolute right-4 top-3.5 z-10 sm:right-6 sm:top-4">
              <div className="pointer-events-auto">
                <OrderModalCloseButton onClick={closeOrder} />
              </div>
            </div>
          ) : (
            <div
              className={cn(
                "order-tunnel-header relative shrink-0 border-b px-4 sm:px-6",
                tunnelHeaderCompact && "order-tunnel-header--compact"
              )}
            >
              <div className="absolute right-4 top-2.5 z-10 sm:right-6 sm:top-3">
                <OrderModalCloseButton onClick={closeOrder} />
              </div>
              <div className="order-tunnel-header__inner mx-auto w-full min-w-0">
                <div className="order-tunnel-header__title-block pt-0.5 text-center">
                  <h2
                    className={cn(
                      "order-tunnel-header__title text-pretty font-bold leading-tight text-brand-navy",
                      tunnelHeaderCompact
                        ? "order-tunnel-header__title--compact"
                        : "text-[18px] sm:text-[20px]"
                    )}
                  >
                    {orderModalTitle(audience)}
                  </h2>
                  {audience === "professionnel" ? (
                    <p
                      className={cn(
                        "order-tunnel-header__pro-hint mt-1 text-pretty leading-snug text-brand-muted",
                        !tunnelHeaderCompact && "text-[12px] sm:text-[13px]"
                      )}
                    >
                      Demande professionnelle, sans paiement en ligne
                    </p>
                  ) : null}
                </div>
                {!orderDemo ? (
                  <div className="order-tunnel-stepper-wrap mx-auto min-w-0 w-full max-w-[min(28rem,100%)]">
                    <OrderModalStepper
                      stepIndex={stepIndex}
                      audience={audience}
                      compact={tunnelHeaderCompact}
                    />
                  </div>
                ) : null}
              </div>
            </div>
          )}

          <div
            ref={scrollContainerRef}
            className={cn(
              "order-tunnel-scroll min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-5 pb-3 sm:px-6 sm:pb-4",
              hideTunnelHeader ? "pt-3.5 sm:pt-4" : "pt-1 sm:pt-1.5"
            )}
          >
            {hasOpened ? (
              <OrderWidget
                variant="embedded"
                open={open}
                onStepIndexChange={setStepIndex}
                onAudienceChange={setAudience}
                onClose={closeOrder}
                scrollContainerRef={scrollContainerRef}
                onPostPaymentUiChange={setPostPaymentUi}
              />
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}
