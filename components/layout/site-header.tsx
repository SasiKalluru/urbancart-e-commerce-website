'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Heart, Menu, ShoppingBag, User } from 'lucide-react'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { useStore } from '@/components/providers/store-provider'
import { CountBadge, IconButton } from '@/components/shared/icon-button'
import { Logo } from '@/components/shared/logo'
import { SearchForm } from './search-form'
import { ThemeToggle } from './theme-toggle'
import { cn } from '@/lib/utils'

export const navLinks = [
  { href: '/shop', label: 'Shop all' },
  { href: '/shop?category=men', label: 'Men' },
  { href: '/shop?category=women', label: 'Women' },
  { href: '/shop?category=shoes', label: 'Shoes' },
  { href: '/shop?category=accessories', label: 'Accessories' },
  { href: '/shop?category=lifestyle', label: 'Lifestyle' },
]

export function SiteHeader() {
  const { cartCount, wishlist, hydrated } = useStore()
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  const cartLabel = hydrated && cartCount > 0 ? `Shopping bag, ${cartCount} items` : 'Shopping bag'
  const wishlistLabel =
    hydrated && wishlist.length > 0 ? `Wishlist, ${wishlist.length} items` : 'Wishlist'

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 md:h-20 md:px-6">
        <IconButton label="Open menu" className="lg:hidden" onClick={() => setMenuOpen(true)}>
          <Menu className="size-5" />
        </IconButton>

        <Logo className="text-2xl md:text-3xl" />

        <nav aria-label="Primary" className="ml-6 hidden lg:block">
          <ul className="flex items-center gap-6 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    'text-muted-foreground transition-colors hover:text-foreground',
                    pathname === link.href && 'text-foreground',
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <SearchForm className="mr-2 hidden w-56 md:flex xl:w-72" />
          <ThemeToggle />
          <Link
            href="/login"
            aria-label="Account"
            title="Account"
            className="hidden size-10 items-center justify-center rounded-full transition-colors hover:bg-muted sm:inline-flex"
          >
            <User className="size-5" />
          </Link>
          <Link
            href="/wishlist"
            aria-label={wishlistLabel}
            title="Wishlist"
            className="relative inline-flex size-10 items-center justify-center rounded-full transition-colors hover:bg-muted"
          >
            <Heart className="size-5" />
            {hydrated && <CountBadge count={wishlist.length} />}
          </Link>
          <Link
            href="/cart"
            aria-label={cartLabel}
            title="Shopping bag"
            className="relative inline-flex size-10 items-center justify-center rounded-full transition-colors hover:bg-muted"
          >
            <ShoppingBag className="size-5" />
            {hydrated && <CountBadge count={cartCount} />}
          </Link>
        </div>
      </div>

      <div className="border-t border-border/70 px-4 py-2 md:hidden">
        <SearchForm />
      </div>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" className="w-80 bg-background">
          <SheetHeader>
            <SheetTitle className="font-serif text-2xl font-normal">
              Urban<span className="italic">Cart</span>
            </SheetTitle>
          </SheetHeader>
          <nav aria-label="Mobile" className="px-4">
            <ul className="flex flex-col">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block border-b border-border py-4 font-serif text-2xl"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-3 text-sm">
              <Link href="/wishlist" onClick={() => setMenuOpen(false)} className="text-muted-foreground hover:text-foreground">
                Wishlist
              </Link>
              <Link href="/cart" onClick={() => setMenuOpen(false)} className="text-muted-foreground hover:text-foreground">
                Shopping bag
              </Link>
              <Link href="/login" onClick={() => setMenuOpen(false)} className="text-muted-foreground hover:text-foreground">
                Sign in
              </Link>
              <Link href="/signup" onClick={() => setMenuOpen(false)} className="text-muted-foreground hover:text-foreground">
                Create account
              </Link>
            </div>
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  )
}
