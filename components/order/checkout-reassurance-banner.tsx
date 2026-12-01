import type { ReactNode } from "react"
import {
  Mail,
  MapPin,
  MapPinned,
  Phone,
  Receipt,
  Recycle,
  Truck,
} from "lucide-react"

import { SITE_PHONE_DISPLAY, SITE_PHONE_HREF } from "@/lib/site"
import { cn } from "@/lib/utils"

export type CheckoutReassuranceVariant = "particulier" | "professionnel"

type CheckoutReassuranceBannerProps = {
  variant: CheckoutReassuranceVariant
  className?: string
  /** Tunnel modale : icône et titres centrés. */
  centered?: boolean
}

const ICON_STROKE = 1.75

function TruckBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#35A238] text-white sm:size-12",
        className
      )}
      aria-hidden
    >
      <Truck className="size-6 sm:size-[26px]" strokeWidth={1.65} />
    </span>
  )
}

function MiddleItem({
  icon,
  children,
  centered,
}: {
  icon: ReactNode
  children: ReactNode
  centered?: boolean
}) {
  return (
    <span
      className={cn(
        "inline-flex min-w-0 max-w-full gap-2 text-[13px] font-semibold leading-snug text-[#1a2e22] sm:text-[14px]",
        centered ? "flex-col items-center text-center" : "items-center"
      )}
    >
      <span className="shrink-0 text-[#35A238]">{icon}</span>
      <span className="min-w-0 text-pretty">{children}</span>
    </span>
  )
}

function PhoneRow({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-center gap-x-2 gap-y-1 border-t border-[#d5ddd8] bg-white px-3 py-2.5 text-center text-[13px] leading-snug text-[#1a2e22] sm:px-4 sm:py-3 sm:text-[14px]",
        className
      )}
    >
      <Phone className="size-4 shrink-0 text-[#35A238]" strokeWidth={ICON_STROKE} aria-hidden />
      <span>
        Une question ?{" "}
        <a
          href={SITE_PHONE_HREF}
          className="font-bold text-[#35A238] underline-offset-2 hover:underline"
        >
          {SITE_PHONE_DISPLAY}
        </a>
      </span>
    </div>
  )
}

export function CheckoutReassuranceBanner({
  variant,
  className,
  centered = false,
}: CheckoutReassuranceBannerProps) {
  const isParticulier = variant === "particulier"

  return (
    <aside
      className={cn(
        "w-full overflow-hidden rounded-2xl border border-[#c5cfc9] bg-white font-sans shadow-[0_1px_2px_rgb(14_32_16/0.04)]",
        centered && "text-center",
        className
      )}
      aria-label="Réassurance CORE Environnement"
    >
      <div
        className={cn(
          "flex gap-3 bg-[#E9F1EC] px-3 py-3 sm:gap-3.5 sm:px-4 sm:py-3.5",
          centered ? "flex-col items-center text-center" : "items-start"
        )}
      >
        <TruckBadge className={centered ? "mx-auto" : undefined} />
        <div className={cn("min-w-0 pt-0.5", centered ? "w-full max-w-sm" : "flex-1")}>
          <p className="text-[15px] font-bold leading-snug text-[#142018] sm:text-[16px]">
            {isParticulier
              ? "Livraison et enlèvement inclus"
              : "De la livraison à l'enlèvement"}
          </p>
          <p className="mt-0.5 text-[12px] font-medium leading-snug text-[#3d4f45] sm:text-[13px]">
            {isParticulier
              ? "Traitement des déchets acceptés compris"
              : "CORE organise votre location de benne."}
          </p>
        </div>
      </div>

      <div
        className={cn(
          "flex flex-col gap-2.5 bg-white px-3 py-2.5 sm:px-4 sm:py-3",
          centered
            ? "items-center justify-center"
            : "items-stretch sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-3 sm:gap-y-2"
        )}
      >
        {isParticulier ? (
          <>
            <MiddleItem
              centered={centered}
              icon={<Receipt className="size-[18px]" strokeWidth={ICON_STROKE} />}
            >
              Montant TTC affiché
            </MiddleItem>
            {!centered ? (
              <span
                className="hidden h-4 w-px shrink-0 bg-[#c5cfc9] sm:inline"
                aria-hidden
              />
            ) : null}
            <MiddleItem
              centered={centered}
              icon={<Mail className="size-[18px]" strokeWidth={ICON_STROKE} />}
            >
              Confirmation par e-mail
            </MiddleItem>
          </>
        ) : (
          <>
            <MiddleItem
              centered={centered}
              icon={<MapPin className="size-[18px]" strokeWidth={ICON_STROKE} />}
            >
              Livraison sur place
            </MiddleItem>
            {!centered ? (
              <span
                className="hidden h-4 w-px shrink-0 bg-[#c5cfc9] sm:inline"
                aria-hidden
              />
            ) : null}
            <MiddleItem
              centered={centered}
              icon={<Recycle className="size-[18px]" strokeWidth={ICON_STROKE} />}
            >
              Traitement en centre agréé
            </MiddleItem>
          </>
        )}
      </div>

      <PhoneRow />
    </aside>
  )
}

/** Bloc compact sous le bouton payer - tunnel particulier uniquement. */
export function CheckoutParticulierTrackingNote({ className }: { className?: string }) {
  return (
    <aside
      className={cn(
        "mx-auto flex w-full max-w-lg flex-col items-center justify-center gap-2 text-center font-[family-name:var(--font-body)]",
        "rounded-xl border border-[#c5cfc9]/90 bg-[#f7faf8] px-3.5 py-3 shadow-[0_1px_2px_rgb(14_32_16/0.03)] sm:gap-2.5 sm:px-4 sm:py-3.5",
        className
      )}
      aria-label="Suivi de livraison"
    >
      <span
        className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#35A238]/12"
        aria-hidden
      >
        <MapPinned
          className="size-[17px] text-[#35A238] sm:size-[18px]"
          strokeWidth={1.75}
        />
      </span>
      <div className="min-w-0 max-w-md space-y-1">
        <p className="text-pretty text-[13px] font-semibold leading-snug tracking-[-0.01em] text-[#142018] sm:text-[14px]">
          Retrouvez votre commande dans votre espace client
        </p>
        <p className="text-pretty text-[12px] font-medium leading-snug text-[#3d4f45] sm:text-[13px]">
          Votre espace client est créé après la réservation. Consultez-y l’état de votre
          commande et la date de livraison prévue.
        </p>
      </div>
    </aside>
  )
}
