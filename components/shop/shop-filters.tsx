'use client'

import { Checkbox } from '@/components/ui/checkbox'
import { Slider } from '@/components/ui/slider'
import { categories, PRICE_MAX, PRICE_MIN } from '@/lib/products'
import { formatPrice } from '@/lib/format'
import type { CategoryId } from '@/lib/types'

export function ShopFilters({
  selected,
  onToggleCategory,
  price,
  onPriceChange,
  counts,
  onReset,
}: {
  selected: CategoryId[]
  onToggleCategory: (id: CategoryId) => void
  price: [number, number]
  onPriceChange: (value: [number, number]) => void
  counts: Record<CategoryId, number>
  onReset: () => void
}) {
  return (
    <div className="flex flex-col gap-8">
      <fieldset className="flex flex-col gap-4">
        <legend className="mb-4 text-xs tracking-widest text-muted-foreground uppercase">Category</legend>
        {categories.map((category) => {
          const id = `filter-${category.id}`
          return (
            <div key={category.id} className="flex items-center gap-3">
              <Checkbox
                id={id}
                checked={selected.includes(category.id)}
                onCheckedChange={() => onToggleCategory(category.id)}
              />
              <label htmlFor={id} className="flex flex-1 cursor-pointer items-center justify-between text-sm">
                {category.name}
                <span className="text-xs text-muted-foreground tabular-nums">{counts[category.id]}</span>
              </label>
            </div>
          )
        })}
      </fieldset>

      <fieldset className="flex flex-col gap-5">
        <legend className="mb-4 text-xs tracking-widest text-muted-foreground uppercase">Price</legend>
        <Slider
          min={PRICE_MIN}
          max={PRICE_MAX}
          step={10}
          value={price}
          onValueChange={(value) => {
            if (Array.isArray(value)) onPriceChange([value[0], value[1]])
          }}
          aria-label="Price range"
        />
        <div className="flex items-center justify-between text-sm tabular-nums">
          <span>{formatPrice(price[0])}</span>
          <span className="text-muted-foreground">to</span>
          <span>{formatPrice(price[1])}</span>
        </div>
      </fieldset>

      <button
        type="button"
        onClick={onReset}
        className="h-10 rounded-full border border-input text-sm transition-colors hover:bg-muted"
      >
        Reset filters
      </button>
    </div>
  )
}
