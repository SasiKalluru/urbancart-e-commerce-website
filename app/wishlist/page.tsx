import type { Metadata } from 'next'
import { WishlistView } from '@/components/wishlist/wishlist-view'

export const metadata: Metadata = { title: 'Wishlist' }

export default function WishlistPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
      <h1 className="mb-10 font-serif text-5xl leading-none md:text-7xl">Wishlist</h1>
      <WishlistView />
    </div>
  )
}
