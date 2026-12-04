'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { useStore } from '@/components/providers/store-provider'
import type { Product } from '@/lib/types'
import { ColorPicker, SizePicker } from './option-pickers'
import { Price } from './price'
import { Rating } from './rating'
import { WishlistButton } from './wishlist-button'

export function QuickViewDialog({
  product,
  onOpenChange,
}: {
  product: Product | null
  onOpenChange: (open: boolean) => void
}) {
  return (
    <Dialog open={product !== null} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto p-0 sm:max-w-3xl">
        {product && <QuickViewBody key={product.id} product={product} onDone={() => onOpenChange(false)} />}
      </DialogContent>
    </Dialog>
  )
}

function QuickViewBody({ product, onDone }: { product: Product; onDone: () => void }) {
  const { addToCart } = useStore()
  const [color, setColor] = useState(product.colors[0].name)
  const [size, setSize] = useState(product.sizes?.[0] ?? '')

  return (
    <div className="grid sm:grid-cols-2">
      <div className="relative aspect-[4/5] bg-muted">
        <Image
          src={product.images[0] || '/placeholder.svg'}
          alt={product.name}
          fill
          sizes="(min-width: 640px) 384px, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col gap-5 p-6">
        <div className="flex flex-col gap-2 pr-6">
          <DialogTitle className="font-serif text-3xl leading-tight font-normal">{product.name}</DialogTitle>
          <Rating value={product.rating} count={product.reviewCount} />
        </div>
        <Price price={product.price} compareAtPrice={product.compareAtPrice} size="lg" showDiscount />
        <DialogDescription className="text-sm leading-relaxed text-muted-foreground">
          {product.description}
        </DialogDescription>
        <ColorPicker colors={product.colors} value={color} onChange={setColor} />
        {product.sizes && <SizePicker sizes={product.sizes} value={size} onChange={setSize} />}
        <div className="mt-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              addToCart(product, { color, size: size || undefined })
              onDone()
            }}
            className="h-11 flex-1 rounded-full bg-primary text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Add to bag
          </button>
          <WishlistButton product={product} className="size-11 border border-input shadow-none" />
        </div>
        <Link
          href={`/product/${product.slug}`}
          onClick={onDone}
          className="inline-flex items-center gap-1 text-sm underline-offset-4 hover:underline"
        >
          View full details <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}
