'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import type { Product } from '@/lib/types'
import { ProductCard } from './product-card'
import { QuickViewDialog } from './quick-view-dialog'
import { cn } from '@/lib/utils'

export function ProductGrid({ products, className }: { products: Product[]; className?: string }) {
  const [quickView, setQuickView] = useState<Product | null>(null)

  return (
    <>
      <ul className={cn('grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4', className)}>
        {products.map((product, index) => (
          <motion.li
            key={product.id}
            layout
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: (index % 4) * 0.06, ease: 'easeOut' }}
          >
            <ProductCard product={product} onQuickView={setQuickView} priority={index < 2} />
          </motion.li>
        ))}
      </ul>
      <QuickViewDialog product={quickView} onOpenChange={(open) => !open && setQuickView(null)} />
    </>
  )
}
