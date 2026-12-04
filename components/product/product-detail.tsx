'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronDown, RotateCcw, ShieldCheck, Truck } from 'lucide-react'
import { useStore } from '@/components/providers/store-provider'
import { getCategory } from '@/lib/products'
import type { Product } from '@/lib/types'
import { cn } from '@/lib/utils'
import { ColorPicker, QuantityStepper, SizePicker } from './option-pickers'
import { Price } from './price'
import { Rating } from './rating'
import { WishlistButton } from './wishlist-button'

export function ProductDetail({ product }: { product: Product }) {
  const { addToCart } = useStore()
  const [activeImage, setActiveImage] = useState(0)
  const [color, setColor] = useState(product.colors[0].name)
  const [size, setSize] = useState(product.sizes?.[0] ?? '')
  const [quantity, setQuantity] = useState(1)
  const category = getCategory(product.category)

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
      <div className="flex flex-col-reverse gap-4 md:flex-row">
        {product.images.length > 1 && (
          <div className="flex gap-3 md:flex-col" role="group" aria-label="Product images">
            {product.images.map((src, i) => (
              <button
                key={src + i}
                type="button"
                onClick={() => setActiveImage(i)}
                aria-label={`Show image ${i + 1}`}
                aria-pressed={activeImage === i}
                className={cn(
                  'relative aspect-square w-20 overflow-hidden rounded-xl bg-muted transition-opacity',
                  activeImage === i ? 'ring-2 ring-foreground' : 'opacity-60 hover:opacity-100',
                )}
              >
                <Image src={src || '/placeholder.svg'} alt="" fill sizes="80px" className="object-cover" />
              </button>
            ))}
          </div>
        )}
        <div className="relative aspect-[4/5] flex-1 overflow-hidden rounded-3xl bg-muted">
          <Image
            key={activeImage}
            src={product.images[activeImage] || '/placeholder.svg'}
            alt={product.name}
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="animate-in object-cover duration-500 fade-in"
          />
          {product.badge && (
            <span className="absolute top-4 left-4 rounded-full bg-background/90 px-3 py-1 text-xs font-medium tracking-wide uppercase">
              {product.badge}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-7 lg:py-4">
        <div className="flex flex-col gap-3">
          <Link
            href={`/shop?category=${product.category}`}
            className="w-fit text-xs tracking-widest text-muted-foreground uppercase hover:text-foreground"
          >
            {category?.name}
          </Link>
          <h1 className="font-serif text-5xl leading-none text-balance md:text-6xl">{product.name}</h1>
          <Rating value={product.rating} count={product.reviewCount} className="text-sm" />
        </div>

        <Price price={product.price} compareAtPrice={product.compareAtPrice} size="lg" showDiscount />
        <p className="text-base leading-relaxed text-muted-foreground">{product.description}</p>

        <ColorPicker colors={product.colors} value={color} onChange={setColor} />
        {product.sizes && <SizePicker sizes={product.sizes} value={size} onChange={setSize} />}

        <div className="flex flex-wrap items-center gap-3">
          <QuantityStepper value={quantity} onChange={setQuantity} />
          <button
            type="button"
            onClick={() => addToCart(product, { color, size: size || undefined, quantity })}
            className="h-11 min-w-48 flex-1 rounded-full bg-primary px-8 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Add to bag
          </button>
          <WishlistButton product={product} className="size-11 border border-input shadow-none" />
        </div>

        <ul className="grid gap-3 rounded-2xl bg-secondary p-5 text-sm text-secondary-foreground sm:grid-cols-3">
          <li className="flex items-center gap-2">
            <Truck className="size-4 shrink-0" aria-hidden="true" /> Free shipping over $150
          </li>
          <li className="flex items-center gap-2">
            <RotateCcw className="size-4 shrink-0" aria-hidden="true" /> 30-day returns
          </li>
          <li className="flex items-center gap-2">
            <ShieldCheck className="size-4 shrink-0" aria-hidden="true" /> 2-year warranty
          </li>
        </ul>

        <div className="border-t border-border">
          <Disclosure title="Details & materials" defaultOpen>
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
              {product.specs.map((spec) => (
                <div key={spec.label} className="contents">
                  <dt className="text-muted-foreground">{spec.label}</dt>
                  <dd>{spec.value}</dd>
                </div>
              ))}
            </dl>
          </Disclosure>
          <Disclosure title="Shipping & returns">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Orders ship within 1–2 business days. Standard delivery takes 3–5 days. Unworn items can be
              returned within 30 days for a full refund.
            </p>
          </Disclosure>
        </div>
      </div>
    </div>
  )
}

function Disclosure({
  title,
  children,
  defaultOpen,
}: {
  title: string
  children: React.ReactNode
  defaultOpen?: boolean
}) {
  return (
    <details open={defaultOpen} className="group border-b border-border">
      <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-sm font-medium [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="pb-5">{children}</div>
    </details>
  )
}
