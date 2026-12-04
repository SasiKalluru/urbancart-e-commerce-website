import { Hero } from '@/components/home/hero'
import { FeaturedCategories } from '@/components/home/featured-categories'
import { ProductSection } from '@/components/home/product-section'
import { PromoBanner } from '@/components/home/promo-banner'
import { Testimonials } from '@/components/home/testimonials'
import { Newsletter } from '@/components/home/newsletter'
import { products } from '@/lib/products'

export default function HomePage() {
  const trending = products.filter((p) => p.trending).slice(0, 4)
  const bestsellers = products
    .filter((p) => p.bestseller)
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, 8)

  return (
    <>
      <Hero />
      <FeaturedCategories />
      <ProductSection id="trending" eyebrow="Right now" title="Trending this week" href="/shop?sort=newest" products={trending} />
      <PromoBanner />
      <ProductSection id="bestsellers" eyebrow="Most loved" title="Best sellers" href="/shop?sort=popular" products={bestsellers} />
      <Testimonials />
      <Newsletter />
    </>
  )
}
