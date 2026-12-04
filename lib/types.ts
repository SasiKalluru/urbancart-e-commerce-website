export type CategoryId = 'men' | 'women' | 'shoes' | 'accessories' | 'lifestyle'

export interface Category {
  id: CategoryId
  name: string
  description: string
  image: string
}

export interface ProductColor {
  name: string
  hex: string
}

export interface Product {
  id: string
  slug: string
  name: string
  category: CategoryId
  price: number
  compareAtPrice?: number
  rating: number
  reviewCount: number
  popularity: number
  createdAt: string
  images: string[]
  description: string
  colors: ProductColor[]
  sizes?: string[]
  specs: { label: string; value: string }[]
  badge?: 'New' | 'Bestseller' | 'Limited'
  trending?: boolean
  bestseller?: boolean
}

export interface CartItem {
  key: string
  productId: string
  quantity: number
  color: string
  size?: string
}

export type SortOption = 'popular' | 'newest' | 'price-asc' | 'price-desc'
