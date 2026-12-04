import type { Metadata } from 'next'
import { Suspense } from 'react'
import { ShopView } from '@/components/shop/shop-view'

export const metadata: Metadata = {
  title: 'Shop',
  description: 'Browse menswear, womenswear, shoes, accessories and lifestyle goods at UrbanCart.',
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="mx-auto min-h-[60vh] max-w-7xl px-4 py-16 md:px-6" />}>
      <ShopView />
    </Suspense>
  )
}
