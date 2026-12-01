"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import {
  Elements,
  ExpressCheckoutElement,
  PaymentElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js"
import type { Stripe, StripeExpressCheckoutElementReadyEvent } from "@stripe/stripe-js"
import { loadStripe } from "@stripe/stripe-js/pure"

import { getCommandePaymentStatus } from "@/app/order/commande-status"
import { initOrderEmbeddedPayment } from "@/app/order/embedded-payment"
import type { OrderCheckoutInput } from "@/lib/order/checkout-input"
import { Button } from "@/components/ui/button"
import { LoaderCore } from "@/components/ui/loader-core"
import {
  CheckoutParticulierTrackingNote,
  CheckoutReassuranceBanner,
} from "@/components/order/checkout-reassurance-banner"
import { OrderConfirmingState } from "@/components/order/order-success-screen"
import { OrderReceiptConfirmation } from "@/components/order/order-receipt-confirmation"
import { OrderTunnelHelpPhone } from "@/components/order/order-tunnel-help-phone"
import { cn } from "@/lib/utils"

const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? ""
let stripePromiseCache: Promise<Stripe | null> | null = null

/** Charge stripe.js uniquement à l’étape paiement (pas sur les pages vitrine). */
function getStripePromise(): Promise<Stripe | null> | null {
  if (!publishableKey.startsWith("pk_")) return null
  stripePromiseCache ??= loadStripe(publishableKey)
  return stripePromiseCache
}

function fmtTtcFromCents(cents: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
  }).format(cents / 100)
}

type EmbeddedCheckoutProps = {
  input: OrderCheckoutInput
  existingCommandeId?: string
  onCommandeId: (id: string) => void
  onBack: () => void
  onClose?: () => void
  deliveryDate: string
  onPostPaymentUiChange?: (active: boolean) => void
}

export function EmbeddedCheckout(props: EmbeddedCheckoutProps) {
  const [stripePromise] = useState(getStripePromise)
  const [clientSecret, setClientSecret] = useState<string | null>(null)
  const [commandeId, setCommandeId] = useState(props.existingCommandeId ?? "")
  const [amountTtcCents, setAmountTtcCents] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [success, setSuccess] = useState(false)
  const [serverConfirmed, setServerConfirmed] = useState(false)
  const [finalizing, setFinalizing] = useState(false)
  const [orderNumero, setOrderNumero] = useState<string | null>(null)
  const [emailConfirmed, setEmailConfirmed] = useState(true)
  const [needsPasswordSetup, setNeedsPasswordSetup] = useState(false)
  const [passwordSetupEmailSent, setPasswordSetupEmailSent] = useState(false)
  const [contactEmail, setContactEmail] = useState<string | null>(null)
  const [retryKey, setRetryKey] = useState(0)

  const startInit = useCallback(() => {
    setLoading(true)
    setError(null)
    setClientSecret(null)
  }, [])

  useEffect(() => {
    let cancelled = false
    startInit()

    initOrderEmbeddedPayment({
      ...props.input,
      existingCommandeId: props.existingCommandeId,
    })
      .then((result) => {
        if (cancelled) return
        if ("error" in result) {
          setError(result.error)
          setLoading(false)
          return
        }
        props.onCommandeId(result.commandeId)
        setCommandeId(result.commandeId)
        setAmountTtcCents(result.amountTtcCents)
        if (result.alreadyPaid) {
          setSuccess(true)
          setLoading(false)
          void getCommandePaymentStatus(result.commandeId).then((status) => {
            if (!("error" in status)) {
              setEmailConfirmed(status.emailConfirmed)
              setNeedsPasswordSetup(status.needsPasswordSetup)
              setPasswordSetupEmailSent(status.passwordSetupEmailSent)
              setContactEmail(status.contactEmail)
            }
            setServerConfirmed(true)
          })
          return
        }
        if (!result.clientSecret) {
          setError("Impossible d'initialiser le paiement. Réessayez.")
          setLoading(false)
          return
        }
        setClientSecret(result.clientSecret)
        setLoading(false)
      })
      .catch(() => {
        if (cancelled) return
        setError("Impossible d'initialiser le paiement. Réessayez.")
        setLoading(false)
      })

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.existingCommandeId, retryKey, startInit])

  useEffect(() => {
    if (!success || serverConfirmed || !commandeId) return

    let cancelled = false
    let timer: ReturnType<typeof setTimeout> | undefined
    const startedAt = Date.now()
    const pollMs = 1500
    const maxMs = 50_000
    const finalizeAfterMs = 18_000

    const finalizeTimer = setTimeout(() => {
      if (!cancelled) setFinalizing(true)
    }, finalizeAfterMs)

    const poll = async () => {
      const result = await getCommandePaymentStatus(commandeId)
      if (cancelled) return
      if (!("error" in result) && result.paid) {
        setOrderNumero(result.numero)
        setEmailConfirmed(result.emailConfirmed)
        setNeedsPasswordSetup(result.needsPasswordSetup)
        setPasswordSetupEmailSent(result.passwordSetupEmailSent)
        setContactEmail(result.contactEmail)
        setServerConfirmed(true)
        return
      }
      if (Date.now() - startedAt >= maxMs) return
      timer = setTimeout(() => {
        void poll()
      }, pollMs)
    }

    void poll()

    return () => {
      cancelled = true
      if (timer) clearTimeout(timer)
      if (finalizeTimer) clearTimeout(finalizeTimer)
    }
  }, [success, serverConfirmed, commandeId])

  const options = useMemo(
    () =>
      clientSecret
        ? {
            clientSecret,
            appearance: {
              theme: "stripe" as const,
              variables: {
                colorPrimary: "#35A238",
                colorText: "#172033",
                borderRadius: "12px",
              },
            },
          }
        : undefined,
    [clientSecret]
  )

  const showSuccessUi = success

  useEffect(() => {
    props.onPostPaymentUiChange?.(showSuccessUi)
    return () => props.onPostPaymentUiChange?.(false)
  }, [showSuccessUi, props.onPostPaymentUiChange])

  return (
    <div className="space-y-3.5">
      {showSuccessUi ? null : (
        <p className="text-left text-[14px] font-semibold leading-snug text-brand-navy">
          Paiement
        </p>
      )}

      {!stripePromise && !showSuccessUi ? (
        <PaymentErrorState
          message="Paiement intégré indisponible : clé publique Stripe manquante."
          onBack={props.onBack}
        />
      ) : showSuccessUi ? (
        serverConfirmed ? (
          <OrderReceiptConfirmation
            input={props.input}
            commandeId={commandeId}
            amountTtcCents={amountTtcCents}
            referenceNumero={orderNumero}
            contactEmail={contactEmail ?? props.input.contactEmail}
            emailConfirmed={emailConfirmed}
            needsPasswordSetup={needsPasswordSetup}
            passwordSetupEmailSent={passwordSetupEmailSent}
            onClose={props.onClose ?? props.onBack}
            mode={
              props.input.audience === "professionnel"
                ? "professionnel_paid"
                : "particulier_paid"
            }
            embedded
            autoPlay
            soundsEnabled
          />
        ) : (
          <OrderConfirmingState
            phase={finalizing ? "finalizing" : "confirming"}
            onClose={props.onClose ?? props.onBack}
          />
        )
      ) : loading ? (
        <PaymentLoadingState />
      ) : error && !clientSecret ? (
        <PaymentErrorState
          message={error}
          onBack={props.onBack}
          onRetry={() => setRetryKey((n) => n + 1)}
        />
      ) : clientSecret && options ? (
        <Elements key={clientSecret} stripe={stripePromise} options={options}>
          <CheckoutFields
            amountTtcCents={amountTtcCents}
            billingEmail={props.input.contactEmail}
            billingName={props.input.contactName}
            billingPhone={props.input.contactPhone}
            reassuranceVariant={props.input.audience}
            onBack={props.onBack}
            onSuccess={() => setSuccess(true)}
          />
        </Elements>
      ) : (
        <PaymentErrorState
          message="Impossible d'afficher le paiement. Réessayez."
          onBack={props.onBack}
          onRetry={() => setRetryKey((n) => n + 1)}
        />
      )}
    </div>
  )
}

function PaymentLoadingState() {
  return (
    <div className="order-tunnel-card flex min-h-[180px] flex-col items-center justify-center px-4 py-6 text-center">
      <LoaderCore
        caption="Préparation sécurisée du paiement…"
      />
      <p className="mt-1 text-[11px] text-muted-foreground">
        Cela ne prend que quelques secondes.
      </p>
    </div>
  )
}

function PaymentErrorState({
  message,
  onBack,
  onRetry,
}: {
  message: string
  onBack: () => void
  onRetry?: () => void
}) {
  return (
    <div className="order-tunnel-card space-y-3 border-amber-200/80 px-4 py-5 text-center">
      <p className="text-sm font-medium text-amber-900">{message}</p>
      <OrderTunnelHelpPhone />
      <div className="order-tunnel-step-actions">
        <Button
          variant="outline"
          type="button"
          className="order-tunnel-step-back h-10 rounded-xl"
          onClick={onBack}
        >
          Retour
        </Button>
        {onRetry ? (
          <Button
            type="button"
            className="order-tunnel-step-primary h-10 rounded-xl"
            onClick={onRetry}
          >
            Réessayer
          </Button>
        ) : null}
      </div>
    </div>
  )
}

function CheckoutFields({
  amountTtcCents,
  billingEmail,
  billingName,
  billingPhone,
  reassuranceVariant,
  onBack,
  onSuccess,
}: {
  amountTtcCents: number
  billingEmail?: string
  billingName?: string
  billingPhone?: string
  reassuranceVariant: "particulier" | "professionnel"
  onBack: () => void
  onSuccess: () => void
}) {
  const stripe = useStripe()
  const elements = useElements()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [expressReady, setExpressReady] = useState(false)
  const [showWallets, setShowWallets] = useState(false)
  const [walletAvailability, setWalletAvailability] = useState({
    applePay: false,
    googlePay: false,
  })
  const [cgvAccepted, setCgvAccepted] = useState(false)
  const amountLabel = fmtTtcFromCents(amountTtcCents)

  const handleReady = (event: StripeExpressCheckoutElementReadyEvent) => {
    const methods = event.availablePaymentMethods
    const applePay = Boolean(methods?.applePay)
    const googlePay = Boolean(methods?.googlePay)
    setWalletAvailability({ applePay, googlePay })
    setShowWallets(applePay || googlePay)
    setExpressReady(true)
  }

  const confirm = async () => {
    if (!stripe || !elements || busy) return
    if (!cgvAccepted) {
      setError("Veuillez accepter les Conditions Générales de Vente.")
      return
    }
    setBusy(true)
    setError(null)

    let timedOut = false
    const timeoutId = window.setTimeout(() => {
      timedOut = true
      setError(
        "La confirmation du paiement prend plus de temps que prévu. Vérifiez votre paiement avant de réessayer."
      )
      setBusy(false)
    }, 22_000)

    try {
      const { error: submitError } = await elements.submit()
      if (submitError) {
        if (!timedOut) {
          setError(submitError.message ?? "Vérifiez les informations de carte.")
        }
        return
      }

      const origin = window.location.origin
      const { error: confirmError, paymentIntent } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${origin}/?order=success`,
          payment_method_data: {
            billing_details: {
              email: billingEmail || undefined,
              name: billingName || undefined,
              phone: billingPhone || undefined,
            },
          },
        },
        redirect: "if_required",
      })

      if (confirmError) {
        if (!timedOut) {
          setError(confirmError.message ?? "Le paiement a été refusé. Réessayez.")
        }
        return
      }

      if (paymentIntent?.status === "succeeded") {
        onSuccess()
        return
      }

      if (!timedOut) {
        setError(
          "Paiement en cours de validation. Si le montant n’est pas débité, réessayez."
        )
      }
    } catch {
      if (!timedOut) {
        setError("Le paiement n’a pas pu être confirmé. Réessayez.")
      }
    } finally {
      window.clearTimeout(timeoutId)
      if (!timedOut) setBusy(false)
    }
  }

  return (
    <div className="space-y-3.5">
      <p className="rounded-xl border border-primary/12 bg-brand-warm-field/80 px-3.5 py-2.5 text-sm text-brand-navy">
        Montant de votre commande :{" "}
        <strong className="font-semibold tabular-nums text-primary">
          {amountLabel} TTC
        </strong>
      </p>

      <label
        htmlFor="order-cgv-accept"
        className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-primary/18 bg-brand-warm-field px-3 py-2.5 text-left text-[13px] leading-snug text-brand-navy"
      >
        <input
          id="order-cgv-accept"
          type="checkbox"
          checked={cgvAccepted}
          onChange={(e) => {
            setCgvAccepted(e.target.checked)
            if (e.target.checked) setError(null)
          }}
          className="mt-0.5 size-4 shrink-0 accent-[#35A238]"
        />
        <span>
          J’ai lu et j’accepte les{" "}
          <a
            href="/cgv"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary underline underline-offset-2 hover:text-brand-navy"
            onClick={(e) => e.stopPropagation()}
          >
            Conditions Générales de Vente
          </a>
        </span>
      </label>

      <div
        className={cn(
          "order-express-checkout w-full",
          cgvAccepted && !expressReady && "min-h-11",
          !cgvAccepted && "hidden",
          expressReady && !showWallets && "hidden",
          expressReady && showWallets && "space-y-3"
        )}
        data-apple-pay={walletAvailability.applePay ? "available" : "unavailable"}
        data-google-pay={walletAvailability.googlePay ? "available" : "unavailable"}
        data-express-ready={expressReady ? "true" : "false"}
      >
        {cgvAccepted ? (
          <ExpressCheckoutElement
            options={{
              paymentMethods: {
                applePay: "auto",
                googlePay: "auto",
                link: "never",
                paypal: "never",
                amazonPay: "never",
                klarna: "never",
              },
            }}
            onReady={handleReady}
            onConfirm={() => void confirm()}
          />
        ) : null}
        {showWallets ? (
          <p className="text-center text-[11px] text-muted-foreground">ou payer par carte</p>
        ) : null}
      </div>

      <div className="order-tunnel-card p-3 sm:p-3.5">
        <PaymentElement
          options={{
            layout: "tabs",
            wallets: {
              applePay: "never",
              googlePay: "never",
              link: "never",
            },
            fields: {
              billingDetails: {
                name: "never",
                email: "never",
                phone: "never",
              },
            },
          }}
        />
      </div>

      {error ? (
        <p className="text-center text-xs font-medium text-amber-800">{error}</p>
      ) : null}

      {reassuranceVariant === "professionnel" ? (
        <CheckoutReassuranceBanner variant="professionnel" centered />
      ) : null}

      <div
        className={cn(
          "order-tunnel-step-nav mt-auto space-y-2 pt-1",
          reassuranceVariant === "particulier" &&
            "max-md:sticky max-md:bottom-0 max-md:z-20 max-md:border-t max-md:border-primary/10 max-md:bg-gradient-to-t max-md:from-brand-warm max-md:via-brand-warm/98 max-md:to-brand-warm/85 max-md:pb-[max(0.5rem,env(safe-area-inset-bottom))] max-md:pt-2.5"
        )}
      >
        <OrderTunnelHelpPhone />
        <div className="order-tunnel-step-actions">
        <Button
          variant="outline"
          type="button"
          className="order-tunnel-step-back h-11 rounded-xl"
          disabled={busy}
          onClick={onBack}
        >
          Retour
        </Button>
        <Button
          type="button"
          className="order-embedded-pay-btn order-tunnel-step-primary h-11 min-h-11 rounded-xl border-0 bg-[#35A238] px-4 text-[15px] font-semibold tracking-[-0.01em] text-white shadow-lg shadow-[#35A238]/20 hover:bg-[#19752B] disabled:pointer-events-none disabled:bg-[#D0D5DD] disabled:text-white disabled:opacity-100 disabled:shadow-none"
          disabled={!stripe || !elements || busy || !cgvAccepted}
          onClick={() => void confirm()}
        >
          {busy ? "Finalisation en cours…" : "Finaliser ma commande"}
        </Button>
        </div>
      </div>

      {reassuranceVariant === "particulier" ? (
        <CheckoutParticulierTrackingNote className="mt-1 max-md:mt-2.5 max-md:mb-[calc(4.5rem+env(safe-area-inset-bottom,0px))]" />
      ) : null}
    </div>
  )
}
