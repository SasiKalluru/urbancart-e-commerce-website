import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronRight } from 'lucide-react'
import { ProductDetail } from '@/components/product/product-detail'
import { ProductSection } from '@/components/home/product-section'
import { getCategory, getProductBySlug, getRelatedProducts, products } from '@/lib/products'

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) return { title: 'Product not found' }
  return {
    title: product.name,
    description: product.description,
    openGraph: { images: [product.images[0]] },
  }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) notFound()

  const category = getCategory(product.category)
  const related = getRelatedProducts(product, 4)

  return (
    <div className="pb-8">
      <div className="mx-auto max-w-7xl px-4 pt-8 md:px-6">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
            <li>
              <Link href="/" className="hover:text-foreground">Home</Link>
            </li>
            <ChevronRight className="size-3" aria-hidden="true" />
            <li>
              <Link href={`/shop?category=${product.category}`} className="hover:text-foreground">
                {category?.name}
              </Link>
            </li>
            <ChevronRight className="size-3" aria-hidden="true" />
            <li aria-current="page" className="text-foreground">{product.name}</li>
          </ol>
        </nav>
        <ProductDetail product={product} />
      </div>
      {related.length > 0 && (
        <ProductSection
          id="related"
          eyebrow="You may also like"
          title="Pairs well with"
          href={`/shop?category=${product.category}`}
          products={related}
        />
      )}
    </div>
  )
}
