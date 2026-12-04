'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Eye, Plus } from 'lucide-react'
import { useStore } from '@/components/providers/store-provider'
import { getCategory } from '@/lib/products'
import type { Product } from '@/lib/types'
import { Price } from './price'
import { Rating } from './rating'
import { WishlistButton } from './wishlist-button'

export function ProductCard({
  product,
  onQuickView,
  priority = false,
}: {
  product: Product
  onQuickView?: (product: Product) => void
  priority?: boolean
}) {
  const { addToCart } = useStore()
  const category = getCategory(product.category)

  return (
    <article className="group flex flex-col gap-4">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted shadow-sm transition-shadow duration-300 group-hover:shadow-lg">
        <Link href={`/product/${product.slug}`} aria-label={product.name} className="absolute inset-0">
          <Image
            src={product.images[0] || '/placeholder.svg'}
            alt={product.name}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        {product.badge && (
          <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-background/90 px-3 py-1 text-[11px] font-medium tracking-wide uppercase backdrop-blur">
            {product.badge}
          </span>
        )}

        <WishlistButton product={product} className="absolute top-3 right-3" />

        <div className="absolute inset-x-3 bottom-3 flex gap-2 transition-all duration-300 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100">
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-primary text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Plus className="size-4" aria-hidden="true" />
            Add to bag
            <span className="sr-only">: {product.name}</span>
          </button>
          {onQuickView && (
            <button
              type="button"
              onClick={() => onQuickView(product)}
              aria-label={`Quick view ${product.name}`}
              className="flex size-10 items-center justify-center rounded-full bg-background/95 text-foreground backdrop-blur transition-colors hover:bg-background"
            >
              <Eye className="size-4" />
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-1.5 px-1">
        <p className="text-[11px] tracking-widest text-muted-foreground uppercase">{category?.name}</p>
        <h3 className="text-sm leading-snug font-medium text-pretty">
          <Link href={`/product/${product.slug}`} className="hover:underline hover:underline-offset-4">
            {product.name}
          </Link>
        </h3>
        <div className="flex items-center justify-between gap-2">
          <Price price={product.price} compareAtPrice={product.compareAtPrice} />
          <Rating value={product.rating} />
        </div>
      </div>
    </article>
  )
}
