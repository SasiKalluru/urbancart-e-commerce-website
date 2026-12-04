'use client'

import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, ShoppingBag, X } from 'lucide-react'
import { useStore } from '@/components/providers/store-provider'
import { Price } from '@/components/product/price'
import { EmptyState } from '@/components/shared/empty-state'
import { getProductById } from '@/lib/products'
import type { Product } from '@/lib/types'

export function WishlistView() {
  const { wishlist, toggleWishlist, moveToCart, hydrated } = useStore()

  if (!hydrated) return <div className="min-h-[50vh]" aria-busy="true" />

  const items = wishlist.map(getProductById).filter((p): p is Product => Boolean(p))

  if (items.length === 0) {
    return (
      <EmptyState
        icon={<Heart className="size-6" aria-hidden="true" />}
        title="No saved pieces yet"
        description="Tap the heart on any product to save it here for later."
        actionHref="/shop"
        actionLabel="Discover products"
      />
    )
  }

  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
      <AnimatePresence initial={false}>
        {items.map((product) => (
          <motion.li
            key={product.id}
            layout
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col gap-4"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
              <Link href={`/product/${product.slug}`} aria-label={product.name} className="absolute inset-0">
                <Image src={product.images[0] || '/placeholder.svg'} alt={product.name} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
              </Link>
              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label={`Remove ${product.name} from wishlist`}
                className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full bg-background/90 backdrop-blur hover:bg-background"
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="flex flex-col gap-2 px-1">
              <h3 className="text-sm font-medium">
                <Link href={`/product/${product.slug}`} className="hover:underline hover:underline-offset-4">
                  {product.name}
                </Link>
              </h3>
              <Price price={product.price} compareAtPrice={product.compareAtPrice} />
              <button
                type="button"
                onClick={() => moveToCart(product)}
                className="mt-1 inline-flex h-10 items-center justify-center gap-2 rounded-full bg-primary text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                <ShoppingBag className="size-3.5" aria-hidden="true" /> Move to bag
              </button>
            </div>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  )
}
