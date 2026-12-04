import { ProductGrid } from '@/components/product/product-grid'
import { SectionHeading } from '@/components/shared/section-heading'
import type { Product } from '@/lib/types'

export function ProductSection({
  id,
  eyebrow,
  title,
  href,
  products,
}: {
  id: string
  eyebrow: string
  title: string
  href: string
  products: Product[]
}) {
  return (
    <section aria-labelledby={`${id}-title`} className="mx-auto max-w-7xl px-4 pt-24 md:px-6">
      <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} href={href} />
      <ProductGrid products={products} />
    </section>
  )
}
