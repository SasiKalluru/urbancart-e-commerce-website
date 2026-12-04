'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { toast } from 'sonner'
import { getProductById } from '@/lib/products'
import type { CartItem, Product } from '@/lib/types'

const CART_KEY = 'urbancart:cart'
const WISHLIST_KEY = 'urbancart:wishlist'

interface AddToCartOptions {
  color?: string
  size?: string
  quantity?: number
  silent?: boolean
}

interface StoreContextValue {
  hydrated: boolean
  cart: CartItem[]
  wishlist: string[]
  cartCount: number
  subtotal: number
  addToCart: (product: Product, options?: AddToCartOptions) => void
  removeFromCart: (key: string) => void
  updateQuantity: (key: string, quantity: number) => void
  clearCart: () => void
  toggleWishlist: (product: Product) => void
  isWishlisted: (productId: string) => boolean
  moveToCart: (product: Product) => void
}

const StoreContext = createContext<StoreContextValue | null>(null)

const MAX_QUANTITY = 10

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false)
  const [cart, setCart] = useState<CartItem[]>([])
  const [wishlist, setWishlist] = useState<string[]>([])

  useEffect(() => {
    const storedCart = readStorage<CartItem[]>(CART_KEY, [])
    setCart(storedCart.filter((item) => getProductById(item.productId)))
    setWishlist(readStorage<string[]>(WISHLIST_KEY, []).filter((id) => getProductById(id)))
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (hydrated) window.localStorage.setItem(CART_KEY, JSON.stringify(cart))
  }, [cart, hydrated])

  useEffect(() => {
    if (hydrated) window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist))
  }, [wishlist, hydrated])

  const addToCart = useCallback((product: Product, options: AddToCartOptions = {}) => {
    const color = options.color ?? product.colors[0]?.name ?? 'Default'
    const size = options.size ?? product.sizes?.[0]
    const quantity = Math.max(1, Math.floor(options.quantity ?? 1))
    const key = [product.id, color, size ?? ''].join('|')

    setCart((current) => {
      const existing = current.find((item) => item.key === key)
      if (existing) {
        return current.map((item) =>
          item.key === key
            ? { ...item, quantity: Math.min(MAX_QUANTITY, item.quantity + quantity) }
            : item,
        )
      }
      return [...current, { key, productId: product.id, color, size, quantity: Math.min(MAX_QUANTITY, quantity) }]
    })

    if (!options.silent) {
      toast.success('Added to bag', {
        description: `${product.name}${size ? ` · ${size}` : ''} · ${color}`,
      })
    }
  }, [])

  const removeFromCart = useCallback((key: string) => {
    setCart((current) => current.filter((item) => item.key !== key))
    toast('Removed from bag')
  }, [])

  const updateQuantity = useCallback((key: string, quantity: number) => {
    setCart((current) =>
      quantity <= 0
        ? current.filter((item) => item.key !== key)
        : current.map((item) =>
            item.key === key ? { ...item, quantity: Math.min(MAX_QUANTITY, quantity) } : item,
          ),
    )
  }, [])

  const clearCart = useCallback(() => setCart([]), [])

  const toggleWishlist = useCallback((product: Product) => {
    setWishlist((current) => {
      if (current.includes(product.id)) {
        toast('Removed from wishlist', { description: product.name })
        return current.filter((id) => id !== product.id)
      }
      toast.success('Saved to wishlist', { description: product.name })
      return [...current, product.id]
    })
  }, [])

  const isWishlisted = useCallback((productId: string) => wishlist.includes(productId), [wishlist])

  const moveToCart = useCallback(
    (product: Product) => {
      addToCart(product, { silent: true })
      setWishlist((current) => current.filter((id) => id !== product.id))
      toast.success('Moved to bag', { description: product.name })
    },
    [addToCart],
  )

  const value = useMemo<StoreContextValue>(() => {
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
    const subtotal = cart.reduce((sum, item) => {
      const product = getProductById(item.productId)
      return product ? sum + product.price * item.quantity : sum
    }, 0)
    return {
      hydrated,
      cart,
      wishlist,
      cartCount,
      subtotal,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      toggleWishlist,
      isWishlisted,
      moveToCart,
    }
  }, [hydrated, cart, wishlist, addToCart, removeFromCart, updateQuantity, clearCart, toggleWishlist, isWishlisted, moveToCart])

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const context = useContext(StoreContext)
  if (!context) throw new Error('useStore must be used within StoreProvider')
  return context
}
