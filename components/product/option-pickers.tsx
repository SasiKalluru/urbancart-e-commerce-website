'use client'

import { Minus, Plus } from 'lucide-react'
import type { ProductColor } from '@/lib/types'
import { cn } from '@/lib/utils'

export function ColorPicker({
  colors,
  value,
  onChange,
}: {
  colors: ProductColor[]
  value: string
  onChange: (value: string) => void
}) {
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="text-sm">
        Color: <span className="text-muted-foreground">{value}</span>
      </legend>
      <div className="flex flex-wrap gap-2">
        {colors.map((color) => {
          const selected = color.name === value
          return (
            <label
              key={color.name}
              className={cn(
                'relative flex size-9 cursor-pointer items-center justify-center rounded-full border transition-all has-focus-visible:outline-2 has-focus-visible:outline-ring',
                selected ? 'border-foreground' : 'border-transparent hover:border-border',
              )}
            >
              <input
                type="radio"
                name="color"
                value={color.name}
                checked={selected}
                onChange={() => onChange(color.name)}
                className="sr-only"
              />
              <span className="sr-only">{color.name}</span>
              <span
                aria-hidden="true"
                className="size-7 rounded-full border border-border"
                style={{ backgroundColor: color.hex }}
              />
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

export function SizePicker({
  sizes,
  value,
  onChange,
}: {
  sizes: string[]
  value: string
  onChange: (value: string) => void
}) {
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="text-sm">
        Size: <span className="text-muted-foreground">{value}</span>
      </legend>
      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => {
          const selected = size === value
          return (
            <label
              key={size}
              className={cn(
                'flex h-10 min-w-12 cursor-pointer items-center justify-center rounded-full border px-4 text-sm transition-colors has-focus-visible:outline-2 has-focus-visible:outline-ring',
                selected
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-input hover:border-foreground',
              )}
            >
              <input
                type="radio"
                name="size"
                value={size}
                checked={selected}
                onChange={() => onChange(size)}
                className="sr-only"
              />
              {size}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 10,
  label = 'Quantity',
  size = 'md',
}: {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  label?: string
  size?: 'sm' | 'md'
}) {
  const btn = size === 'sm' ? 'size-8' : 'size-11'
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex items-center rounded-full border border-input"
    >
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className={cn(btn, 'flex items-center justify-center rounded-full transition-colors hover:bg-muted disabled:opacity-40')}
      >
        <Minus className="size-3.5" />
      </button>
      <span aria-live="polite" className="min-w-8 text-center text-sm tabular-nums">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label="Increase quantity"
        className={cn(btn, 'flex items-center justify-center rounded-full transition-colors hover:bg-muted disabled:opacity-40')}
      >
        <Plus className="size-3.5" />
      </button>
    </div>
  )
}
