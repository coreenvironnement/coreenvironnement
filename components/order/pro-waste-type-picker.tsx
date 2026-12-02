"use client"

import Image from "next/image"
import { Recycle, TriangleAlert } from "lucide-react"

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
  className?: string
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
        "order-tunnel-pro-waste-category-card flex h-full w-full min-h-[4.75rem] gap-3 rounded-2xl border-2 p-3.5 text-left shadow-sm outline-none transition-colors",
        "flex-col items-stretch text-left sm:min-h-[5rem] sm:flex-row sm:items-start sm:p-4",
        "max-[379px]:items-center max-[379px]:text-center",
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
          "flex size-11 shrink-0 items-center justify-center rounded-xl sm:size-12",
          "max-[379px]:mx-auto",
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
        <span className="block text-pretty text-[15px] font-semibold leading-snug text-brand-navy sm:text-base">
          {meta.title}
        </span>
        <span className="mt-0.5 block text-pretty text-xs leading-snug text-brand-muted sm:text-[13px]">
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
      <div className="order-tunnel-waste-card__media relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-t-xl bg-[#F2F4F7]">
        <Image
          src={option.imageSrc}
          alt={option.imageAlt}
          fill
          className="object-cover object-center"
          sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 220px"
        />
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
  className,
}: Props) {
  const types = category ? proWasteTypesForCategory(category) : []

  return (
    <div
      className={cn(
        "order-tunnel-pro-waste-picker",
        category && embedded && "flex min-h-0 flex-1 flex-col",
        !category && "space-y-3",
        className
      )}
    >
      {!category ? (
        <>
          <div
            className="order-tunnel-pro-waste-categories mx-auto grid w-full max-w-2xl grid-cols-1 gap-3 min-[480px]:grid-cols-2 min-[480px]:gap-3 md:gap-4"
            role="group"
            aria-label="Catégorie de déchet"
          >
            <CategoryCard
              kind="non_dangereux"
              selected={false}
              embedded={embedded}
              onPick={() => onCategoryChange("non_dangereux")}
            />
            <CategoryCard
              kind="dangereux"
              selected={false}
              embedded={embedded}
              onPick={() => onCategoryChange("dangereux")}
            />
          </div>
          <p className="text-center text-[12px] leading-snug text-brand-muted sm:text-[13px]">
            Choisissez une catégorie, puis le type de déchet.
          </p>
        </>
      ) : (
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
          <div
            className="order-tunnel-waste-grid grid min-h-0 flex-1 grid-cols-2 items-stretch gap-3 overflow-x-hidden overflow-y-auto overscroll-contain pb-1 sm:gap-4 md:grid-cols-3 md:gap-3 lg:gap-4"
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
      )}
    </div>
  )
}