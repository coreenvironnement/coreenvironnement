"use client"

import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { ChevronLeft, ChevronRight } from "lucide-react"

import {
  addMonthsYearMonth,
  buildOrderCalendarMonthGrid,
  formatMonthYearParis,
  minSelectableDeliveryDateISO,
  orderCalendarWeekdayLabels,
} from "@/lib/order/delivery-dates"
import { cn } from "@/lib/utils"

type OrderDatePickerCalendarProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  anchorRef: React.RefObject<HTMLElement | null>
  value: string
  min?: string
  onSelect: (iso: string) => void
}

function parseYearMonth(iso: string, fallbackMin: string): { year: number; month: number } {
  const source = iso.length ? iso : fallbackMin
  const [y, m] = source.split("-").map((part) => Number.parseInt(part, 10))
  return { year: y, month: m }
}

export function OrderDatePickerCalendar({
  open,
  onOpenChange,
  anchorRef,
  value,
  min,
  onSelect,
}: OrderDatePickerCalendarProps) {
  const titleId = useId()
  const panelRef = useRef<HTMLDivElement>(null)
  const [portalReady, setPortalReady] = useState(false)
  const minIso = min?.length ? min : minSelectableDeliveryDateISO()
  const [view, setView] = useState(() => parseYearMonth(value, minIso))
  const [position, setPosition] = useState({ top: 0, left: 0, width: 280 })

  useEffect(() => {
    setPortalReady(true)
  }, [])

  useEffect(() => {
    if (!open) return
    setView(parseYearMonth(value, minIso))
  }, [open, value, minIso])

  useLayoutEffect(() => {
    if (!open) return
    const anchor = anchorRef.current
    if (!anchor) return

    const updatePosition = () => {
      const rect = anchor.getBoundingClientRect()
      const width = Math.max(rect.width, 272)
      const margin = 8
      const left = Math.min(
        Math.max(margin, rect.left),
        window.innerWidth - width - margin
      )
      const panelHeight = panelRef.current?.offsetHeight ?? 320
      let top = rect.bottom + 6
      if (top + panelHeight > window.innerHeight - margin) {
        top = Math.max(margin, rect.top - panelHeight - 6)
      }
      setPosition({ top, left, width })
    }

    updatePosition()
    window.addEventListener("resize", updatePosition)
    window.addEventListener("scroll", updatePosition, true)
    return () => {
      window.removeEventListener("resize", updatePosition)
      window.removeEventListener("scroll", updatePosition, true)
    }
  }, [open, anchorRef, view])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onOpenChange(false)
      }
    }
    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node | null
      if (!target) return
      if (panelRef.current?.contains(target)) return
      if (anchorRef.current?.contains(target)) return
      onOpenChange(false)
    }
    document.addEventListener("keydown", onKeyDown)
    document.addEventListener("mousedown", onPointerDown)
    document.addEventListener("touchstart", onPointerDown)
    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.removeEventListener("mousedown", onPointerDown)
      document.removeEventListener("touchstart", onPointerDown)
    }
  }, [open, onOpenChange, anchorRef])

  const cells = useMemo(
    () =>
      buildOrderCalendarMonthGrid({
        year: view.year,
        month: view.month,
        minIso,
        valueIso: value,
      }),
    [view.year, view.month, minIso, value]
  )

  const monthLabel = formatMonthYearParis(view.year, view.month)
  const weekdayLabels = orderCalendarWeekdayLabels()

  if (!open || !portalReady) return null

  return createPortal(
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed z-[200] rounded-2xl border border-primary/15 bg-white p-3 shadow-[var(--shadow-vitrine-pop)] ring-1 ring-primary/[0.06]"
      style={{
        top: position.top,
        left: position.left,
        width: position.width,
      }}
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <button
          type="button"
          className="flex size-9 items-center justify-center rounded-xl border border-primary/12 text-brand-navy transition-colors hover:bg-brand-warm-field focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy/25"
          onClick={() =>
            setView((current) => {
              const next = addMonthsYearMonth(current.year, current.month, -1)
              return next
            })
          }
          aria-label="Mois précédent"
        >
          <ChevronLeft className="size-4" aria-hidden />
        </button>
        <p id={titleId} className="text-sm font-semibold text-brand-navy">
          {monthLabel}
        </p>
        <button
          type="button"
          className="flex size-9 items-center justify-center rounded-xl border border-primary/12 text-brand-navy transition-colors hover:bg-brand-warm-field focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy/25"
          onClick={() =>
            setView((current) => {
              const next = addMonthsYearMonth(current.year, current.month, 1)
              return next
            })
          }
          aria-label="Mois suivant"
        >
          <ChevronRight className="size-4" aria-hidden />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-0.5 text-center">
        {weekdayLabels.map((label) => (
          <span
            key={label}
            className="py-1 text-[10px] font-semibold uppercase tracking-wide text-brand-muted"
          >
            {label}
          </span>
        ))}
        {cells.map((cell) => {
          if (cell.kind === "pad") {
            return <span key={cell.key} className="aspect-square" aria-hidden />
          }
          return (
            <button
              key={cell.key}
              type="button"
              disabled={cell.disabled}
              onClick={() => {
                if (cell.disabled) return
                onSelect(cell.iso)
                onOpenChange(false)
              }}
              className={cn(
                "aspect-square rounded-xl text-[13px] font-semibold leading-none transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy/25",
                cell.selected
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : cell.disabled
                    ? cell.weekend
                      ? "cursor-not-allowed bg-brand-warm-field/80 text-brand-muted/35 line-through decoration-brand-muted/40"
                      : "cursor-not-allowed text-brand-muted/40"
                    : "text-brand-navy hover:bg-brand-warm-field"
              )}
              aria-label={
                cell.weekend && cell.disabled
                  ? `${cell.day}, week-end non disponible`
                  : `${cell.day}`
              }
              aria-pressed={cell.selected}
            >
              {cell.day}
            </button>
          )
        })}
      </div>

      <p className="mt-2 text-center text-[10px] leading-snug text-brand-muted">
        Livraisons du lundi au vendredi
      </p>
    </div>,
    document.body
  )
}