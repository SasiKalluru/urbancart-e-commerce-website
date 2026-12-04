'use client'

import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { ShoppingBag, Trash2 } from 'lucide-react'
import { useStore } from '@/components/providers/store-provider'
import { QuantityStepper } from '@/components/product/option-pickers'
import { EmptyState } from '@/components/shared/empty-state'
import { formatPrice } from '@/lib/format'
import { getProductById } from '@/lib/products'
import { OrderTotals } from './order-totals'

export function CartView() {
  const { cart, cartCount, subtotal, updateQuantity, removeFromCart, hydrated } = useStore()

  if (!hydrated) return <div className="min-h-[50vh]" aria-busy="true" />

  if (cart.length === 0) {
    return (
      <EmptyState
        icon={<ShoppingBag className="size-6" aria-hidden="true" />}
        title="Your bag is empty"
        description="Nothing here yet. Browse the latest arrivals and add a few favourites."
        actionHref="/shop"
        actionLabel="Start shopping"
      />
    )
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
      <section aria-label={`${cartCount} items in your bag`}>
        <ul className="flex flex-col divide-y divide-border border-y border-border">
          <AnimatePresence initial={false}>
            {cart.map((item) => {
              const product = getProductById(item.productId)
              if (!product) return null
              return (
                <motion.li
                  key={item.key}
                  layout
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex gap-4 overflow-hidden py-6 sm:gap-6"
                >
                  <Link
                    href={`/product/${product.slug}`}
                    className="relative aspect-[4/5] w-24 shrink-0 overflow-hidden rounded-xl bg-muted sm:w-32"
                  >
                    <Image src={product.images[0] || '/placeholder.svg'} alt={product.name} fill sizes="128px" className="object-cover" />
                  </Link>
                  <div className="flex flex-1 flex-col gap-3">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex flex-col gap-1">
                        <h3 className="text-sm font-medium">
                          <Link href={`/product/${product.slug}`} className="hover:underline hover:underline-offset-4">
                            {product.name}
                          </Link>
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {item.color}
                          {item.size && ` · ${item.size}`}
                        </p>
                        <p className="text-xs text-muted-foreground">{formatPrice(product.price)} each</p>
                      </div>
                      <p className="text-sm font-medium tabular-nums">{formatPrice(product.price * item.quantity)}</p>
                    </div>
                    <div className="mt-auto flex items-center justify-between gap-2">
                      <QuantityStepper
                        size="sm"
                        value={item.quantity}
                        onChange={(q) => updateQuantity(item.key, q)}
                        label={`Quantity for ${product.name}`}
                      />
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-destructive"
                      >
                        <Trash2 className="size-3.5" aria-hidden="true" /> Remove
                        <span className="sr-only"> {product.name}</span>
                      </button>
                    </div>
                  </div>
                </motion.li>
              )
            })}
          </AnimatePresence>
        </ul>
      </section>

      <aside aria-labelledby="summary-title" className="h-fit rounded-3xl bg-secondary p-6 text-secondary-foreground lg:sticky lg:top-28">
        <h2 id="summary-title" className="mb-5 font-serif text-3xl">Order summary</h2>
        <OrderTotals subtotal={subtotal} />
        <Link
          href="/checkout"
          className="mt-6 flex h-12 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          Proceed to checkout
        </Link>
        <Link href="/shop" className="mt-3 block text-center text-sm underline-offset-4 hover:underline">
          Continue shopping
        </Link>
      </aside>
    </div>
  )
}
