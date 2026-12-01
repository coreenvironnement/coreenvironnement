import { SITE_PHONE_DISPLAY, SITE_PHONE_HREF } from "@/lib/site"
import { cn } from "@/lib/utils"

/** Ligne téléphone conseiller — pied d’étape tunnel (particulier / pro, toutes largeurs). */
export function OrderTunnelHelpPhone({ className }: { className?: string }) {
  return (
    <p
      className={cn(
        "text-center text-[11px] leading-snug text-brand-muted sm:text-[12px]",
        className
      )}
    >
      Besoin d&apos;aide&nbsp;?{" "}
      <a
        href={SITE_PHONE_HREF}
        className="font-semibold text-brand-green hover:text-[#19752B] hover:underline"
      >
        {SITE_PHONE_DISPLAY}
      </a>
    </p>
  )
}