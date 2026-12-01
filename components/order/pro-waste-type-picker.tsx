"use client"

import Image from "next/image"
import { ArrowLeft, ImageIcon, Recycle, TriangleAlert } from "lucide-react"

import {
  type ProWasteCategory,
  type ProWasteTypeId,
  PRO_WASTE_CATEGORY_LABELS,
  proWasteTypeById,
  proWasteTypesForCategory,
} from "@/lib/order/pro-waste-types"
import { cn } from "@/lib/utils"

type Props = {
  category: ProWasteCategory | null
  wasteTypeId: ProWasteTypeId | null
  onCategoryChange: (category: ProWasteCategory | null) => void
  onSelectWasteType: (id: ProWasteTypeId) => void
  embedded?: boolean
}

function CategoryCard({
  kind,
  selected,
  onPick,
  embedded,
}: {
  kind: ProWasteCategory
  selected: boolean
  onPick: () => void
  embedded?: boolean
}) {
  const meta = PRO_WASTE_CATEGORY_LABELS[kind]
  const Icon = kind === "dangereux" ? TriangleAlert : Recycle
  const isHazard = kind === "dangereux"

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onPick}
      className={cn(
        "flex w-full items-start gap-3 rounded-2xl border-2 p-3.5 text-left shadow-sm outline-none transition-colors sm:p-4",
        "focus-visible:border-brand-green focus-visible:ring-2 focus-visible:ring-brand-green/25",
        selected
          ? isHazard
            ? "border-amber-700/50 bg-amber-50/80"
            : "border-brand-navy bg-primary/10"
          : embedded
            ? "border-primary/20 bg-brand-warm-field hover:border-brand-green/35 hover:bg-primary/[0.06]"
            : "border-border/80 bg-card/90 hover:border-brand-navy/35"
      )}
    >
      <span
        className={cn(
          "flex size-11 shrink-0 items-center justify-center rounded-xl",
          selected
            ? isHazard
              ? "bg-amber-100"
              : "bg-primary/15"
            : "bg-brand-green/[0.06]"
        )}
      >
        <Icon
          className={cn(
            "size-[1.25rem]",
            selected
              ? isHazard
                ? "text-amber-800"
                : "text-primary"
              : "text-brand-navy/55"
          )}
          aria-hidden
        />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-semibold leading-snug text-brand-navy sm:text-base">
          {meta.title}
        </span>
        <span className="mt-0.5 block text-xs leading-snug text-brand-muted sm:text-[13px]">
          {meta.description}
        </span>
      </span>
    </button>
  )
}

function WasteTypeCard({
  id,
  selected,
  onSelect,
}: {
  id: ProWasteTypeId
  selected: boolean
  onSelect: () => void
}) {
  const option = proWasteTypeById(id)
  if (!option) return null

  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      data-waste-id={id}
      onClick={onSelect}
      className={cn(
        "order-tunnel-waste-card flex h-auto w-full flex-col self-start overflow-hidden rounded-xl border bg-white text-left shadow-sm outline-none transition-[border-color,box-shadow]",
        "focus-visible:ring-2 focus-visible:ring-brand-green/40 focus-visible:ring-offset-2",
        selected
          ? "border-brand-green ring-1 ring-brand-green/25"
          : "border-[#E4E7EC] hover:border-brand-green/35"
      )}
    >
      <div className="order-tunnel-waste-card__media relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-t-xl bg-[#E8ECE9]">
        {option.imageSrc ? (
          <Image
            src={option.imageSrc}
            alt={option.imageAlt ?? option.title}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 220px"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 px-2 text-center text-brand-muted">
            <ImageIcon className="size-8 opacity-40" strokeWidth={1.5} aria-hidden />
            <span className="text-[10px] font-medium uppercase tracking-wide opacity-70">
              Illustration à venir
            </span>
          </div>
        )}
        <span
          className={cn(
            "absolute right-2 top-2 flex size-[22px] items-center justify-center rounded-full border-2 bg-white shadow-sm",
            selected ? "border-brand-green" : "border-[#D0D5DD]"
          )}
          aria-hidden
        >
          {selected ? (
            <span className="size-2.5 rounded-full bg-brand-green" />
          ) : null}
        </span>
      </div>
      <div className="order-tunnel-waste-card__body flex shrink-0 flex-col gap-1 px-2.5 pb-3 pt-2.5 sm:px-3 sm:pb-3.5 sm:pt-3">
        <span className="order-tunnel-waste-card__title text-[13px] font-bold leading-snug text-brand-navy sm:text-[14px]">
          {option.title}
        </span>
        <span className="order-tunnel-waste-card__description text-[11px] leading-relaxed text-brand-muted sm:text-[12px]">
          {option.description}
        </span>
      </div>
    </button>
  )
}

export function ProWasteTypePicker({
  category,
  wasteTypeId,
  onCategoryChange,
  onSelectWasteType,
  embedded,
}: Props) {
  const types = category ? proWasteTypesForCategory(category) : []

  return (
    <div className="space-y-3.5">
      <div
        className="grid gap-2.5 sm:grid-cols-2 sm:gap-3"
        role="group"
        aria-label="Catégorie de déchet"
      >
        <CategoryCard
          kind="non_dangereux"
          selected={category === "non_dangereux"}
          embedded={embedded}
          onPick={() => {
            if (category !== "non_dangereux") {
              onCategoryChange("non_dangereux")
            }
          }}
        />
        <CategoryCard
          kind="dangereux"
          selected={category === "dangereux"}
          embedded={embedded}
          onPick={() => {
            if (category !== "dangereux") {
              onCategoryChange("dangereux")
            }
          }}
        />
      </div>

      {category ? (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[12px] font-semibold uppercase tracking-wide text-brand-muted">
              {PRO_WASTE_CATEGORY_LABELS[category].title}
            </p>
            <button
              type="button"
              className="inline-flex items-center gap-1 text-[12px] font-semibold text-brand-green hover:text-[#19752B]"
              onClick={() => onCategoryChange(null)}
            >
              <ArrowLeft className="size-3.5" aria-hidden />
              Catégorie
            </button>
          </div>
          <div
            className="order-tunnel-waste-grid grid grid-cols-2 items-stretch gap-3 sm:gap-3.5 md:grid-cols-3 md:gap-3 lg:gap-4"
            role="radiogroup"
            aria-label="Type de déchet détaillé"
          >
            {types.map((t) => (
              <WasteTypeCard
                key={t.id}
                id={t.id}
                selected={wasteTypeId === t.id}
                onSelect={() => onSelectWasteType(t.id)}
              />
            ))}
          </div>
        </div>
      ) : (
        <p className="text-center text-[12px] leading-snug text-brand-muted sm:text-[13px]">
          Choisissez d&apos;abord une catégorie, puis le type de déchet.
        </p>
      )}
    </div>
  )
}