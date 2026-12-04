'use client'

import { Heart } from 'lucide-react'
import { useStore } from '@/components/providers/store-provider'
import type { Product } from '@/lib/types'
import { cn } from '@/lib/utils'

export function WishlistButton({ product, className }: { product: Product; className?: string }) {
  const { isWishlisted, toggleWishlist, hydrated } = useStore()
  const active = hydrated && isWishlisted(product.id)

  return (
    <button
      type="button"
      onClick={() => toggleWishlist(product)}
      aria-pressed={active}
      aria-label={active ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
      className={cn(
        'inline-flex size-10 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm backdrop-blur transition-all hover:scale-105 hover:bg-background focus-visible:outline-2 focus-visible:outline-ring',
        className,
      )}
    >
      <Heart className={cn('size-4 transition-colors', active && 'fill-foreground')} />
    </button>
  )
}
