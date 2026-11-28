import { MessageCircle } from "lucide-react"

import { VitrineContactForm } from "@/components/vitrine/vitrine-contact-form"
import { LEGAL_COMPANY } from "@/lib/legal"
import {
  CONTACT_WHATSAPP_BODY,
  CONTACT_WHATSAPP_EYEBROW,
  CONTACTEZ_NOUS_HERO_INTRO,
  CONTACTEZ_NOUS_HERO_TITLE,
} from "@/lib/seo/contact-content"
import {
  SITE_CONTACT_HOURS_DISPLAY,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_HREF,
  SITE_WHATSAPP_HREF,
} from "@/lib/site"

import { VITRINE_HEADER_CONTENT_OFFSET_CLASS } from "./header-layout"
import { VitrineFooter } from "./vitrine-footer"
import { VitrineHeader } from "./vitrine-header"
import { VitrineMobileActionBar } from "./vitrine-mobile-action-bar"
import { VitrineOrderModal } from "./order-modal"
import { VitrineOrderProvider } from "./order-context"

const MAILTO_HREF = `mailto:${LEGAL_COMPANY.email}`

function AsideDivider() {
  return <div className="h-px bg-brand-border/80" aria-hidden />
}

export function VitrineContactezNous() {
  return (
    <VitrineOrderProvider>
      <div className="vitrine-root vitrine--with-action-bar min-h-screen">
        <VitrineHeader forceSolid />
        <main id="contenu" className={VITRINE_HEADER_CONTENT_OFFSET_CLASS}>
          <section className="border-b border-brand-border bg-brand-bg py-10 sm:py-14">
            <div className="container-x mx-auto max-w-3xl text-center">
              <h1 className="vitrine-h1 text-balance">{CONTACTEZ_NOUS_HERO_TITLE}</h1>
              <p className="vitrine-section-intro mx-auto mt-4 max-w-3xl">{CONTACTEZ_NOUS_HERO_INTRO}</p>
            </div>
          </section>

          <section className="bg-brand-bg-alt py-10 sm:py-14">
            <div className="container-x mx-auto max-w-6xl">
              <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(280px,360px)] lg:items-start lg:gap-10">
                <VitrineContactForm />

                <aside className="flex flex-col gap-5">
                  <div className="rounded-[var(--radius-card)] bg-[#0c1810] p-6 text-white shadow-[0_12px_40px_-16px_rgb(12_24_16/0.55)] sm:p-7">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/70">
                      {CONTACT_WHATSAPP_EYEBROW}
                    </p>
                    <p className="mt-3 text-[15px] leading-relaxed text-white/90">
                      {CONTACT_WHATSAPP_BODY}
                    </p>
                    <a
                      href={SITE_WHATSAPP_HREF}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-center text-[15px] font-semibold text-white transition-colors hover:bg-[#1ebe5d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c1810]"
                    >
                      <MessageCircle className="size-[18px] shrink-0" strokeWidth={2} aria-hidden />
                      Contacter par WhatsApp
                    </a>
                  </div>

                  <div className="rounded-[var(--radius-card)] border border-brand-border bg-white p-6 shadow-[var(--shadow-vitrine-soft)] sm:p-7">
                    <div className="space-y-5">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-brand-muted">
                          Par téléphone
                        </p>
                        <a
                          href={SITE_PHONE_HREF}
                          className="mt-2 block text-lg font-semibold text-brand-navy hover:text-brand-green"
                        >
                          {SITE_PHONE_DISPLAY}
                        </a>
                        <p className="mt-1 text-sm text-brand-muted">{SITE_CONTACT_HOURS_DISPLAY}</p>
                      </div>

                      <AsideDivider />

                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-brand-muted">
                          Par e-mail
                        </p>
                        <a
                          href={MAILTO_HREF}
                          className="mt-2 block text-base font-semibold text-brand-navy break-all hover:text-brand-green"
                        >
                          {LEGAL_COMPANY.email}
                        </a>
                      </div>

                      <AsideDivider />

                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-brand-muted">
                          Siège social
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-brand-navy">
                          {LEGAL_COMPANY.address}
                        </p>
                      </div>
                    </div>
                  </div>
                </aside>
              </div>
            </div>
          </section>
        </main>
        <VitrineFooter />
        <VitrineOrderModal />
        <VitrineMobileActionBar />
      </div>
    </VitrineOrderProvider>
  )
}